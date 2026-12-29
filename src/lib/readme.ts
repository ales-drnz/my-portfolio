/* ------------------------------------------------------------
   A project's README, as its case study. Fetched from GitHub at
   build time (like pub.dev shows a package's README), so the
   page says what the repo says, with its pictures where the
   README puts them. Plain functions, no Astro imports: the
   content loader uses them, and so can a script.
   ------------------------------------------------------------ */
import { createHash } from 'node:crypto';

export const OWNER = 'ales-drnz';
const RAW = (repo: string) => `https://raw.githubusercontent.com/${OWNER}/${repo}/HEAD/`;
const BLOB = (repo: string) => `https://github.com/${OWNER}/${repo}/blob/HEAD/`;

/** first 12 hex digits of the README's sha256: a translation names the version it was made from */
export const readmeHash = (text: string) => createHash('sha256').update(text).digest('hex').slice(0, 12);

export async function fetchReadme(repo: string): Promise<string | null> {
  try {
    const res = await fetch(`${RAW(repo)}README.md`);
    if (!res.ok) {
      console.warn(`[readme] ${res.status} ${repo}`);
      return null;
    }
    return await res.text();
  } catch (err) {
    console.warn(`[readme] failed ${repo}:`, err);
    return null;
  }
}

export interface PreparedReadme {
  /** the README's "#### one line" under its title */
  subtitle: string | null;
  /** the body, ready for the site's markdown */
  markdown: string;
}

/** applies fn to the text between fenced code blocks only */
const outsideCode = (md: string, fn: (part: string) => string) =>
  md
    .split(/(^```[\s\S]*?^```[ \t]*$)/m)
    .map((part, i) => (i % 2 ? part : fn(part)))
    .join('');

const isRelative = (u: string) => !/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(u) && u !== '';

/**
 * The README minus what the page already shows (its title, the line under it, the shield badges),
 * with links into the repo made absolute and GIF and WebP demos swapped for the site's own AVIF copies.
 * @param clips basename (no extension) → public path of an animated AVIF, e.g. playback → /media/mpv-studio/playback.avif;
 *   with a <name>-dark beside it, that one is shown while the site is dark
 */
export function prepareReadme(text: string, repo: string, clips: Record<string, string> = {}): PreparedReadme {
  let md = text.replace(/\r\n/g, '\n');
  let subtitle: string | null = null;

  // the title, and the one line under it
  md = md.replace(/^# .+\n+(?:#### (.+)\n)?/m, (_m, sub?: string) => {
    subtitle = sub?.trim() ?? null;
    return '';
  });
  // shield badges, one per line
  md = md.replace(/^\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)[ \t]*\n/gm, '');
  // the same badges as pictures of the repo (imgs/figures/badge_*.svg), in a paragraph of their own
  md = md.replace(/^<p>\n(?:<a [^>]*>(?:<picture>)?<img [^>]*\/badge_\w+\.svg"[^>]*>(?:<\/picture>)?<\/a>\n)+<\/p>\n+/gm, '');

  // links and pictures that point inside the repo (code blocks are left as they are)
  const abs = (u: string, raw: boolean) => (isRelative(u) ? (raw ? RAW(repo) : BLOB(repo)) + u.replace(/^\.\//, '') : u);
  md = outsideCode(md, (part) =>
    part
      .replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, bang: string, label: string, url: string) => `${bang}[${label}](${abs(url, !!bang)})`)
      .replace(/\b(src|href)="([^"]*)"/g, (_m, attr: string, url: string) => `${attr}="${abs(url, attr === 'src')}"`),
  );

  // a screenshot with a dark version: both, and the site's theme picks, which may not be the system's
  md = outsideCode(md, (part) =>
    part.replace(
      /<picture><source media="\(prefers-color-scheme: dark\)" srcset="([^"]+)"><img ([^>]*)><\/picture>/g,
      (_m, dark: string, img: string) =>
        `<picture class="dark:hidden"><img ${img}></picture><picture class="hidden dark:block"><img ${img.replace(/\bsrc="[^"]*"/, `src="${abs(dark, true)}"`)}></picture>`,
    ),
  );

  // GIF and WebP demos: the site's animated AVIF copy (a fraction of the size) where the browser takes it, the README's own elsewhere.
  // Pictures, not video: no browser shows a play button or a bar on them
  const clip = (url: string, alt: string) => {
    const name = url.split('/').pop()!.replace(/\.(?:gif|webp)$/i, '');
    const picture = (avif: string, theme = '') =>
      `<picture${theme}><source srcset="${avif}" type="image/avif"><img src="${url}" width="100%" alt="${alt.replace(/"/g, '&quot;')}"></picture>`;
    const [light, dark] = [clips[name], clips[`${name}-dark`]];
    if (!light) return null;
    return dark ? picture(light, ' class="dark:hidden"') + picture(dark, ' class="hidden dark:block"') : picture(light);
  };
  // a picture that holds only the demo gives way whole, so that none ends up inside another
  md = md.replace(/<picture>(<img\b[^>]*\bsrc="[^"]+\.(?:gif|webp)"[^>]*>)<\/picture>|<img\b[^>]*\bsrc="[^"]+\.(?:gif|webp)"[^>]*>/gi, (m) =>
    clip(m.match(/\bsrc="([^"]+)"/)![1], m.match(/\balt="([^"]*)"/)?.[1] ?? '') ?? m,
  );
  md = md.replace(/!\[([^\]]*)\]\(([^)\s]+\.(?:gif|webp))\)/gi, (m, alt: string, url: string) => clip(url, alt) ?? m);

  md = md.replace(/\n{3,}/g, '\n\n').trim() + '\n';
  return { subtitle, markdown: md };
}

/** pictures load as they come into view and decode off the main thread */
export const lazyImages = (html: string) => html.replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
