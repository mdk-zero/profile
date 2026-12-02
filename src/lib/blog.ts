import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  publishedAt: string | null;
  tags: string[];
};

const reader = () => createReader(process.cwd(), keystaticConfig);

const summarize = (slug: string, entry: Awaited<ReturnType<ReturnType<typeof reader>["collections"]["blog"]["read"]>> & {}): PostSummary => ({
  slug,
  title: entry.title || slug,
  excerpt: entry.excerpt || "",
  coverImage: entry.coverImage || null,
  publishedAt: entry.publishedAt ?? null,
  tags: [...(entry.tags || [])],
});

// Newest first; posts without a date go last. Posts dated in the future stay hidden
// until that day (the site rebuilds on every save, so schedule by setting the date).
export const getPosts = cache(async (): Promise<PostSummary[]> => {
  const today = new Date().toISOString().slice(0, 10);
  const posts = await reader().collections.blog.all();
  return posts
    .map((post) => summarize(post.slug, post.entry))
    .filter((post) => !post.publishedAt || post.publishedAt <= today)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
});

export const getPost = cache(async (slug: string) => {
  const entry = await reader().collections.blog.read(slug);
  if (!entry) return null;
  const post = summarize(slug, entry);
  const today = new Date().toISOString().slice(0, 10);
  if (post.publishedAt && post.publishedAt > today) return null;
  return { ...post, content: await entry.content() };
});

export const formatPostDate = (date: string | null) =>
  date
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : "";

export const readingMinutes = (words: number) => Math.max(1, Math.round(words / 220));
