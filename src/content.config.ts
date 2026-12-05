import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		location: z.string().optional(),
		tags: z.array(z.string()).default([]),
		summary: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

const characters = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/characters' }),
	schema: z.object({
		name: z.string(),
		role: z.string(),
		tagline: z.string().optional(),
		cover: z.string().optional(),
		stats: z
			.array(z.object({ label: z.string(), value: z.number().min(0).max(10) }))
			.default([]),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { news, characters };
