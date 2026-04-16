import { ArticleCard } from "@/components/marketing/article-card";
import { PageHero } from "@/components/marketing/page-hero";
import { blogPosts } from "@/data/blog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Thoughts on web development, TypeScript, APIs, performance, and building for the modern web.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Writing about web development, tools, and the craft of building products."
        description="Practical notes on full stack development, TypeScript, APIs, performance, security, and the technologies that power modern web applications."
      />
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto flex max-w-4xl flex-col gap-5">
          {blogPosts.map((post) => (
            <ArticleCard
              key={post.slug}
              post={post}
              className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700"
            />
          ))}
        </div>
      </section>
    </>
  );
}
