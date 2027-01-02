/* A project's own colour, in place of the site's green, for the part of a page that is about it: put these attributes
   on its box. `[data-tint]` in global.css turns them into the accent of each theme. */
import type { CollectionEntry } from 'astro:content';

export const tint = ({ color }: CollectionEntry<'projects'>['data']) =>
  color
    ? {
        'data-tint': '',
        style: `--tint:${color.light};--tint-fill:${color.fill ?? color.light};--tint-on-fill:${color.onFill ?? '#ffffff'};--tint-dark:${color.dark}`,
      }
    : {};
