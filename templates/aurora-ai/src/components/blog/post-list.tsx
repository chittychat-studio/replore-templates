"use client";

import { useState } from "react";
import { blog } from "@/config/site";
import type { Post } from "@/config/types";
import { PostCard } from "./post-card";

/** Topic filter and the grid of posts, with an empty state for a topic that has none yet. */
export function PostList({ posts }: { posts: Post[] }) {
  const [topic, setTopic] = useState<string | null>(null);
  const shown = topic ? posts.filter((p) => p.category === topic) : posts;
  const topics: (string | null)[] = [null, ...blog.categories];

  return (
    <div>
      <ul aria-label={blog.filterLabel} className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <li key={t ?? "all"}>
            <button
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className="min-h-10 rounded-full bg-surface px-4 text-[0.9375rem] font-medium transition-[background-color,color,transform] duration-200 ease-swift hover:bg-surface-2 active:scale-[0.97] aria-pressed:bg-ink aria-pressed:text-bg"
            >
              {t ?? blog.allLabel}
            </button>
          </li>
        ))}
      </ul>

      <p className="sr-only" aria-live="polite">
        {shown.length === 1 ? "1 post" : `${shown.length} posts`}
      </p>

      {shown.length ? (
        <ul key={topic ?? "all"} className={`arrive mt-(--space-l) grid gap-x-8 gap-y-14 sm:grid-cols-2 ${shown.length === 4 ? "" : "lg:grid-cols-3"}`}>
          {shown.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="arrive mt-(--space-l) grid justify-items-start gap-4 rounded-panel bg-surface px-7 py-12 sm:px-10">
          <p className="text-intro">{blog.empty}</p>
          <button type="button" className="btn btn-ink btn-sm" onClick={() => setTopic(null)}>
            {blog.emptyAction}
          </button>
        </div>
      )}
    </div>
  );
}
