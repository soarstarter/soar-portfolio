import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";
import { blog as generatedBlog } from "../../.source/server";
import ContentManagementWithMdx from "../../content/blog/content-management-with-mdx.mdx";
import JavascriptAsyncAwait from "../../content/blog/javascript-async-await.mdx";
import PerformanceOptimization from "../../content/blog/performance-optimization.mdx";
import RestApiDesign from "../../content/blog/rest-api-design.mdx";
import TypescriptBasics from "../../content/blog/typescript-basics.mdx";
import WebSecurityBestPractices from "../../content/blog/web-security-best-practices.mdx";

type BlogMdxComponent = ComponentType<{ components?: MDXComponents }>;

const blogContentBySlug: Record<string, BlogMdxComponent> = {
	"content-management-with-mdx": ContentManagementWithMdx,
	"javascript-async-await": JavascriptAsyncAwait,
	"performance-optimization": PerformanceOptimization,
	"rest-api-design": RestApiDesign,
	"typescript-basics": TypescriptBasics,
	"web-security-best-practices": WebSecurityBestPractices,
};

function toSlug(path: string) {
	return path.replace(/\.mdx?$/, "");
}

export type BlogPostRecord = ((typeof generatedBlog)[number] & {
	slug: string;
}) & {
	default?: BlogMdxComponent;
};

export const blogPosts: BlogPostRecord[] = [...generatedBlog]
	.map((post) => ({
		...post,
		slug: toSlug(post.info.path),
	}))
	.sort((a, b) => b.date.getTime() - a.date.getTime());

export function getBlogPost(slug: string) {
	return blogPosts.find((post) => post.slug === slug);
}

export function getAdjacentBlogPosts(slug: string) {
	const index = blogPosts.findIndex((post) => post.slug === slug);

	return {
		previous: index > 0 ? blogPosts[index - 1] : undefined,
		next:
			index >= 0 && index < blogPosts.length - 1
				? blogPosts[index + 1]
				: undefined,
	};
}

export function getBlogPostComponent(slug: string) {
	return blogContentBySlug[slug];
}

export function formatBlogDate(date: Date) {
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(date);
}
