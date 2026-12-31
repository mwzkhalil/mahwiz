import { track } from "@scripts/track";
import { copyText } from "@scripts/copy";

interface Slide {
    kicker: string;
    value?: string;
    title: string;
    detail?: string;
    href?: string;
    link?: string;
    bars?: { label: string; value: number }[];
}

interface Data {
    slides: Slide[];
    summary: { value: string; label: string }[];
    soundtrack: { deezerTrackId: number; title: string; artist: string; album: string; albumUrl: string; cover: string };
}

const CARD_MS = 5200;
const LETTERS = "ابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنوہھءیے";
const URDU_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = "") => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
};

const words = (text: string) => {
    const title = el("h2", "wx-title");
    text.split(" ").forEach((word, i) => {
        const span = el("span", "wx-word", word);
        span.style.setProperty("--w", String(i));
        title.append(span, document.createTextNode(" "));
    });
    return title;
};

const odometer = (value: string) => {
    const box = el("p", "wx-value tabular-nums");
    box.setAttribute("aria-label", value);
    for (const ch of value) {
        if (/[0-9]/.test(ch)) {
            const digit = el("span", "wx-digit");
            const column = el("span");
            for (let n = 0; n <= 9; n++) column.append(el("b", "", String(n)));
            column.dataset.target = ch;
            digit.append(column);
            box.append(digit);
        } else box.append(el("span", "", ch));
    }
    return box;
};

const roll = (card: HTMLElement, on: boolean) => {
    card.querySelectorAll<HTMLElement>(".wx-digit > span").forEach((column, i) => {
        column.style.transitionDelay = on ? `${250 + i * 90}ms` : "0ms";
        column.style.transform = on ? `translateY(-${Number(column.dataset.target)}em)` : "translateY(0)";
    });
};

const jsonp = (url: string) =>
    new Promise<any>((resolve, reject) => {
        const name = `__dz${Date.now()}${Math.floor(Math.random() * 1000)}`;
        const script = document.createElement("script");
        const timer = window.setTimeout(() => {
            cleanup();
            reject(new Error("timeout"));
        }, 8000);
        const cleanup = () => {
            window.clearTimeout(timer);
            delete (window as any)[name];
            script.remove();
        };
        (window as any)[name] = (data: any) => {
            cleanup();
            resolve(data);
        };
        script.src = `${url}${url.includes("?") ? "&" : "?"}output=jsonp&callback=${name}`;
        script.onerror = () => {
            cleanup();
            reject(new Error("network"));
        };
        document.head.append(script);
    });

