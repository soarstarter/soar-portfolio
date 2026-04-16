import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

interface CreatePageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  publishedTime,
  tags,
}: CreatePageMetadataOptions): Metadata {
  const pageTitle = title ?? siteConfig.title;
  const url = absoluteUrl(path);
  const pageDescription = description ?? siteConfig.description;

  return {
    title,
    description: pageDescription,
    keywords: tags ?? [...siteConfig.keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      url,
      title: pageTitle,
      description: pageDescription,
      siteName: siteConfig.title,
      locale: siteConfig.locale,
      ...(publishedTime ? { publishedTime } : {}),
      ...(tags ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
  };
}

export function toJsonLdScript(
  data: Record<string, unknown> | Record<string, unknown>[],
) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
