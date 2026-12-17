import { track } from "@scripts/track";

interface Reply {
    id: number;
    ok?: boolean;
    progress?: number;
    error?: string;
    wav?: ArrayBuffer;
    ms?: number;
    seconds?: number;
    model?: string;
}

let worker: Worker | undefined;
let counter = 0;

const speak = (message: Record<string, unknown>, progress: (ratio: number) => void) =>
    new Promise<Reply>((resolve) => {
        worker ??= new Worker("/workers/nawa.js");
        const id = ++counter;
        const listen = (event: MessageEvent<Reply>) => {
            if (event.data.id !== id) return;
            if (event.data.progress !== undefined) {
                progress(event.data.progress);
                return;
            }
            worker!.removeEventListener("message", listen);
            resolve(event.data);
        };
        worker.addEventListener("message", listen);
        worker.onerror = () => resolve({ id, ok: false, error: "The speech worker failed to start." });
        worker.postMessage({ ...message, id });
    });

export const setupNawaLive = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const input = root.querySelector<HTMLTextAreaElement>("[data-tts-input]")!;
    const run = root.querySelector<HTMLButtonElement>("[data-tts-run]")!;
    const voice = root.querySelector<HTMLSelectElement>("[data-tts-voice]")!;
    const pace = root.querySelector<HTMLInputElement>("[data-tts-pace]")!;
    const paceLabel = root.querySelector<HTMLElement>("[data-tts-pace-label]")!;
    const status = root.querySelector<HTMLElement>("[data-tts-status]")!;
    const bar = root.querySelector<HTMLElement>("[data-tts-progress]")!;
    const player = root.querySelector<HTMLElement>("[data-player]")!;
    const output = root.querySelector<HTMLElement>("[data-tts-output]")!;
    let url = "";

    pace.addEventListener("input", () => (paceLabel.textContent = `${Number(pace.value).toFixed(2)}×`));
    root.querySelectorAll<HTMLButtonElement>("[data-tts-example]").forEach((button) =>
        button.addEventListener("click", () => {
            input.value = button.dataset.ttsExample ?? "";
            input.focus();
        })
    );

    run.addEventListener("click", async () => {
        const text = input.value.trim();
        if (!text) {
            status.textContent = "Type some Urdu first.";
            return;
        }
        run.disabled = true;
        status.textContent = worker ? "Speaking" : "Loading Nawa, about 9 MB once";
        bar.style.transform = "scaleX(0)";
        bar.hidden = false;
        const reply = await speak({ text, speaker: voice.value, pace: Number(pace.value) }, (ratio) => {
            bar.style.transform = `scaleX(${ratio})`;
        });
        bar.hidden = true;
        run.disabled = false;
        if (!reply.ok || !reply.wav) {
            console.error(reply.error);
            track("tts_error", { reason: reply.error === "No Urdu letters to read." ? "no_urdu" : "load" });
            status.textContent = reply.error === "No Urdu letters to read." ? reply.error : "Nawa could not load. Check your connection and try again.";
            return;
        }
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob([reply.wav], { type: "audio/wav" }));
        player.dataset.src = url;
        player.querySelector<HTMLAnchorElement>("[data-download]")?.setAttribute("download", "nawa.wav");
        player.dispatchEvent(new Event("player:source"));
        output.hidden = false;
        track("tts_speak", { voice: voice.value, pace: Number(pace.value), model: reply.model ?? "", ms: Math.round(reply.ms ?? 0) });
        status.textContent = `${reply.seconds?.toFixed(1)} s of audio in ${((reply.ms ?? 0) / 1000).toFixed(2)} s, ${reply.model}, in your browser`;
        player.querySelector<HTMLButtonElement>("[data-play]")?.click();
    });
};
