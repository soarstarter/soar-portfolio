import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { BlurIn } from "@/components/landing/blur-in";
import { TechIcon } from "@/components/landing/tech-icon";
import { Marquee } from "@/components/motion/marquee";
import { Button } from "@/components/ui/button";
import { hero } from "@/data/home";
import { isRemoteImage } from "@/lib/images";

function TechCard({ name, description, color }: { name: string; description: string; color: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card px-5 py-3 shadow-sm">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted/50">
        <TechIcon name={name} color={color} />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="py-18 sm:py-24 lg:py-32 text-center">
      <div className="flex flex-col items-center gap-4 px-4">
        <BlurIn delay={0.1}>
          <Image
            src={hero.profileImage}
            alt="Profile"
            width={72}
            height={72}
            unoptimized={isRemoteImage(hero.profileImage)}
            className="size-18 rounded-full ring ring-border ring-offset-3 ring-offset-background object-cover"
          />
        </BlurIn>

        <BlurIn delay={0.1}>
          <h1 className="mx-auto max-w-lg text-pretty text-3xl sm:text-4xl lg:text-5xl font-bold">
            {hero.title}
          </h1>
        </BlurIn>

        <BlurIn delay={0.3}>
          <p className="mx-auto max-w-2xl text-pretty text-md text-muted-foreground">
            {hero.description}
          </p>
        </BlurIn>

        <BlurIn delay={0.5}>
          <div className="flex items-center gap-2 mt-4">
            <Button asChild>
              <a href={hero.mainCtaHref} target="_blank" rel="noopener noreferrer">
                {hero.mainCtaLabel}
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>

            <Button asChild variant="outline">
              <a href={hero.ctaHref} target="_blank" rel="noopener noreferrer">
                {hero.ctaLabel}
              </a>
            </Button>
          </div>
        </BlurIn>
      </div>

      <div className="mt-24 space-y-4">
        <div className="mb-2 px-4">
          <h2 className="text-2xl font-bold">My Technologies</h2>
          <p className="my-4 text-sm text-muted-foreground">
            I&apos;m proficient in a range of modern technologies that empower me to build highly functional solutions.
          </p>
        </div>
        <Marquee className="py-2 [--duration:35s] [--gap:1rem]" pauseOnHover>
          {hero.techStack.row1.map((tech) => (
            <TechCard key={tech.name} {...tech} />
          ))}
        </Marquee>
        <Marquee className="py-2 [--duration:35s] [--gap:1rem]" pauseOnHover reverse>
          {hero.techStack.row2.map((tech) => (
            <TechCard key={tech.name} {...tech} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
