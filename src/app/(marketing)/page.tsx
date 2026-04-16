import { AboutSection } from "@/components/landing/about-section";
import { BlogPreview } from "@/components/landing/blog-preview";
import { FAQSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero";
import { TestimonialsSection } from "@/components/landing/testimonials";
import { WorkExperience } from "@/components/landing/work-experience";
import { StructuredData } from "@/components/structured-data";
import { seo } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { blog } from "../../../.source/server";

export const metadata = createPageMetadata({
  title: seo.title,
  description: seo.description,
  path: "/",
});

export default function Home() {
  const posts = [...blog]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 3)
    .map((post) => ({
      slug: post.info.path.replace(/\.mdx?$/, ""),
      title: post.title,
      description: post.description,
    }));

  return (
    <>
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteConfig.title,
            url: siteConfig.url,
            description: siteConfig.description,
          },
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
            jobTitle: "Full Stack Web Developer",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Los Angeles",
              addressRegion: "CA",
              addressCountry: "US",
            },
            sameAs: Object.values(siteConfig.social),
          },
        ]}
      />
      <HeroSection />
      <section className="px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:gap-8">
        <AboutSection />
        <WorkExperience />
      </section>
      <div className="mt-12">
        <BlogPreview posts={posts} />
      </div>
      <div className="mt-12">
        <TestimonialsSection />
      </div>
      <FAQSection />
    </>
  );
}
