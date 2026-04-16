export const speakingPage = {
	title: "Talks & Workshops",
	description:
		"Explore talks and workshops I've given on full stack development, SaaS architecture, and building modern web applications.",
	ctaLabel: "Invite me to speak",
	ctaHref: "mailto:contact@soarstarter.com?subject=Speaking%20Invitation",
};

export const speakingEvents = [
	{
		category: "Conference",
		title: "Building Production-Ready SaaS Templates with Next.js",
		date: "2025-03-22",
		location: "React Summit, Online",
		url: "#",
	},
	{
		category: "Conference",
		title: "Full Stack Authentication Patterns with Better Auth",
		date: "2024-11-15",
		location: "Next.js Conf, San Francisco, CA",
		url: "#",
	},
	{
		category: "Conference",
		title: "Scaling Drizzle ORM: Lessons from Real SaaS Products",
		date: "2024-06-08",
		location: "LA Tech Week, Los Angeles, CA",
	},
	{
		category: "Live talk",
		title: "From Idea to Launch: Shipping a SaaS Starter in 30 Days",
		date: "2025-01-18",
		location: "Indie Hackers LA Meetup, Los Angeles, CA",
		url: "#",
	},
	{
		category: "Live talk",
		title: "Type-Safe Full Stack Development with TanStack and Drizzle",
		date: "2024-09-10",
		location: "React LA Meetup, Los Angeles, CA",
	},
	{
		category: "Live talk",
		title: "Payments Integration for SaaS: Stripe, Creem, and Beyond",
		date: "2024-04-22",
		location: "SaaS Founders Workshop, Online",
	},
	{
		category: "Podcast",
		title: "Why I'm Building SaaS Templates and Giving Developers a Head Start",
		date: "2025-02-12",
		location: "Indie Bites Podcast (Guest)",
		url: "#",
	},
	{
		category: "Podcast",
		title: "Nuxt vs Next vs TanStack: Choosing the Right Stack for SaaS",
		date: "2024-10-05",
		location: "Syntax.fm (Guest)",
		url: "#",
	},
	{
		category: "Podcast",
		title: "The Solo Developer's Guide to Shipping Web Products",
		date: "2024-07-20",
		location: "Build & Deploy Podcast (Guest)",
		url: "#",
	},
];

export type SpeakingEventRecord = (typeof speakingEvents)[number];
