import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { ProjectRecord } from "@/data/projects";
import { isRemoteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectRecord;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const reverse = index % 2 === 1;

  return (
    <article className="animate-in fade-in-0 slide-in-from-bottom-3 rounded-[2rem] border border-border/80 bg-card/60 p-4 duration-700 sm:p-6">
      <div
        className={cn(
          "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center",
          reverse && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]",
        )}
      >
        <div className={cn(reverse && "lg:order-2")}>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            {project.date}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            {project.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
          <Link
            href={project.url}
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium transition-transform hover:translate-x-1"
          >
            View Project
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className={cn(reverse && "lg:order-1")}>
          <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-muted shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)]">
            <Image
              src={project.image}
              alt={project.title}
              width={1200}
              height={900}
              unoptimized={isRemoteImage(project.image)}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
