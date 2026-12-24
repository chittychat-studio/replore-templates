import Link from "next/link";
import type { Post } from "@/config/types";
import { blog } from "@/config/site";
import { formatShortDate } from "@/lib/format";
import { Cover } from "./cover";

export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-caption text-muted">
      <span className="font-semibold text-ink">{post.category}</span>
      <span aria-hidden="true">/</span>
      <time dateTime={post.date}>{formatShortDate(post.date)}</time>
      <span aria-hidden="true">/</span>
      <span>
        {post.readMinutes} {blog.readLabel}
      </span>
    </p>
  );
}

/** A post in a list. The whole card is one link, named by the title. */
export function PostCard({ post, onSurface = false }: { post: Post; onSurface?: boolean }) {
  return (
    <article className="group relative flex flex-col">
      <div className="overflow-hidden rounded-panel">
        <Cover art={post.cover} tone={onSurface ? "bg" : "surface"} className="transition-transform duration-300 ease-swift group-hover:scale-[1.02]" />
      </div>
      <div className="mt-5">
        <PostMeta post={post} />
        <h3 className="mt-2.5 text-[clamp(1.375rem,1.15rem+0.8vw,1.75rem)] leading-[1.15]">
          <Link href={`/blog/${post.slug}`} className="no-underline after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-muted">{post.excerpt}</p>
      </div>
    </article>
  );
}
