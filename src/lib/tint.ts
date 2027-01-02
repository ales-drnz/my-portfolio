/* A project's own colour, in place of the site's green, for the part of a page that is about it: put these attributes
   on its box. [data-tint] in global.css turns them into the accent of each theme. */
import type { CollectionEntry } from 'astro:content';

export type ProjectColor = CollectionEntry<'projects'>['data']['color'];

export const tint = ({ color: c }: { color?: ProjectColor }, style = '') =>
  c
    ? {
        'data-tint': '',
        style: `--tint-fill:${c.fill};--tint-on-fill:${c.onFill};--tint:${c.light};--tint-dark:${c.dark}${c.ring ? ';--c-fill-ring:var(--c-border-strong)' : ''}${style && `;${style}`}`,
      }
    : { style: style || undefined };
