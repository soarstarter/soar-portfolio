export const siteConfig = {
  name: "Leo",
  title: "Leo | Full Stack Web Developer",
  description:
    "Portfolio of Leo, a Los Angeles-based full stack web developer passionate about building web products and SaaS templates.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://portfolio.soar.studio",
  locale: "en_US",
  email: "contact@soarstarter.com",
  location: "Los Angeles, California, USA",
  keywords: [
    "Leo",
    "full stack developer portfolio",
    "web developer portfolio",
    "SaaS website template",
    "Los Angeles developer",
    "React developer",
    "Next.js developer",
    "portfolio website",
  ],
  social: {
    github: "https://github.com/soarstarter",
  },
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
