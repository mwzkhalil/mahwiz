import { reduced, typeInto, whileVisible } from "@scripts/playground/motion";

export const setupLafzyn = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const items: { urdu: string; ipa: string }[] = JSON.parse(root.querySelector("script[type='application/json']")?.textContent ?? "[]");
    const urdu = root.querySelector<HTMLElement>("[data-urdu]")!;
    const ipa = root.querySelector<HTMLElement>("[data-ipa]")!;
    let index = 0;
    let timer = 0;
    let running = false;

    const step = async () => {
        if (!running) return;
        const item = items[index % items.length];
        index++;
        urdu.classList.remove("fade-in");
        void urdu.offsetWidth;
        urdu.textContent = item.urdu;
        urdu.classList.add("fade-in");
        ipa.textContent = "";
        await typeInto(ipa, item.ipa, 60);
        timer = window.setTimeout(step, 2200);
    };

    whileVisible(
        root,
        () => {
            if (running) return;
            running = true;
            if (reduced()) {
                urdu.textContent = items[0].urdu;
                ipa.textContent = items[0].ipa;
                return;
            }
            step();
        },
        () => {
            running = false;
            window.clearTimeout(timer);
        }
    );
};
