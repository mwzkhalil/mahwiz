import { bidi } from "@scripts/bidi";
import { copyText } from "@scripts/copy";
import { track } from "@scripts/track";
import { reduced } from "@scripts/playground/motion";

interface Item {
    kind: string;
    before: string;
    after: string;
    options: string[];
    answer: string;
    explain: string;
    source?: string;
}

const shuffle = <T,>(list: T[]) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};

export const setupChallenge = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const items: Item[] = JSON.parse(root.querySelector("script[type='application/json']")?.textContent ?? "[]");
    const sentence = root.querySelector<HTMLElement>("[data-sentence]")!;
    const choices = root.querySelector<HTMLElement>("[data-choices]")!;
    const verdict = root.querySelector<HTMLElement>("[data-verdict]")!;
    const score = root.querySelector<HTMLElement>("[data-score]")!;
    const prompt = root.querySelector<HTMLElement>("[data-prompt]")!;
    const next = root.querySelector<HTMLButtonElement>("[data-next]")!;
    const restart = root.querySelector<HTMLButtonElement>("[data-restart]")!;
    const timerBar = root.querySelector<HTMLElement>("[data-timer]");
    let auto = 0;
    let index = 0;
    let right = 0;
    let answered = 0;

    const word = (value: string, cls = "") => {
        const span = document.createElement("span");
        span.className = `ur-mark ${cls}`.trim();
        span.textContent = value;
        return span;
    };

    const cancelAuto = () => {
        window.clearTimeout(auto);
        timerBar?.classList.remove("running");
    };

    const show = () => {
        cancelAuto();
        const item = items[index];
        prompt.textContent = item.kind === "diacritics" ? "Which reading?" : "Which word?";
        sentence.replaceChildren(
            document.createTextNode(item.before ? `${item.before} ` : ""),
            Object.assign(document.createElement("span"), { className: "blank ur-mark" }),
            document.createTextNode(` ${item.after}`)
        );
        sentence.classList.remove("fade-in");
        void sentence.offsetWidth;
        sentence.classList.add("fade-in");
        verdict.replaceChildren();
        next.hidden = true;
        choices.replaceChildren(
            ...shuffle(item.options).map((option, i) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "btn ur-inline text-2xl px-5 fade-in";
                button.style.animationDelay = `${120 + i * 110}ms`;
                button.lang = "ur";
                button.textContent = option;
                button.addEventListener("click", () => choose(option));
                return button;
            })
        );
        score.textContent = `${right} of ${answered} · question ${index + 1} of ${items.length}`;
    };

    const choose = (option: string) => {
        const item = items[index];
        const correct = option === item.answer;
        answered++;
        if (correct) right++;
        track("challenge_answer", { question: index + 1, kind: item.kind, correct });
        choices.querySelectorAll("button").forEach((button) => {
            button.disabled = true;
            if (button.textContent === option) button.classList.add(correct ? "is-right" : "is-wrong");
            if (button.textContent === item.answer) button.setAttribute("aria-pressed", "true");
        });
        sentence.querySelector(".blank")?.replaceWith(word(item.answer, "fade-in"));
        const head = document.createElement("p");
        head.className = correct ? "text-black" : "text-black";
        head.replaceChildren(...bidi(correct ? "Right." : `Not quite. The answer is ${item.answer}.`));
        const body = document.createElement("p");
        body.className = "fade-in";
        body.style.animationDelay = "120ms";
        body.replaceChildren(...bidi(item.explain));
        verdict.replaceChildren(head, body);
        if (item.source) {
            const link = document.createElement("a");
            link.href = item.source;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "note";
            link.textContent = "Source";
            verdict.append(link);
        }
        verdict.classList.add("fade-in");
        score.textContent = `${right} of ${answered} · question ${index + 1} of ${items.length}`;
        next.hidden = false;
        next.textContent = index + 1 < items.length ? "Next" : "Score";
        if (!reduced()) {
            timerBar?.classList.remove("running");
            void timerBar?.offsetWidth;
            timerBar?.classList.add("running");
            auto = window.setTimeout(() => next.click(), 3200);
        }
    };

    next.addEventListener("click", () => {
        cancelAuto();
        if (index + 1 < items.length) {
            index++;
            show();
            return;
        }
        sentence.textContent = "";
        choices.replaceChildren();
        prompt.textContent = "Done.";
        track("challenge_complete", { score: right, total: items.length });
        const share = document.createElement("button");
        share.type = "button";
        share.className = "btn fade-in";
        share.textContent = "Copy score";
        share.addEventListener("click", () =>
            copyText(`I got ${right} of ${items.length} on the Urdu word challenge: ${location.origin}/playground#challenge`, share)
        );
        verdict.replaceChildren(Object.assign(document.createElement("p"), { textContent: `You got ${right} of ${items.length}.`, className: "fade-in" }), share);
        next.hidden = true;
    });

    restart.addEventListener("click", () => {
        index = 0;
        right = 0;
        answered = 0;
        show();
    });

    show();
};
