import { whenVisible } from "@scripts/playground/motion";

const BARS = 96;
const peaksCache = new Map<string, Promise<number[]>>();
let context: AudioContext | undefined;
let current: HTMLAudioElement | undefined;

const peaks = (url: string) => {
    if (!peaksCache.has(url)) {
        peaksCache.set(
            url,
            (async () => {
                const data = await fetch(url).then((response) => {
                    if (!response.ok) throw new Error(String(response.status));
                    return response.arrayBuffer();
                });
                context ??= new AudioContext();
                const buffer = await context.decodeAudioData(data);
                const channel = buffer.getChannelData(0);
                const size = Math.floor(channel.length / BARS);
                const out: number[] = [];
                for (let i = 0; i < BARS; i++) {
                    let max = 0;
                    for (let j = i * size; j < (i + 1) * size; j += 8) max = Math.max(max, Math.abs(channel[j]));
                    out.push(max);
                }
                const top = Math.max(...out, 0.001);
                return out.map((value) => value / top);
            })()
        );
    }
    return peaksCache.get(url)!;
};

const draw = (svg: SVGSVGElement, values: number[]) => {
    const width = 4;
    svg.setAttribute("viewBox", `0 0 ${BARS * width} 40`);
    svg.innerHTML = values
        .map((value, i) => {
            const h = Math.max(2, value * 36);
            return `<rect x="${i * width + 0.5}" y="${(40 - h) / 2}" width="${width - 1.5}" height="${h}" rx="1"></rect>`;
        })
        .join("");
};

const paint = (svg: SVGSVGElement, ratio: number) => {
    const rects = svg.querySelectorAll("rect");
    const cut = Math.floor(ratio * rects.length);
    rects.forEach((rect, i) => rect.setAttribute("fill", i < cut ? "#444444" : "#d4d4d8"));
};

const format = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${Math.floor(seconds / 60)}:${s}`;
};

export const setupPlayer = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const audio = new Audio();
    audio.preload = "none";
    audio.crossOrigin = "anonymous";
    const play = root.querySelector<HTMLButtonElement>("[data-play]")!;
    const speed = root.querySelector<HTMLSelectElement>("[data-speed]");
    const wave = root.querySelector<SVGSVGElement>("[data-wave]")!;
    const time = root.querySelector<HTMLElement>("[data-time]");
    const download = root.querySelector<HTMLAnchorElement>("[data-download]");
    const status = root.querySelector<HTMLElement>("[data-status]");
    let frame = 0;
    let loaded = "";

    const tick = () => {
        if (audio.duration) paint(wave, audio.currentTime / audio.duration);
        if (time) time.textContent = `${format(audio.currentTime)} / ${format(audio.duration)}`;
        if (!audio.paused) frame = requestAnimationFrame(tick);
    };

    const prepare = async () => {
        const url = root.dataset.src ?? "";
        if (url === loaded) return;
        loaded = url;
        audio.src = url;
        if (download) download.href = url;
        wave.classList.add("wave-loading");
        try {
            draw(wave, await peaks(url));
            paint(wave, 0);
            wave.classList.remove("wave-loading");
            wave.classList.add("wave-in");
        } catch {
            wave.classList.remove("wave-loading");
            if (status) status.textContent = "Audio unavailable right now.";
        }
    };

    play.addEventListener("click", async () => {
        if (!audio.paused) {
            audio.pause();
            return;
        }
        await prepare();
        if (current && current !== audio) current.pause();
        current = audio;
        audio.playbackRate = Number(speed?.value ?? 1);
        try {
            await audio.play();
        } catch {
            if (status) status.textContent = "Playback failed.";
        }
    });

    speed?.addEventListener("change", () => {
        audio.playbackRate = Number(speed.value);
    });

    wave.addEventListener("click", (event) => {
        if (!audio.duration) return;
        const box = wave.getBoundingClientRect();
        audio.currentTime = ((event.clientX - box.left) / box.width) * audio.duration;
        tick();
    });

    audio.addEventListener("play", () => {
        root.classList.add("is-playing");
        play.textContent = "Pause";
        play.setAttribute("aria-label", "Pause audio");
        frame = requestAnimationFrame(tick);
    });
    audio.addEventListener("pause", () => {
        root.classList.remove("is-playing");
        play.textContent = "Play";
        play.setAttribute("aria-label", "Play audio");
        cancelAnimationFrame(frame);
        tick();
    });
    audio.addEventListener("ended", () => paint(wave, 1));

    root.addEventListener("player:source", () => {
        audio.pause();
        loaded = "";
        wave.innerHTML = "";
        if (time) time.textContent = "";
        if (download) download.href = root.dataset.src ?? "";
        whenVisible(root, prepare, "200px 0px");
    });

    if (root.dataset.src) whenVisible(root, prepare, "200px 0px");
};

export const setupPlayers = (scope: ParentNode = document) =>
    scope.querySelectorAll<HTMLElement>("[data-player]").forEach(setupPlayer);
