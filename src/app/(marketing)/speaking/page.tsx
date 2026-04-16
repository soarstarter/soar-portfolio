import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { speakingEvents, speakingPage } from "@/data/speaking";
import { createPageMetadata } from "@/lib/metadata";

const categoryLabels = {
  Conference: "Conferences",
  "Live talk": "Live talks",
  Podcast: "Podcasts",
} as const;

export const metadata = createPageMetadata({
  title: "Speaking",
  description:
    "Talks and workshops on full stack development, SaaS architecture, and modern web technologies.",
  path: "/speaking",
});

function formatEventDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export default function SpeakingPage() {
  const grouped = Object.entries(categoryLabels).map(([category, label]) => ({
    category,
    label,
    events: speakingEvents.filter((event) => event.category === category),
  }));

  return (
    <>
      <PageHero
        eyebrow="On Stage"
        title={speakingPage.title}
        description={speakingPage.description}
        actions={
          <Button asChild>
            <Link href={speakingPage.ctaHref}>{speakingPage.ctaLabel}</Link>
          </Button>
        }
      />
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl space-y-12">
          {grouped.map((group) => (
            <div
              key={group.category}
              className="grid gap-6 border-t border-border/70 pt-8 lg:grid-cols-[220px_minmax(0,1fr)]"
            >
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                  Category
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                  {group.label}
                </h2>
              </div>
              <div className="space-y-4">
                {group.events.map((event, index) => (
                  <article
                    key={`${event.title}-${event.date}`}
                    className="animate-in fade-in-0 slide-in-from-bottom-3 rounded-[1.5rem] border border-border/80 border-l-4 border-l-primary bg-card/60 p-5 duration-700"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{formatEventDate(event.date)}</span>
                      <span>&bull;</span>
                      <span>{event.location}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-medium tracking-tight">
                      {event.title}
                    </h3>
                    {event.url ? (
                      <Link
                        href={event.url}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium transition-transform hover:translate-x-1"
                      >
                        {event.category === "Podcast" ? "Listen" : "Watch"}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