class Field {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    sprites: HTMLCanvasElement[] = [];
    points: { x: number; y: number; vx: number; vy: number; tx: number; ty: number; s: number; a: number; g: number; r: number; vr: number }[] = [];
    mode: "drift" | "gather" | "burst" = "drift";
    frame = 0;
    beat = 0;
    w = 0;
    h = 0;
    dpr = 1;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d")!;
        this.resize();
        for (const ch of LETTERS) {
            const sprite = document.createElement("canvas");
            sprite.width = sprite.height = 48;
            const c = sprite.getContext("2d")!;
            c.fillStyle = "#71717a";
            c.font = "30px serif";
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.fillText(ch, 24, 26);
            this.sprites.push(sprite);
        }
        const count = Math.round(Math.min(320, Math.max(120, (this.w * this.h) / 4200)));
        for (let i = 0; i < count; i++) {
            this.points.push({
                x: Math.random() * this.w,
                y: Math.random() * this.h,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                tx: 0,
                ty: 0,
                s: 0.35 + Math.random() * 0.45,
                a: 0.12 + Math.random() * 0.25,
                g: Math.floor(Math.random() * LETTERS.length),
                r: Math.random() * Math.PI * 2,
                vr: (Math.random() - 0.5) * 0.01
            });
        }
        window.addEventListener("resize", this.resize);
    }

    resize = () => {
        this.dpr = Math.min(2, window.devicePixelRatio || 1);
        this.w = window.innerWidth;
        this.h = window.innerHeight;
        this.canvas.width = this.w * this.dpr;
        this.canvas.height = this.h * this.dpr;
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    };

    gather(text: string, box: DOMRect) {
        const off = document.createElement("canvas");
        const size = box.height * 0.95;
        off.width = this.w;
        off.height = this.h;
        const c = off.getContext("2d")!;
        c.fillStyle = "#000";
        c.font = `${size}px "Alice", serif`;
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.fillText(text, box.left, box.top + box.height / 2);
        const data = c.getImageData(0, 0, this.w, this.h).data;
        const step = Math.max(4, Math.round(size / 26));
        const targets: [number, number][] = [];
        for (let y = 0; y < this.h; y += step)
            for (let x = 0; x < this.w; x += step) if (data[(y * this.w + x) * 4 + 3] > 128) targets.push([x, y]);
        targets.sort(() => Math.random() - 0.5);
        this.points.forEach((p, i) => {
            const t = targets[i % Math.max(1, targets.length)];
            p.tx = t ? t[0] : p.x;
            p.ty = t ? t[1] : p.y;
        });
        this.mode = "gather";
    }

    release() {
        this.mode = "drift";
        this.points.forEach((p) => {
            p.vx = (Math.random() - 0.5) * 2.4;
            p.vy = (Math.random() - 0.5) * 2.4;
        });
    }

    burst(x: number, y: number, strength = 6) {
        this.points.forEach((p) => {
            const dx = p.x - x;
            const dy = p.y - y;
            const d = Math.max(30, Math.hypot(dx, dy));
            const f = (strength * 120) / d;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
        });
    }

    step = (t: number) => {
        const { ctx } = this;
        ctx.clearRect(0, 0, this.w, this.h);
        const pulse = this.beat ? 1 + Math.max(0, Math.sin((t / 1000) * Math.PI * 2 * 1.15)) * 0.18 : 1;
        for (const p of this.points) {
            if (this.mode === "gather") {
                p.vx += (p.tx - p.x) * 0.012;
                p.vy += (p.ty - p.y) * 0.012;
                p.vx *= 0.86;
                p.vy *= 0.86;
            } else {
                p.vx *= 0.985;
                p.vy *= 0.985;
                p.vx += (Math.random() - 0.5) * 0.02;
                p.vy += (Math.random() - 0.5) * 0.02;
            }
            p.x += p.vx;
            p.y += p.vy;
            p.r += p.vr;
            if (this.mode !== "gather") {
                if (p.x < -40) p.x = this.w + 40;
                if (p.x > this.w + 40) p.x = -40;
                if (p.y < -40) p.y = this.h + 40;
                if (p.y > this.h + 40) p.y = -40;
            }
            const near = this.mode === "gather" ? Math.min(1, 40 / (Math.hypot(p.tx - p.x, p.ty - p.y) + 1)) : 0;
            const size = 48 * p.s * (this.mode === "gather" ? 0.55 + near * 0.15 : pulse);
            ctx.globalAlpha = Math.min(0.9, p.a + near * 0.55);
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(this.mode === "gather" ? p.r * (1 - near) : p.r);
            ctx.drawImage(this.sprites[p.g], -size / 2, -size / 2, size, size);
            ctx.restore();
        }
        ctx.globalAlpha = 1;
        this.frame = requestAnimationFrame(this.step);
    };

    start() {
        this.frame = requestAnimationFrame(this.step);
    }

    stop() {
        cancelAnimationFrame(this.frame);
        window.removeEventListener("resize", this.resize);
    }
}

