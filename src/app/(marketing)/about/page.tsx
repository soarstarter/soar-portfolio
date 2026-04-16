import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { PolaroidItem } from "@/components/polaroid-item";
import { aboutPage } from "@/data/about";
import { hero } from "@/data/home";
import { isRemoteImage } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";
import { renderRichText } from "@/lib/rich-text";


export const metadata = createPageMetadata({
  title: "About",
  description: aboutPage.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1.15fr)_320px] lg:items-center">
          <PageHero
            eyebrow="Profile"
            title={aboutPage.title}
            description={aboutPage.description}
            className="border-none px-0 pb-0 pt-0"
          />
          <div className="justify-self-center lg:justify-self-end">
            <div className="rotate-2 overflow-hidden rounded-[2rem] border border-border/80 bg-card p-3 shadow-[0_28px_80px_-38px_rgba(0,0,0,0.55)]">
              <Image
                src={hero.profileImage}
                alt="Leo portrait"
                width={520}
                height={620}
                priority
                unoptimized={isRemoteImage(hero.profileImage)}
                className="aspect-[4/5] w-[280px] rounded-[1.4rem] object-cover ring-1 ring-border/60"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-6">{renderRichText(aboutPage.content)}</div>
          <div className="space-y-8 lg:pt-8">
            {aboutPage.images.map((image, index) => (
              <PolaroidItem
                key={image.alt}
                src={image.src}
                alt={image.alt}
                rotate={index % 2 === 0 ? "left" : "right"}
                className={index === 1 ? "lg:-ml-8" : ""}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
