import Image from "next/image";
import { isRemoteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

interface PolaroidItemProps {
  src: string;
  alt: string;
  rotate?: "left" | "right";
  priority?: boolean;
  className?: string;
}

export function PolaroidItem({
  src,
  alt,
  rotate = "left",
  priority = false,
  className,
}: PolaroidItemProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-3 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0",
        rotate === "left" ? "-rotate-2" : "rotate-2",
        className,
      )}
    >
      <div className="pointer-events-none absolute left-1/2 top-4 h-7 w-24 -translate-x-1/2 -rotate-3 rounded-sm border border-border/50 bg-background/80 shadow-sm backdrop-blur-sm" />
      <div className="pointer-events-none absolute right-7 top-5 h-6 w-10 rotate-12 rounded-sm border border-border/40 bg-background/55 shadow-sm backdrop-blur-sm" />
      <div className="overflow-hidden rounded-[1.1rem] bg-muted">
        <Image
          src={src}
          alt={alt}
          width={640}
          height={640}
          priority={priority}
          unoptimized={isRemoteImage(src)}
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}
