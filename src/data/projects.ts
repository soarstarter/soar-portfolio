export const projectsPage = {
	title: "Building SaaS Starters, Shipping Faster.",
	description:
		"I build full-stack SaaS templates that give developers and founders a head start. Each template comes with authentication, payments, dashboards, blog, docs, i18n, and more — so you can focus on what makes your product unique.",
	links: [
		{
			label: "Visit SoarStarter",
			href: "https://soarstarter.com",
			color: "neutral" as const,
		},
		{ label: "Email me", href: "mailto:contact@soarstarter.com" },
	],
};

export const projects = [
	{
		title: "SoarStarter Nuxt",
		description:
			"A full-stack SaaS starter built with Nuxt.js, Better Auth, Drizzle ORM, Creem payments, Shadcn Vue, and Nuxt Content. Includes authentication, billing, dashboard, blog, documentation, i18n, dark/light theming, SEO optimization, email templates, and legal pages — everything you need to launch a SaaS product with the Vue ecosystem.",
		image: "/projects/nuxt.png",
		url: "https://soarstarter.com/nuxt",
		tags: ["Nuxt.js", "Vue", "Better Auth", "Drizzle ORM", "Shadcn Vue", "Tailwind CSS"],
		date: "2025",
	},
	{
		title: "SoarStarter Next.js",
		description:
			"A full-stack SaaS starter built with Next.js, Better Auth, Drizzle ORM, Creem payments, Shadcn UI, and MDX for content. Ships with auth, payments, admin dashboard, blog, docs, i18n, theming, SEO, and email templates — a production-ready foundation for building SaaS products with the React ecosystem.",
		image: "/projects/next.png",
		url: "https://soarstarter.com/next",
		tags: ["Next.js", "React", "Better Auth", "Drizzle ORM", "Shadcn UI", "Tailwind CSS"],
		date: "2025",
	},
	{
		title: "SoarStarter TanStack",
		description:
			"A full-stack SaaS starter built with TanStack Start, TanStack Router, Better Auth, Drizzle ORM, Creem payments, and Shadcn UI. Leverages the latest React ecosystem with type-safe routing and server functions. Comes with auth, payments, dashboard, blog, docs, i18n, theming, SEO, and email templates out of the box.",
		image: "/projects/tanstack.png",
		url: "https://soarstarter.com/tanstack",
		tags: ["TanStack Start", "TanStack Router", "React", "Better Auth", "Drizzle ORM", "Shadcn UI"],
		date: "2025",
	},
];

export type ProjectRecord = (typeof projects)[number];
