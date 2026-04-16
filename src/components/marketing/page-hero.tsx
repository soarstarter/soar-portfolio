import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  className,
  align = "left",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute left-1/2 top-12 h-48 w-48 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div
        className={cn(
          "relative z-10 mx-auto max-w-4xl",
          align === "center" && "text-center",
        )}
      >
        {eyebrow ? (
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
        {actions ? (
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        ) : null}
      </div>
    </section>
  );
}
