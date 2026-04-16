import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { type BlogPostRecord, formatBlogDate } from "@/data/blog";
import { isRemoteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  post: BlogPostRecord;
  className?: string;
  compact?: boolean;
  direction?: "forward" | "backward";
}

export function ArticleCard({
  post,
  className,
  compact = false,
  direction = "forward",
}: ArticleCardProps) {
  const Arrow = direction === "forward" ? ArrowRight : ArrowLeft;
  const imageSrc = post.image ?? post.author?.avatar ?? "";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group grid gap-5 rounded-[1.75rem] border border-border/80 bg-card/70 p-4 transition-colors hover:bg-muted/40 sm:grid-cols-[168px_minmax(0,1fr)] sm:items-center sm:p-5",
        className,
      )}
    >
      <div
        className={cn(
          "overflow-hidden rounded-[1.2rem] border border-border/70 bg-muted shadow-[0_18px_36px_-24px_rgba(0,0,0,0.55)]",
          compact ? "rotate-0" : "-rotate-2 group-even:rotate-2",
        )}
      >
        <Image
          src={imageSrc}
          alt={post.title}
          width={640}
          height={420}
          unoptimized={isRemoteImage(imageSrc)}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>{formatBlogDate(post.date)}</span>
          {typeof post.minRead === "number" ? (
            <Badge variant="secondary">{post.minRead} min read</Badge>
          ) : null}
        </div>
        <h2 className="mt-3 text-2xl font-medium tracking-tight">
          {post.title}
        </h2>
        {post.description ? (
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {post.description}
          </p>
        ) : null}
        <div className="mt-4 flex items-center gap-3 text-sm">
          <span className="font-medium">
            {post.author?.name ?? "Leo"}
          </span>
          <span className="inline-flex items-center gap-1 text-muted-foreground transition-transform group-hover:translate-x-1">
            <Arrow className="size-4" />
            {direction === "forward" ? "Read article" : "Previous article"}
          </span>
        </div>
      </div>
    </Link>
  );
}
