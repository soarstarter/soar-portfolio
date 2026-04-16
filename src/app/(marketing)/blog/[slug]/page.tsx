import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyLinkButton } from "@/components/copy-link-button";
import { ArticleCard } from "@/components/marketing/article-card";
import { Badge } from "@/components/ui/badge";
import {
  blogPosts,
  formatBlogDate,
  getAdjacentBlogPosts,
  getBlogPost,
  getBlogPostComponent,
} from "@/data/blog";
import { StructuredData } from "@/components/structured-data";
import { isRemoteImage } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { useMDXComponents } from "../../../../../mdx-components";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return createPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.date.toISOString(),
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const PostContent = getBlogPostComponent(slug);

  if (!post || !PostContent) {
    notFound();
  }

  const { previous, next } = getAdjacentBlogPosts(slug);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date.toISOString(),
          url: absoluteUrl(`/blog/${slug}`),
          ...(post.image ? { image: post.image } : {}),
          author: {
            "@type": "Person",
            name: post.author?.name ?? siteConfig.name,
            url: siteConfig.url,
          },
        }}
      />
      <section className="px-4 pb-12 pt-24 sm:px-6 sm:pt-28">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Blog
          </Link>

          <div className="mt-8 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
              <span>{formatBlogDate(post.date)}</span>
              {typeof post.minRead === "number" ? (
                <Badge variant="secondary">{post.minRead} min read</Badge>
              ) : null}
            </div>
            <h1 className="mx-auto mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            {post.description ? (
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
                {post.description}
              </p>
            ) : null}
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-border/80 bg-card px-4 py-2 text-left">
              <Image
                src={post.author?.avatar ?? ""}
                alt={post.author?.name ?? "Leo"}
                width={44}
                height={44}
                className="size-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">
                  {post.author?.name ?? "Leo"}
                </p>
                <p className="text-xs text-muted-foreground">Author</p>
              </div>
            </div>
          </div>

          {post.image ? (
            <div className="mt-10 overflow-hidden rounded-[2rem] border border-border/80 bg-muted shadow-[0_28px_80px_-38px_rgba(0,0,0,0.55)]">
              <Image
                src={post.image}
                alt={post.title}
                width={1440}
                height={900}
                priority
                unoptimized={isRemoteImage(post.image)}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}

          <div className="mt-6 flex justify-center">
            <CopyLinkButton />
          </div>
        </div>
      </section>

      <article className="px-4 pb-16 sm:px-6">
        <div className="prose prose-neutral mx-auto max-w-3xl dark:prose-invert prose-headings:tracking-tight prose-a:decoration-border prose-a:underline-offset-4 prose-img:rounded-2xl">
          <PostContent components={useMDXComponents()} />
        </div>
      </article>

      <section className="border-t px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {previous ? (
            <ArticleCard post={previous} compact direction="backward" />
          ) : (
            <div className="rounded-[1.75rem] border border-dashed border-border/80 p-6 text-sm text-muted-foreground">
              You are at the newest article.
            </div>
          )}
          {next ? (
            <ArticleCard post={next} compact direction="forward" />
          ) : (
            <div className="rounded-[1.75rem] border border-dashed border-border/80 p-6 text-sm text-muted-foreground">
              You are at the oldest article.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
