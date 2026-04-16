import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { blog as blogData } from "@/data/home";

interface BlogPost {
  slug: string;
  title: string;
  description?: string;
}

export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="px-4 sm:px-6">
      <h2 className="text-xl sm:text-xl lg:text-2xl font-medium">
        {blogData.title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {blogData.description}
      </p>

      {posts.length > 0 ? (
        <div className="mt-6 flex flex-col gap-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center justify-between py-3 border-b border-border last:border-0 hover:bg-muted/30 -mx-2 px-2 rounded-md transition-colors"
            >
              <div>
                <h3 className="font-medium">{post.title}</h3>
                {post.description && (
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {post.description}
                  </p>
                )}
              </div>
              <span className="flex items-center gap-0 text-sm text-primary">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                  Read Article
                </span>
                <ArrowRight className="h-4 w-4 transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted-foreground italic">
          No posts yet.
        </p>
      )}
    </section>
  );
}
