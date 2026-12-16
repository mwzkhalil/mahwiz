import type { APIRoute } from "astro";
import { publishedPosts } from "@utils/posts";
import { site as identity } from "@data/site";

const escape = (value: string) =>
    value.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c] ?? c);

export const GET: APIRoute = async ({ site }) => {
    const origin = site?.origin ?? identity.url;
    const posts = await publishedPosts();
    const items = posts.map((post) => {
        const link = `${origin}/blog/${post.id}`;
        return [
            "    <item>",
            `      <title>${escape(post.data.title)}</title>`,
            `      <link>${link}</link>`,
            `      <guid isPermaLink="true">${link}</guid>`,
            `      <description>${escape(post.data.description)}</description>`,
            `      <pubDate>${post.data.createdAt.toUTCString()}</pubDate>`,
            ...(post.data.category ? [`      <category>${escape(post.data.category)}</category>`] : []),
            "    </item>"
        ].join("\n");
    });
    const body = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "  <channel>",
        `    <title>${escape(identity.name)}</title>`,
        `    <link>${origin}/blog</link>`,
        `    <description>${escape(identity.sections.posts)}</description>`,
        "    <language>en</language>",
        `    <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />`,
        ...items,
        "  </channel>",
        "</rss>"
    ].join("\n");
    return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
