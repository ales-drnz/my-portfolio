/* Material Symbols Rounded (weight 400), the set flutter.dev uses, read from @material-symbols/svg-400
   at build time and inlined: no icon font and no request at runtime. */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const require = createRequire(join(process.cwd(), 'package.json'));
const cache = new Map<string, string>();

/* Every arrow is the heavy one of Material 3 Expressive: the same rounded set at weight 700, copied from @material-symbols/svg-700 0.49.0 (Apache 2.0). */
const HEAVY: Record<string, string> = {
  arrow_forward:
    '<path d="M645-433H182q-20 0-33.5-13.5T135-480q0-20 13.5-33.5T182-527h463L447-725q-14-14-14.5-33.5T446-793q14-14 34-13.5t34 14.5l278 278q7 7 11 16t4 18q0 9-4 18t-11 16L513-168q-15 15-34 15t-33-15q-14-14-14-33t14-33l199-199Z"/>',
  arrow_back:
    '<path d="m315-433 198 198q14 14.09 14.5 33.55.5 19.45-13.5 33.88-14 14.57-33.82 14.07T446-168L168-446q-6.91-7.17-10.95-16.19-4.05-9.03-4.05-17.92 0-8.89 4.05-17.84Q161.09-506.9 168-514l279-279q15.5-14 34.25-14T514-793q14 15 14 33.93 0 18.94-14 33.07L315-527h463q19.88 0 33.94 13.5Q826-500 826-480t-14.06 33.5Q797.88-433 778-433H315Z"/>',
  arrow_outward:
    '<path d="M644-616 283-254q-15 14-33.5 14T217-255q-15-15-15-33.5t15-33.5l361-361H272q-20.75 0-34.37-13.68Q224-710.35 224-730.18q0-19.82 13.63-33.32Q251.25-777 272-777h420q19.75 0 33.38 13.62Q739-749.75 739-730v420q0 19.75-13.68 33.37-13.67 13.63-34 13.63-20.32 0-33.82-13.63Q644-290.25 644-310v-306Z"/>',
  chevron_left:
    '<path d="m430-481 165 165q14 14 13.5 33T594-250q-14 14-33.5 14T527-250L330-447q-7-7-11-16t-4-18q0-9 4-18t11-16l198-198q14-14 33.5-14t33.5 14q14 14 14 33.5T595-646L430-481Z"/>',
  chevron_right:
    '<path d="M506-481 341-646q-14-14-13.5-33t14.5-33q14-14 33.5-14t33.5 14l197 197q7 7 11 16t4 18q0 9-4 18t-11 16L408-249q-14 14-33 13.5T342-250q-14-14-14-33.5t14-33.5l164-164Z"/>',
  keyboard_arrow_down:
    '<path d="M462-343q-9-4-16-11L249-551q-14-14-13.5-33.5T250-618q14-14 33.5-14t33.5 14l163 164 164-164q14-14 33-13.5t33 14.5q14 14 14 33.5T710-550L514-354q-7 7-16 11t-18 4q-9 0-18-4Z"/>',
};

/** the inner markup of a symbol, drawn on a 0 -960 960 960 box; throws on an unknown name so a typo fails the build */
export function symbolPaths(name: string, fill = false): string {
  if (HEAVY[name]) return HEAVY[name];
  const file = `${name}${fill ? '-fill' : ''}.svg`;
  let inner = cache.get(file);
  if (inner === undefined) {
    let svg: string;
    try {
      svg = readFileSync(require.resolve(`@material-symbols/svg-400/rounded/${file}`), 'utf8');
    } catch {
      throw new Error(`Material Symbol not found: rounded/${file}`);
    }
    inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    cache.set(file, inner);
  }
  return inner;
}

/* The ink box of the symbols drawn beside figures, measured with getBBox() on the rounded, weight-400 set
   (x, y, width, height on the 0 -960 960 960 grid). Glyphs fill 67-88% of their box, each differently, so a
   figure's icon is cropped to its ink to match the digits' height exactly. */
const INK: Record<string, [number, number, number, number]> = {
  apps: [160, -800, 640, 640],
  call_split: [160, -800, 640, 640],
  deployed_code: [120, -883, 720, 806],
  download: [160, -800, 640, 640],
  merge: [226, -828, 508, 696],
  star: [124, -833, 712, 681],
  task_alt: [80, -880, 800, 800],
  thumb_up: [80, -885, 840, 765],
};

/** the viewBox cropped to the symbol's ink; throws for a symbol not measured yet, so the build says so */
export function inkBox(name: string): [number, number, number, number] {
  const box = INK[name];
  if (!box) throw new Error(`No ink box for Material Symbol "${name}": measure it and add it to INK in lib/symbols.ts`);
  return box;
}
