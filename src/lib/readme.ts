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
 * with links into the repo made absolute and GIF demos swapped for the site's own MP4 copies.
 * @param clips basename (no extension) → public path of an MP4, e.g. playback → /media/mpv-audio-kit/playback.mp4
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

  // links and pictures that point inside the repo (code blocks are left as they are)
  const abs = (u: string, raw: boolean) => (isRelative(u) ? (raw ? RAW(repo) : BLOB(repo)) + u.replace(/^\.\//, '') : u);
  md = outsideCode(md, (part) =>
    part
      .replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, bang: string, label: string, url: string) => `${bang}[${label}](${abs(url, !!bang)})`)
      .replace(/\b(src|href)="([^"]*)"/g, (_m, attr: string, url: string) => `${attr}="${abs(url, attr === 'src')}"`),
  );

  // GIF demos: the same clip as a muted MP4 when the site has one
  const video = (url: string, alt: string) => {
    const base = url.split('/').pop()!.replace(/\.gif$/i, '');
    const mp4 = clips[base];
    // data-gif: the README's own GIF, shown instead when the browser won't autoplay (iOS in Low Power Mode)
    return mp4
      ? `<video src="${mp4}" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="${url}" aria-label="${alt.replace(/"/g, '&quot;')}"></video>`
      : null;
  };
  md = md.replace(/<img\b[^>]*\bsrc="([^"]+\.gif)"[^>]*>/gi, (m, url: string) => video(url, m.match(/\balt="([^"]*)"/)?.[1] ?? '') ?? m);
  md = md.replace(/!\[([^\]]*)\]\(([^)\s]+\.gif)\)/gi, (m, alt: string, url: string) => video(url, alt) ?? m);

  md = md.replace(/\n{3,}/g, '\n\n').trim() + '\n';
  return { subtitle, markdown: md };
}

/** pictures load as they come into view and decode off the main thread */
export const lazyImages = (html: string) => html.replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
