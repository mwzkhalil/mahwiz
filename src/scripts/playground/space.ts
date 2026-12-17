import { track } from "@scripts/track";

const describe = (stage: string | undefined) => {
    if (stage === "RUNNING") return "Live";
    if (stage === "SLEEPING" || stage === "PAUSED") return "Waking up, about a minute";
    if (stage === "BUILDING" || stage === "APP_STARTING" || stage === "RUNNING_BUILDING") return "Starting";
    if (stage) return stage.toLowerCase().replaceAll("_", " ");
    return "";
};

export const setupSpace = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const button = root.querySelector<HTMLButtonElement>("[data-space-open]")!;
    const status = root.querySelector<HTMLElement>("[data-space-status]")!;
    const holder = root.querySelector<HTMLElement>("[data-space-frame]")!;

    button.addEventListener("click", async () => {
        button.disabled = true;
        track("demo_open", { demo: root.dataset.title ?? "" });
        status.textContent = "Checking";
        let stage: string | undefined;
        try {
            const info = await fetch(root.dataset.api ?? "").then((response) => response.json());
            stage = info?.runtime?.stage;
        } catch {}
        status.textContent = describe(stage);
        const frame = document.createElement("iframe");
        frame.src = root.dataset.url ?? "";
        frame.title = root.dataset.title ?? "Live demo";
        frame.loading = "lazy";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        if (root.dataset.mic === "true") frame.allow = "microphone";
        holder.replaceChildren(frame);
        button.hidden = true;
    });
};

export const setupSpaces = (scope: ParentNode = document) =>
    scope.querySelectorAll<HTMLElement>("[data-space]").forEach(setupSpace);
