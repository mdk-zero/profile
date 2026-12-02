import Link from "next/link";
import { formatPostDate, getPosts } from "@/lib/blog";

const LATEST = 3;

export async function Blog() {
  const posts = await getPosts();
  const latest = posts.slice(0, LATEST);

  return (
    <section id="blog" aria-labelledby="blog-title" className="page py-24 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 id="blog-title" className="section-title">
          Blog
        </h2>
        {posts.length > 0 && (
          <Link href="/blog" className="link">
            All posts
          </Link>
        )}
      </div>

      {latest.length === 0 ? (
        <p className="mt-12">No posts yet. Check back soon.</p>
      ) : (
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {latest.map((post) => (
            <li key={post.slug} className="border-t border-ink pt-6">
              <time dateTime={post.publishedAt ?? undefined} className="text-base text-muted">
                {formatPostDate(post.publishedAt)}
              </time>
              <h3 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.015em]">
                <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="transition-colors hover:text-blue">
                  {post.title}
                </Link>
              </h3>
              {post.excerpt && <p className="mt-3 max-w-[40ch]">{post.excerpt}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
