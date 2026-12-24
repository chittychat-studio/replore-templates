import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blog, posts } from "@/config/site";
import { Cover } from "@/components/blog/cover";
import { PostBody } from "@/components/blog/post-body";
import { PostCard, PostMeta } from "@/components/blog/post-card";
import { initials } from "@/lib/format";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category) || b.date.localeCompare(a.date))
    .slice(0, 2);

  return (
    <article aria-labelledby="post-title">
      <header className="pt-[calc(var(--header-h)_+_var(--space-xl))]">
        <div className="wrap wrap-m">
          <Link href="/blog" className="link-slide font-medium text-muted hover:text-ink">
            {blog.backLabel}
          </Link>
          <div className="mt-8 max-w-[52rem]">
            <PostMeta post={post} />
            <h1 id="post-title" className="mt-4 text-[clamp(2.25rem,1.3rem+3.6vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">
              {post.title}
            </h1>
            <p className="mt-6 text-intro leading-[1.4] text-muted">{post.excerpt}</p>
            <div className="mt-8 flex items-center gap-3.5">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-accent font-semibold text-accent-ink">
                {initials(post.author.name)}
              </span>
              <p>
                <span className="block font-semibold">{post.author.name}</span>
                <span className="block text-caption text-muted">{post.author.role}</span>
              </p>
            </div>
          </div>
          <Cover art={post.cover} className="mt-(--space-xl)" />
        </div>
      </header>

      <div className="wrap wrap-narrow py-(--space-2xl)">
        <PostBody blocks={post.body} />
      </div>

      {related.length ? (
        <aside aria-labelledby="related-title" className="bg-surface py-(--space-2xl)">
          <div className="wrap wrap-m">
            <h2 id="related-title">{blog.relatedTitle}</h2>
            <ul className="mt-(--space-l) grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} onSurface />
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </article>
  );
}
