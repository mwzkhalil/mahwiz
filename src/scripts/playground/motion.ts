export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const whenVisible = (element: Element, run: () => void, margin = "0px 0px -10% 0px") => {
    if (!("IntersectionObserver" in window)) {
        run();
        return;
    }
    const observer = new IntersectionObserver(
        (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                observer.disconnect();
                run();
            }
        },
        { rootMargin: margin }
    );
    observer.observe(element);
};

export const whileVisible = (element: Element, start: () => void, stop: () => void) => {
    if (!("IntersectionObserver" in window)) return start();
    new IntersectionObserver((entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? start() : stop()));
    }).observe(element);
};

export const typeInto = (target: HTMLTextAreaElement | HTMLElement, text: string, speed = 45) =>
    new Promise<void>((resolve) => {
        const chars = [...text];
        const set = (value: string) => {
            if (target instanceof HTMLTextAreaElement) target.value = value;
            else target.textContent = value;
        };
        if (reduced()) {
            set(text);
            resolve();
            return;
        }
        let i = 0;
        const step = () => {
            set(chars.slice(0, ++i).join(""));
            if (i < chars.length) window.setTimeout(step, speed);
            else resolve();
        };
        step();
    });

export const setupReveal = () => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal-on-scroll]:not(.revealed)");
    if (reduced() || !("IntersectionObserver" in window)) {
        items.forEach((item) => item.classList.add("revealed"));
        return;
    }
    const observer = new IntersectionObserver(
        (entries) =>
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            }),
        { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((item) => observer.observe(item));
};
