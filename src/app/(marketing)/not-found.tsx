import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="px-4 py-28 sm:px-6 sm:py-36">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-border/80 bg-card/70 px-6 py-12 text-center shadow-[0_24px_60px_-34px_rgba(0,0,0,0.45)] sm:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          This page drifted off the map.
        </h1>
        <p className="mt-4 text-pretty text-base leading-7 text-muted-foreground">
          The link may be outdated, the page may have moved, or the route was
          never part of this portfolio.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild>
            <Link href="/">
              Back to home
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
