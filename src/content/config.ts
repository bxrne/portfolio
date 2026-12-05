import { defineCollection, z } from "astro:content";

const blog = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		draft: z.boolean().optional(),
		repoURL: z.string().optional(),
		demoURL: z.string().optional(),
		tags: z.array(z.string()).optional(),
	}),
});

const work = defineCollection({
	type: "content",
	schema: z.object({
		company: z.string(),
		role: z.string(),
		dateStart: z.coerce.date(),
		dateEnd: z.union([z.coerce.date(), z.string()]).optional(),
	}),
});

const reading = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		author: z.string(),
		date: z.coerce.date(),
		url: z.string(),
		tags: z.array(z.string()).optional(),
		draft: z.boolean().optional(),
	}),
});

const talks = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		location: z.string(),
		url: z.string().optional(),
		draft: z.boolean().optional(),
	}),
});

export const collections = { blog, work, reading, talks };
