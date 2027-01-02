import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fetchReadme, prepareReadme, readmeHash, lazyImages } from './lib/readme';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      summary: z.string(),
      kind: z.enum(['library', 'app', 'tool', 'system']),
      order: z.number(),
      /** other repos this page already covers, hidden from the repo grid */
      alsoCovers: z.array(z.string()).default([]),
      /** GitHub repo name under ales-drnz, for live stars / last push */
      repo: z.string().optional(),
      /** pub.dev package name, for live likes / downloads / points */
      package: z.string().optional(),
      platforms: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      highlights: z.array(z.string()).default([]),
      /** its own colour, for its band, its page and its tags (lib/tint.ts) */
      color: z
        .object({
          /** the circle of its icon: buttons, bars, shapes */
          fill: z.string(),
          onFill: z.string().default('#ffffff'),
          /** the same hue where it is text or a small icon, readable on the light grounds and on the dark */
          light: z.string(),
          dark: z.string(),
          /** a line around what it fills, for a white or a black that one of the grounds would swallow */
          ring: z.boolean().default(false),
        })
        .optional(),
      logo: image().optional(),
      /** a pixel-art logo that fills its square: drawn with square corners and sharp pixels, never rounded */
      logoPixel: z.boolean().default(false),
      /** shown in full on the home card and the project page; omit for a text-only card */
      cover: image().optional(),
      /** the same cover in a dark theme, shown instead when the site is dark */
      coverDark: image().optional(),
      coverAlt: z.string().optional(),
      /** looping clip under /public, an animated AVIF: plays like a GIF, never as a player */
      coverClip: z.string().optional(),
      /** the clip's first frame, the still for browsers without animated AVIF (cover stays the page's image) */
      coverPoster: image().optional(),
      /** the clip and its first frame in a dark theme */
      coverClipDark: z.string().optional(),
      coverPosterDark: image().optional(),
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

/** each case study's README, fetched from GitHub at build time and rendered with the site's markdown.
 *  A README GitHub doesn't serve leaves no entry: the page then shows its tagline and the repo link. */
const readmes = defineCollection({
  loader: {
    name: 'readmes',
    async load({ store, renderMarkdown, logger }) {
      store.clear();
      // the animated demos the site has as AVIFs, by name: each project's are in the folder with its name
      const clipsOf = (id: string) =>
        Object.fromEntries(
          (existsSync(`public/media/${id}`) ? readdirSync(`public/media/${id}`) : [])
            .filter((f) => f.endsWith('.avif'))
            .map((f) => [f.replace(/\.avif$/, ''), `/media/${id}/${f}`]),
        );
      const dir = 'src/content/projects';
      const repos = readdirSync(dir)
        .filter((f) => f.endsWith('.mdx'))
        .flatMap((f) => {
          const repo = readFileSync(`${dir}/${f}`, 'utf8').match(/^repo:\s*(\S+)/m)?.[1];
          return repo ? [{ id: f.replace(/\.mdx$/, ''), repo }] : [];
        });
      await Promise.all(
        repos.map(async ({ id, repo }) => {
          const text = await fetchReadme(repo);
          if (!text) return logger.warn(`README of ${repo} not available, ${id} shows its tagline only`);
          const { subtitle, markdown } = prepareReadme(text, repo, clipsOf(id));
          const rendered = await renderMarkdown(markdown);
          store.set({
            id,
            data: { repo, subtitle, hash: readmeHash(text) },
            body: markdown,
            rendered: { ...rendered, html: lazyImages(rendered.html) },
          });
        }),
      );
    },
  },
  schema: z.object({ repo: z.string(), subtitle: z.string().nullable(), hash: z.string() }),
});

/** Italian translations of the READMEs, used only while `source` matches the README on GitHub */
const readmesIt = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/readme-it' }),
  schema: z.object({
    /** readmeHash of the README this translation was made from */
    source: z.string(),
    subtitle: z.string().nullable().default(null),
  }),
});

export const collections = { projects, projectsIt, readmes, readmesIt };
