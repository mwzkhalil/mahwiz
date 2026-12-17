import { track } from "@scripts/track";

const flash = (button: HTMLElement, label: string) => {
    const original = button.dataset.label ?? button.textContent ?? "";
    button.dataset.label = original;
    button.textContent = label;
    window.setTimeout(() => {
        button.textContent = original;
    }, 1400);
};

export const copyText = async (text: string, button?: HTMLElement) => {
    try {
        await navigator.clipboard.writeText(text);
        if (button) flash(button, "Copied");
        return true;
    } catch {
        if (button) flash(button, "Copy failed");
        return false;
    }
};

export const downloadText = (text: string, filename: string, type = "text/plain") => {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
};

const bind = () => {
    document.querySelectorAll<HTMLElement>("[data-copy-target]").forEach((button) => {
        if (button.dataset.copyReady) return;
        button.dataset.copyReady = "true";
        button.addEventListener("click", () => {
            const target = document.getElementById(button.dataset.copyTarget ?? "");
            if (target) {
                copyText(target.textContent?.trim() ?? "", button);
                track("copy", { target: button.dataset.copyTarget ?? "" });
            }
        });
    });
};

document.addEventListener("astro:page-load", bind);
