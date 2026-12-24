import type { Metadata } from "next";
import Link from "next/link";
import { blog, posts } from "@/config/site";
import { Cover } from "@/components/blog/cover";
import { PostMeta } from "@/components/blog/post-card";
import { PostList } from "@/components/blog/post-list";

export const metadata: Metadata = {
  title: blog.title,
  description: blog.lead,
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((p) => p.featured) ?? sorted[0];
  const rest = sorted.filter((p) => p !== featured);

  return (
    <>
      <section aria-labelledby="blog-title" className="pt-[calc(var(--header-h)_+_var(--space-2xl))] pb-(--space-xl)">
        <div className="wrap">
          <h1 id="blog-title" className="hero-title">
            {blog.title}
          </h1>
          <p className="mt-6 max-w-[40rem] text-intro leading-[1.4]">{blog.lead}</p>
        </div>
      </section>

      {featured ? (
        <section aria-label="Featured post" className="pb-(--space-2xl)">
          <div className="wrap">
            <article className="group relative grid items-center gap-x-12 gap-y-7 lg:grid-cols-12">
              <div className="overflow-hidden rounded-panel lg:col-span-7">
                <Cover art={featured.cover} className="transition-transform duration-300 ease-swift group-hover:scale-[1.02]" />
              </div>
              <div className="lg:col-span-5">
                <PostMeta post={featured} />
                <h2 className="mt-4 text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.04]">
                  <Link href={`/blog/${featured.slug}`} className="no-underline after:absolute after:inset-0 after:content-['']">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-5 text-intro leading-[1.4] text-muted">{featured.excerpt}</p>
                <p className="mt-6 font-semibold">
                  {featured.author.name}
                  <span className="font-normal text-muted">, {featured.author.role}</span>
                </p>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section aria-label="All posts" className="pb-(--space-3xl)">
        <div className="wrap">
          <PostList posts={rest} />
        </div>
      </section>
    </>
  );
}
