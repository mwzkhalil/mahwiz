const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

export const countUp = (element: HTMLElement, duration = 900) => {
    const source = element.dataset.countText ?? element.textContent ?? "";
    element.dataset.countText = source;
    if (reduced()) {
        element.textContent = source;
        return;
    }
    const parts = [...source.matchAll(NUMBER)].map((match) => {
        const raw = match[0];
        const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
        return { raw, value: Number(raw.replaceAll(",", "")), decimals, commas: raw.includes(",") };
    });
    if (!parts.length) return;
    const start = performance.now();
    const frame = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - t) ** 3;
        let i = 0;
        element.textContent = source.replace(NUMBER, () => {
            const part = parts[i++];
            const value = part.value * eased;
            const text = value.toFixed(part.decimals);
            return part.commas ? Number(text).toLocaleString("en-US", { minimumFractionDigits: part.decimals }) : text;
        });
        if (t < 1) requestAnimationFrame(frame);
        else element.textContent = source;
    };
    requestAnimationFrame(frame);
};

const observe = (selector: string, run: (element: HTMLElement) => void) => {
    const items = document.querySelectorAll<HTMLElement>(`${selector}:not([data-animated])`);
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
        items.forEach(run);
        return;
    }
    const observer = new IntersectionObserver(
        (entries) =>
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                observer.unobserve(entry.target);
                run(entry.target as HTMLElement);
            }),
        { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((item) => {
        item.dataset.animated = "pending";
        observer.observe(item);
    });
};

const bind = () => {
    observe("[data-countup]", (element) => {
        element.dataset.animated = "done";
        countUp(element);
    });
    observe("[data-stagger]", (element) => {
        element.dataset.animated = "done";
        [...element.children].forEach((child, i) => {
            (child as HTMLElement).style.setProperty("--i", String(i));
        });
        element.classList.add("stagger-in");
    });
};

document.addEventListener("astro:page-load", bind);
