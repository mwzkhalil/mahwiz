import { curatedActivity, curatedUntil, type ActivityItem } from "@data/activity";
import { site } from "@data/site";

const skip = /dumm|test|tmp|scratch|ckpt/i;

const getJson = async (url: string) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
        const response = await fetch(url, {
            signal: controller.signal,
            headers: { Accept: "application/json", "User-Agent": "mahwiz.me build" }
        });
        if (!response.ok) return null;
        return await response.json();
    } catch {
        return null;
    } finally {
        clearTimeout(timer);
    }
};

const hfUser = site.links.huggingFace.split("/").pop() ?? "";
const ghUser = site.links.github.split("/").pop() ?? "";

const fetchHub = async (): Promise<ActivityItem[]> => {
    const [models, datasets] = await Promise.all([
        getJson(`https://huggingface.co/api/models?author=${hfUser}&sort=createdAt&direction=-1&limit=30`),
        getJson(`https://huggingface.co/api/datasets?author=${hfUser}&sort=createdAt&direction=-1&limit=30`)
    ]);
    const toItems = (list: unknown, kind: ActivityItem["kind"], prefix: string) =>
        Array.isArray(list)
            ? list
                  .filter((item) => !item.private && !item.gated && typeof item.createdAt === "string")
                  .map((item) => ({
                      date: item.createdAt.slice(0, 10),
                      kind,
                      title: String(item.id).split("/").pop() ?? item.id,
                      href: `https://huggingface.co/${prefix}${item.id}`
                  }))
            : [];
    return [...toItems(models, "Model", ""), ...toItems(datasets, "Dataset", "datasets/")];
};

const fetchGitHub = async (): Promise<ActivityItem[]> => {
    const repos = await getJson(`https://api.github.com/users/${ghUser}/repos?per_page=30&sort=created&direction=desc`);
    if (!Array.isArray(repos)) return [];
    return repos
        .filter((repo) => !repo.fork && !repo.private && repo.description && repo.license)
        .map((repo) => ({
            date: String(repo.created_at).slice(0, 10),
            kind: "Code" as const,
            title: repo.name,
            href: repo.html_url
        }));
};

let cache: ActivityItem[] | undefined;

export const getActivity = async (limit = 12): Promise<ActivityItem[]> => {
    if (!cache) {
        const live = import.meta.env.ACTIVITY_OFFLINE ? [] : [...(await fetchHub()), ...(await fetchGitHub())];
        const known = new Set(curatedActivity.map((item) => item.href.toLowerCase()));
        const fresh = live.filter(
            (item) => item.date > curatedUntil && !skip.test(item.title) && !known.has(item.href.toLowerCase())
        );
        cache = [...fresh, ...curatedActivity].sort((a, b) => b.date.localeCompare(a.date));
    }
    return cache.slice(0, limit);
};
