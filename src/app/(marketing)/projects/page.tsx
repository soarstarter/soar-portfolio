import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { ProjectCard } from "@/components/marketing/project-card";
import { Button } from "@/components/ui/button";
import { projects, projectsPage } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description: projectsPage.description,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title={projectsPage.title}
        description={projectsPage.description}
        actions={projectsPage.links.map((link) => (
          <Button
            key={link.label}
            asChild
            variant={link.color === "neutral" ? "secondary" : "outline"}
          >
            <Link href={link.href}>{link.label}</Link>
          </Button>
        ))}
      />
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
