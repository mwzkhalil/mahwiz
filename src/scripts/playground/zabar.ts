import { reduced, whileVisible } from "@scripts/playground/motion";

export const setupZabar = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const target = root.querySelector<HTMLElement>("[data-zabar-text]")!;
    const toggle = root.querySelector<HTMLButtonElement>("[data-zabar-toggle]")!;
    const copy = root.querySelector<HTMLButtonElement>("[data-zabar-copy]");
    let marked = true;
    let timer = 0;
    let manual = false;

    const show = (next: boolean) => {
        marked = next;
        target.classList.add("zabar-swap");
        window.setTimeout(() => {
            target.textContent = marked ? target.dataset.marked ?? "" : target.dataset.plain ?? "";
            target.classList.remove("zabar-swap");
        }, 220);
        toggle.textContent = marked ? "Hide marks" : "Show marks";
        toggle.setAttribute("aria-pressed", String(!marked));
    };

    const stop = () => window.clearInterval(timer);
    const start = () => {
        if (manual || reduced()) return;
        stop();
        timer = window.setInterval(() => show(!marked), 2600);
    };

    whileVisible(root, start, stop);

    toggle.addEventListener("click", () => {
        manual = true;
        stop();
        show(!marked);
    });

    copy?.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(target.textContent ?? "");
            copy.textContent = "Copied";
        } catch {
            copy.textContent = "Copy failed";
        }
        window.setTimeout(() => (copy.textContent = "Copy"), 1400);
    });
};
