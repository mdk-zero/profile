import type { Metadata } from "next";
import { BlogLink } from "@/components/blog/BlogLink";
import { formatPostDate, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Blog | ${site.name}`,
  description: "Notes on building websites and web apps, and what I'm learning along the way.",
};

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <div className="page py-16 md:py-24">
      <h1 className="section-title">Blog</h1>
      <p className="lead mt-4 max-w-2xl">
        Notes on building websites and web apps, and what I&apos;m learning along the way.
      </p>

      {posts.length === 0 ? (
        <p className="mt-16 text-muted">No posts yet. Check back soon.</p>
      ) : (
        <ul className="mt-14 border-t border-rule">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-rule">
              <BlogLink
                slug={post.slug}
                className="group grid gap-x-10 gap-y-2 py-8 md:grid-cols-[11rem_1fr]"
              >
                <time dateTime={post.publishedAt ?? undefined} className="text-base text-muted md:pt-1.5">
                  {formatPostDate(post.publishedAt)}
                </time>
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink transition-colors group-hover:text-blue md:text-3xl">
                    {post.title}
                  </h2>
                  {post.excerpt && <p className="mt-2 max-w-2xl">{post.excerpt}</p>}
                  {post.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2 text-sm text-muted">
                      {post.tags.map((tag) => (
                        <li key={tag} className="border border-rule px-2 py-0.5">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </BlogLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