export const openWrap = (root: HTMLElement) => {
    if (document.querySelector(".wx")) return;
    const data: Data = JSON.parse(root.querySelector("[data-wrapx-data]")?.textContent ?? "{}");
    const template = root.querySelector<HTMLTemplateElement>("[data-wrapx-template]")!;
    const overlay = (template.content.firstElementChild as HTMLElement).cloneNode(true) as HTMLElement;
    document.body.append(overlay);
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const stage = overlay.querySelector<HTMLElement>("[data-wx-stage]")!;
    const barsBox = overlay.querySelector<HTMLElement>(".wx-bars")!;
    const closeButton = overlay.querySelector<HTMLButtonElement>("[data-wx-close]")!;
    const now = overlay.querySelector<HTMLElement>("[data-wx-now]")!;
    const gate = overlay.querySelector<HTMLButtonElement>("[data-wx-gate]")!;
    const motion = !reduced();
    const field = motion ? new Field(overlay.querySelector<HTMLCanvasElement>(".wx-canvas")!) : null;

    const cards: HTMLElement[] = [];
    const intro = el("section", "wx-card wx-intro");
    intro.append(el("p", "wx-kicker", data.slides[0].kicker));
    const year = el("p", "wx-year tabular-nums", "۲۰۲۶");
    year.setAttribute("aria-label", "2026");
    intro.append(year, words(data.slides[0].title));
    cards.push(intro);

    data.slides.slice(1).forEach((slide) => {
        const card = el("section", "wx-card");
        card.append(el("p", "wx-kicker", slide.kicker));
        if (slide.value) card.append(odometer(slide.value));
        card.append(words(slide.title));
        if (slide.bars) {
            const max = Math.max(...slide.bars.map((bar) => bar.value));
            const chart = el("ul", "wx-chart");
            slide.bars.forEach((bar, j) => {
                const item = el("li");
                item.style.setProperty("--h", `${(bar.value / max) * 100}%`);
                item.style.setProperty("--j", String(j));
                item.append(el("span", "wx-col"), el("small", "", bar.label));
                chart.append(item);
            });
            card.append(chart);
        }
        if (slide.detail) card.append(el("p", "wx-detail", slide.detail));
        if (slide.href) {
            const link = el("a", "wx-link", `${slide.link} →`) as HTMLAnchorElement;
            link.href = slide.href;
            if (slide.href.startsWith("http")) {
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            } else link.addEventListener("click", () => close());
            card.append(link);
        }
        cards.push(card);
    });

    const end = el("section", "wx-card");
    end.append(el("p", "wx-kicker", "The year in one card"));
    const grid = el("ul", "wx-summary");
    data.summary.forEach((item, j) => {
        const li = el("li");
        li.style.setProperty("--j", String(j));
        li.append(el("b", "tabular-nums", item.value), el("span", "", item.label));
        grid.append(li);
    });
    const actions = el("div", "wx-actions");
    const replay = el("button", "btn", "Replay") as HTMLButtonElement;
    const share = el("button", "btn", "Copy my 2026") as HTMLButtonElement;
    const enter = el("button", "btn", "Enter the site →") as HTMLButtonElement;
    actions.append(enter, replay, share);
    end.append(grid, actions);
    cards.push(end);

    cards.forEach((card) => stage.append(card));
    const bars = cards.map(() => {
        const span = el("span");
        const fill = el("i");
        span.append(fill);
        barsBox.append(span);
        return fill;
    });

    let index = -1;
    let started = 0;
    let elapsed = 0;
    let paused = false;
    let raf = 0;
    let closed = false;
    let decodeTimer = 0;

    const decode = () => {
        window.clearInterval(decodeTimer);
        if (!motion) {
            year.textContent = "2026";
            year.classList.remove("wx-ghost");
            return;
        }
        year.textContent = "۲۰۲۶";
        year.classList.add("wx-ghost");
        let tick = 0;
        window.setTimeout(() => year.classList.remove("wx-ghost"), 1500);
        window.setTimeout(() => {
            decodeTimer = window.setInterval(() => {
                tick++;
                const fixed = Math.floor(tick / 6);
                year.textContent = "2026"
                    .split("")
                    .map((d, i) => (i < fixed ? d : Math.random() < 0.5 ? URDU_DIGITS[Math.floor(Math.random() * 10)] : String(Math.floor(Math.random() * 10))))
                    .join("");
                if (fixed >= 4) {
                    year.textContent = "2026";
                    window.clearInterval(decodeTimer);
                }
            }, 45);
        }, 2300);
    };

    const show = (next: number, x = "50%", y = "50%") => {
        if (next < 0 || next >= cards.length || next === index) return;
        const previous = cards[index];
        index = next;
        const card = cards[index];
        card.style.setProperty("--x", x);
        card.style.setProperty("--y", y);
        stage.append(card);
        if (previous) {
            previous.classList.add("leaving");
            window.setTimeout(() => {
                if (previous === cards[index]) return;
                previous.classList.remove("on", "leaving");
                roll(previous, false);
            }, 900);
        }
        card.classList.remove("leaving");
        requestAnimationFrame(() => card.classList.add("on"));
        roll(card, true);
        elapsed = 0;
        started = performance.now();
        if (field) {
            if (index === 0) {
                year.textContent = "2026";
                const box = year.getBoundingClientRect();
                year.textContent = "۲۰۲۶";
                field.gather("2026", box);
                window.setTimeout(() => index === 0 && field.release(), 3400);
            } else if (index === cards.length - 1) {
                field.mode = "drift";
                field.burst(window.innerWidth / 2, window.innerHeight / 2, 10);
            } else {
                field.mode = "drift";
                const px = (parseFloat(x) / 100) * window.innerWidth;
                const py = (parseFloat(y) / 100) * window.innerHeight;
                field.burst(px, py, 4);
            }
        }
        if (index === 0) decode();
        if (index === cards.length - 1) track("wrap_complete", { year: 2026 });
    };

    const loop = (t: number) => {
        if (!paused) {
            const ratio = Math.min(1, (elapsed + t - started) / CARD_MS);
            bars.forEach((bar, i) => (bar.style.transform = `scaleX(${i < index ? 1 : i === index ? ratio : 0})`));
            if (ratio >= 1 && index < cards.length - 1) show(index + 1);
        }
        raf = requestAnimationFrame(loop);
    };

    const pause = (value: boolean) => {
        if (value === paused) return;
        if (value) elapsed += performance.now() - started;
        else started = performance.now();
        paused = value;
        overlay.classList.toggle("paused", value);
    };

    const audio = new Audio();
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    let ready = false;
    let fadeTimer = 0;

    const fadeTo = (target: number, then?: () => void) => {
        window.clearInterval(fadeTimer);
        fadeTimer = window.setInterval(() => {
            const nextVolume = audio.volume + (target > audio.volume ? 0.05 : -0.05);
            audio.volume = Math.max(0, Math.min(1, nextVolume));
            if (Math.abs(audio.volume - target) < 0.051) {
                audio.volume = target;
                window.clearInterval(fadeTimer);
                then?.();
            }
        }, 40);
    };

    const setSound = (playing: boolean) => {
        overlay.classList.toggle("muted", !playing);
        if (field) field.beat = playing ? 1 : 0;
    };

    const play = async (auto = false) => {
        if (!ready || closed) return false;
        try {
            await audio.play();
            fadeTo(0.8);
            setSound(true);
            track("wrap_sound", { on: true, auto });
            return true;
        } catch {
            setSound(false);
            return false;
        }
    };

    let begun = false;
    const begin = (how: "auto" | "tap") => {
        if (begun || closed) return;
        begun = true;
        gate.classList.add("gone");
        window.setTimeout(() => gate.remove(), 900);
        if (how === "tap") play();
        track("wrap_start", { year: 2026, mode: root.dataset.mode ?? "", how });
        show(0);
        raf = requestAnimationFrame(loop);
        overlay.focus({ preventScroll: true });
    };

    gate.addEventListener("click", (event) => {
        event.stopPropagation();
        begin("tap");
    });

    jsonp(`https://api.deezer.com/track/${data.soundtrack.deezerTrackId}`)
        .then((info) => {
            if (!info?.preview || closed) return;
            audio.src = info.preview;
            ready = true;
            overlay.querySelector<HTMLImageElement>("[data-wx-cover]")!.src = info.album?.cover_medium ?? data.soundtrack.cover;
            overlay.querySelector<HTMLElement>("[data-wx-track]")!.textContent = `${info.title_short ?? data.soundtrack.title} · ${info.artist?.name ?? data.soundtrack.artist}`;
            overlay.querySelector<HTMLAnchorElement>("[data-wx-link]")!.href = info.link ?? data.soundtrack.albumUrl;
            now.hidden = false;
            overlay.classList.add("muted");
            if (begun) play();
            else play(true).then((ok) => ok && begin("auto"));
        })
        .catch(() => {
            now.hidden = true;
        });

    const firstGesture = (event: Event) => {
        if (closed) return;
        if (event instanceof KeyboardEvent && event.key === "Escape") return;
        if (audio.paused) play();
    };
    document.addEventListener("pointerdown", firstGesture, { capture: true });
    document.addEventListener("keydown", firstGesture, { capture: true });
    const stopGestures = () => {
        document.removeEventListener("pointerdown", firstGesture, { capture: true });
        document.removeEventListener("keydown", firstGesture, { capture: true });
    };
    audio.addEventListener("playing", stopGestures, { once: true });

    const close = () => {
        if (closed) return;
        closed = true;
        track("wrap_close", { card: index + 1, of: cards.length });
        overlay.classList.add("wx-out");
        fadeTo(0, () => audio.pause());
        window.setTimeout(() => {
            cancelAnimationFrame(raf);
            field?.stop();
            window.clearInterval(decodeTimer);
            document.removeEventListener("keydown", keys);
            stopGestures();
            document.removeEventListener("visibilitychange", visibility);
            audio.pause();
            audio.removeAttribute("src");
            overlay.remove();
            document.documentElement.style.overflow = previousOverflow;
        }, 450);
    };

    let holdTimer = 0;
    let held = false;
    overlay.querySelectorAll<HTMLButtonElement>("[data-wx-prev], [data-wx-next]").forEach((zone) => {
        const forward = zone.hasAttribute("data-wx-next");
        zone.addEventListener("pointerdown", () => {
            held = false;
            holdTimer = window.setTimeout(() => {
                held = true;
                pause(true);
            }, 220);
        });
        zone.addEventListener("pointerup", (event) => {
            window.clearTimeout(holdTimer);
            zone.blur();
            if (held) {
                pause(false);
                return;
            }
            const x = `${(event.clientX / window.innerWidth) * 100}%`;
            const y = `${(event.clientY / window.innerHeight) * 100}%`;
            show(index + (forward ? 1 : -1), x, y);
        });
        zone.addEventListener("pointerleave", () => {
            window.clearTimeout(holdTimer);
            if (held) pause(false);
        });
        zone.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                show(index + (forward ? 1 : -1));
            }
        });
    });

    const keys = (event: KeyboardEvent) => {
        if (event.key === "Escape") close();
        else if (!begun) return;
        else if (event.key === "ArrowRight") show(index + 1, "85%", "50%");
        else if (event.key === "ArrowLeft") show(index - 1, "15%", "50%");
        else if (event.key === " " && !(event.target instanceof HTMLButtonElement)) {
            event.preventDefault();
            pause(!paused);
        }
    };
    const visibility = () => {
        pause(document.hidden);
        if (document.hidden) audio.pause();
        else if (ready && audio.volume > 0) audio.play().catch(() => setSound(false));
    };
    document.addEventListener("keydown", keys);
    document.addEventListener("visibilitychange", visibility);

    closeButton.addEventListener("click", close);
    enter.addEventListener("click", close);
    replay.addEventListener("click", () => {
        cards.forEach((card) => card.classList.remove("on"));
        index = -1;
        show(0);
    });
    share.addEventListener("click", () => {
        copyText(`My 2026 in Urdu AI: 23 models, 4 datasets, a first arXiv paper and a voice merged into Piper. ${location.origin}/wrap/2026`, share);
        track("wrap_share", { year: 2026 });
    });

    overlay.tabIndex = -1;
    field?.start();
    gate.focus({ preventScroll: true });
};
