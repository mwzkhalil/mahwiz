import { copyText } from "@scripts/copy";
import { track } from "@scripts/track";
import { bidi } from "@scripts/bidi";
import { typeInto, whenVisible } from "@scripts/playground/motion";

interface Edit {
    start: number;
    end: number;
    original: string;
    replacement: string;
    margin: number;
    curated: boolean;
}

interface Reply {
    id: number;
    ok: boolean;
    error?: string;
    edits?: Edit[];
    thresholds?: { default: number; balanced: number };
    ms?: number;
}

const escape = (value: string) =>
    value.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);

let worker: Worker | undefined;
let counter = 0;
const pending = new Map<number, (reply: Reply) => void>();

const ask = (message: Record<string, unknown>) =>
    new Promise<Reply>((resolve) => {
        worker ??= (() => {
            const w = new Worker("/workers/kinnow.js");
            w.onmessage = (event: MessageEvent<Reply>) => {
                pending.get(event.data.id)?.(event.data);
                pending.delete(event.data.id);
            };
            w.onerror = () => {
                pending.forEach((done, id) => done({ id, ok: false, error: "The model worker failed to start." }));
                pending.clear();
            };
            return w;
        })();
        const id = ++counter;
        pending.set(id, resolve);
        worker.postMessage({ ...message, id });
    });

export const setupKinnow = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const input = root.querySelector<HTMLTextAreaElement>("[data-input]")!;
    const run = root.querySelector<HTMLButtonElement>("[data-run]")!;
    const status = root.querySelector<HTMLElement>("[data-status]")!;
    const result = root.querySelector<HTMLElement>("[data-result]")!;
    const original = root.querySelector<HTMLElement>("[data-original]")!;
    const corrected = root.querySelector<HTMLElement>("[data-corrected]")!;
    const list = root.querySelector<HTMLElement>("[data-changes]")!;
    const copy = root.querySelector<HTMLButtonElement>("[data-copy]")!;
    const policies = root.querySelectorAll<HTMLButtonElement>("[data-policy]");

    let policy: "default" | "balanced" = "default";
    let text = "";
    let edits: Edit[] = [];
    let thresholds = { default: Infinity, balanced: Infinity };
    const undone = new Set<number>();

    const active = () => edits.filter((edit) => edit.margin >= thresholds[policy]);

    const output = () => {
        let out = "";
        let last = 0;
        for (const edit of active().sort((a, b) => a.start - b.start)) {
            const keep = undone.has(edit.start);
            out += text.slice(last, edit.start) + (keep ? edit.original : edit.replacement);
            last = edit.end;
        }
        return out + text.slice(last);
    };

    const render = () => {
        const shown = active().sort((a, b) => a.start - b.start);
        let left = "";
        let right = "";
        let last = 0;
        for (const edit of shown) {
            const keep = undone.has(edit.start);
            const gap = escape(text.slice(last, edit.start));
            left += gap + `<mark class="ur-mark">${escape(edit.original)}</mark>`;
            right += gap + (keep ? escape(edit.original) : `<mark class="ur-mark fade-in">${escape(edit.replacement)}</mark>`);
            last = edit.end;
        }
        left += escape(text.slice(last));
        right += escape(text.slice(last));
        original.innerHTML = left;
        corrected.innerHTML = right;
        list.replaceChildren(
            ...shown.map((edit, i) => {
                const item = document.createElement("li");
                item.className = "flex flex-wrap items-center gap-3 fade-in";
                item.style.animationDelay = `${i * 90}ms`;
                const keep = undone.has(edit.start);
                item.innerHTML = `<span class="ur-inline text-xl" lang="ur" dir="rtl">${escape(edit.original)} ← ${escape(edit.replacement)}</span><span class="note">margin ${edit.margin.toFixed(1)}${edit.curated ? ", listed confusion pair" : ""}</span>`;
                const toggle = document.createElement("button");
                toggle.type = "button";
                toggle.className = "btn text-sm";
                toggle.textContent = keep ? "Apply" : "Undo";
                toggle.addEventListener("click", () => {
                    if (undone.has(edit.start)) undone.delete(edit.start);
                    else undone.add(edit.start);
                    render();
                });
                item.append(toggle);
                return item;
            })
        );
        if (!shown.length) {
            const item = document.createElement("li");
            item.className = "note";
            item.textContent = `No change suggested with the ${policy} policy.`;
            list.append(item);
        }
        result.hidden = false;
    };

    const check = async () => {
        run.classList.remove("nudge");
        const value = input.value.trim();
        if (!value) {
            status.textContent = "Type or pick an Urdu sentence first.";
            return;
        }
        run.disabled = true;
        status.textContent = worker ? "Checking" : "Loading Kinnow (about 3 MB, cached after the first time)";
        const reply = await ask({ type: "run", text: value });
        run.disabled = false;
        if (!reply.ok) {
            console.error(reply.error);
            status.replaceChildren(
                document.createTextNode("Kinnow could not load. Check your connection and try again. For reference, on "),
                ...bidi("ہم اثر کی نماز کے بعد بازار گئے۔ the released model suggests عصر in place of اثر, as its model card shows.")
            );
            return;
        }
        text = value;
        edits = reply.edits ?? [];
        thresholds = reply.thresholds ?? thresholds;
        undone.clear();
        status.textContent = `Ran in your browser in ${Math.round(reply.ms ?? 0)} ms.`;
        track("kinnow_check", { policy, suggestions: active().length, ms: Math.round(reply.ms ?? 0) });
        render();
    };

    run.addEventListener("click", check);
    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) check();
    });
    root.querySelectorAll<HTMLButtonElement>("[data-example]").forEach((button) =>
        button.addEventListener("click", () => {
            input.value = button.dataset.example ?? "";
            check();
        })
    );
    policies.forEach((button) =>
        button.addEventListener("click", () => {
            policy = button.dataset.policy === "balanced" ? "balanced" : "default";
            policies.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
            if (text) render();
        })
    );
    copy.addEventListener("click", () => copyText(output(), copy));

    let touched = false;
    input.addEventListener("focus", () => (touched = true));
    whenVisible(input, async () => {
        if (touched || input.value) return;
        await typeInto(input, root.querySelector<HTMLButtonElement>("[data-example]")?.dataset.example ?? "", 55);
        if (!touched) run.classList.add("nudge");
    });
};
