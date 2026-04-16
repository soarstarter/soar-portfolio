import { defineCollections, defineConfig } from "fumadocs-mdx/config";
import { z } from "zod";

export const blog = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z
      .string()
      .date()
      .or(z.date())
      .transform((v) => new Date(v)),
    author: z
      .object({
        name: z.string(),
        avatar: z.string().optional(),
      })
      .optional(),
    tags: z.array(z.string()).optional().default([]),
    image: z.string().optional(),
    minRead: z.number().optional(),
  }),
});

export default defineConfig();
