import { getCollection, type CollectionEntry } from "astro:content";

export const readingTime = (post: CollectionEntry<"posts">) => {
    if (post.data.readingTime) return post.data.readingTime;
    const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(words / 200))} min`;
};

export const publishedPosts = async () =>
    (await getCollection("posts", (post) => import.meta.env.DEV || !post.data.draft)).sort(
        (a, b) => b.data.createdAt.getTime() - a.data.createdAt.getTime()
    );

export const relatedPosts = (post: CollectionEntry<"posts">, all: CollectionEntry<"posts">[], limit = 3) => {
    const tags = new Set(post.data.tags ?? []);
    return all
        .filter((other) => other.id !== post.id)
        .map((other) => ({
            other,
            score:
                (other.data.tags ?? []).filter((tag) => tags.has(tag)).length +
                (other.data.category && other.data.category === post.data.category ? 2 : 0)
        }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((item) => item.other);
};
