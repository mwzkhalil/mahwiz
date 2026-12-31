import { countUp } from "@scripts/animate";
import { copyText } from "@scripts/copy";
import { track } from "@scripts/track";

const SLIDE_MS = 5200;

export const setupWrap = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const slides = [...root.querySelectorAll<HTMLElement>("[data-slide]")];
    const bars = [...root.querySelectorAll<HTMLElement>(".wrap-bars i")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let index = 0;
    let started = 0;
    let elapsed = 0;
    let paused = false;
    let frame = 0;
    let finished = false;

    root.classList.add("live");

    const paint = (ratio: number) => {
        bars.forEach((bar, i) => {
            bar.style.transform = `scaleX(${i < index ? 1 : i === index ? ratio : 0})`;
        });
    };

    const show = (next: number) => {
        index = Math.max(0, Math.min(slides.length - 1, next));
        slides.forEach((slide, i) => slide.classList.toggle("on", i === index));
        slides[index].querySelectorAll<HTMLElement>("[data-value]").forEach((value) => countUp(value, 1100));
        elapsed = 0;
        started = performance.now();
        paint(0);
        if (index === slides.length - 1 && !finished) {
            finished = true;
            track("wrap_complete", { year: 2026 });
        }
    };

    const tick = (now: number) => {
        if (!paused) {
            const ratio = Math.min(1, (elapsed + now - started) / SLIDE_MS);
            paint(ratio);
            if (ratio >= 1 && index < slides.length - 1) show(index + 1);
        }
        frame = requestAnimationFrame(tick);
    };

    const pause = (value: boolean) => {
        if (value === paused) return;
        if (value) elapsed += performance.now() - started;
        else started = performance.now();
        paused = value;
    };

    let holdTimer = 0;
    let held = false;
    root.querySelectorAll<HTMLButtonElement>("[data-wrap-prev], [data-wrap-next]").forEach((zone) => {
        zone.addEventListener("pointerdown", () => {
            held = false;
            holdTimer = window.setTimeout(() => {
                held = true;
                pause(true);
            }, 220);
        });
        zone.addEventListener("pointerup", () => {
            window.clearTimeout(holdTimer);
            if (held) {
                pause(false);
                return;
            }
            show(index + (zone.hasAttribute("data-wrap-next") ? 1 : -1));
        });
        zone.addEventListener("pointerleave", () => {
            window.clearTimeout(holdTimer);
            if (held) pause(false);
        });
        zone.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                show(index + (zone.hasAttribute("data-wrap-next") ? 1 : -1));
            }
        });
    });

    document.addEventListener("keydown", (event) => {
        if (!document.body.contains(root)) return;
        const target = event.target as HTMLElement | null;
        if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
        if (event.key === "ArrowRight") show(index + 1);
        else if (event.key === "ArrowLeft") show(index - 1);
        else if (event.key === " " && !(target instanceof HTMLButtonElement)) {
            event.preventDefault();
            pause(!paused);
        }
    });

    document.addEventListener("visibilitychange", () => pause(document.hidden));

    root.querySelector<HTMLButtonElement>("[data-wrap-replay]")?.addEventListener("click", () => show(0));
    const share = root.querySelector<HTMLButtonElement>("[data-wrap-share]");
    share?.addEventListener("click", () => {
        copyText(
            "My 2026 in Urdu AI: 23 models, 4 datasets, a first arXiv paper and a voice merged into Piper. " +
                `${location.origin}/wrap/2026`,
            share
        );
        track("wrap_share", { year: 2026 });
    });

    track("wrap_start", { year: 2026 });
    show(0);
    if (reduced) paused = false;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
};
