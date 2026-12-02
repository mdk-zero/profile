import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentRenderer } from "@keystatic/core/renderer";
import { ArrowLeft } from "lucide-react";
import { BlogLink } from "@/components/blog/BlogLink";
import { formatPostDate, getPost, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | ${site.name}`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="page py-12 md:py-20">
      <div className="mx-auto max-w-[44rem]">
        <BlogLink className="inline-flex items-center gap-2 text-base text-muted transition-colors hover:text-blue">
          <ArrowLeft className="size-4" aria-hidden="true" />
          All posts
        </BlogLink>

        <header className="mt-10">
          <time dateTime={post.publishedAt ?? undefined} className="text-base text-muted">
            {formatPostDate(post.publishedAt)}
          </time>
          <h1 className="section-title mt-3">{post.title}</h1>
          {post.excerpt && <p className="lead mt-5">{post.excerpt}</p>}
        </header>

        {post.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element -- covers are arbitrary uploads of unknown size
          <img src={post.coverImage} alt="" className="mt-10 w-full border border-rule" />
        )}

        <div className="prose mt-10">
          <DocumentRenderer document={post.content} />
        </div>

        {post.tags.length > 0 && (
          <ul className="mt-14 flex flex-wrap gap-2 border-t border-rule pt-6 text-sm text-muted">
            {post.tags.map((tag) => (
              <li key={tag} className="border border-rule px-2 py-0.5">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
