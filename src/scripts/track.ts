type Params = Record<string, string | number | boolean>;

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
        clarity?: (...args: unknown[]) => void;
    }
}

export const track = (name: string, params: Params = {}) => {
    try {
        window.gtag?.("event", name, params);
        window.clarity?.("event", name);
    } catch {}
};
