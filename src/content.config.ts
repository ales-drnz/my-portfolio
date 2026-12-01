import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      summary: z.string(),
      kind: z.enum(['library', 'app', 'tool', 'system']),
      order: z.number(),
      featured: z.boolean().default(false),
      group: z.enum(['dart', 'flutter', 'linux', 'network', 'build', 'other']),
      /** other repos this page already covers, hidden from the repo grid */
      alsoCovers: z.array(z.string()).default([]),
      /** GitHub repo name under ales-drnz, for live stars / last push */
      repo: z.string().optional(),
      /** pub.dev package name, for live likes / downloads / points */
      package: z.string().optional(),
      platforms: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      highlights: z.array(z.string()).default([]),
      logo: image().optional(),
      /** a pixel-art logo that fills its square: drawn with square corners and sharp pixels, never rounded */
      logoPixel: z.boolean().default(false),
      /** shown in full on the home card and the project page; omit for a text-only card */
      cover: image().optional(),
      /** the same cover in a dark theme, shown instead when the site is dark */
      coverDark: image().optional(),
      coverAlt: z.string().optional(),
      /** muted looping clip under /public, shown over the cover */
      coverVideo: z.string().optional(),
      /** the cover video's first frame, so the poster doesn't jump when it starts (cover stays the still) */
      coverPoster: image().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

/** Italian text for a case study, same file name as the English one; everything else is inherited */
const projectsIt = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects-it' }),
  schema: z.object({
    tagline: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).optional(),
    platforms: z.array(z.string()).optional(),
    coverAlt: z.string().optional(),
    /** translated link labels; when absent the English links are used */
    links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
  }),
});

export const collections = { projects, projectsIt };
