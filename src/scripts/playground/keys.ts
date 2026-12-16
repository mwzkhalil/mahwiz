const typing = (target: EventTarget | null) =>
    target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const inView = (element: Element) => {
    const box = element.getBoundingClientRect();
    return box.bottom > 0 && box.top < window.innerHeight;
};

const visible = (selector: string) =>
    [...document.querySelectorAll<HTMLElement>(selector)].find((element) => !element.hidden && element.offsetParent !== null && inView(element));

export const setupKeys = () => {
    if (document.body.dataset.playgroundKeys) return;
    document.body.dataset.playgroundKeys = "true";
    document.addEventListener("keydown", (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || typing(event.target)) return;
        if (!document.querySelector("[data-challenge]")) return;
        if (event.key === "/") {
            const field = visible("main textarea") ?? document.querySelector<HTMLTextAreaElement>("main textarea");
            if (field) {
                event.preventDefault();
                field.focus();
            }
            return;
        }
        if (event.key === "ArrowRight" || event.key.toLowerCase() === "n") {
            const next = visible("[data-challenge] [data-next], [data-arena] [data-next]");
            if (next) {
                event.preventDefault();
                next.click();
            }
            return;
        }
        const arena = document.querySelector<HTMLElement>("[data-arena]");
        if (arena && inView(arena) && ["a", "b"].includes(event.key.toLowerCase())) {
            const vote = arena.querySelector<HTMLButtonElement>(`[data-vote='${event.key.toLowerCase()}']:not(:disabled)`);
            vote?.click();
            return;
        }
        const challenge = document.querySelector<HTMLElement>("[data-challenge]");
        if (challenge && inView(challenge) && ["1", "2"].includes(event.key)) {
            const choice = challenge.querySelectorAll<HTMLButtonElement>("[data-choices] button:not(:disabled)")[Number(event.key) - 1];
            choice?.click();
        }
    });
};
