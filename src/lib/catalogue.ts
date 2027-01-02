/* ------------------------------------------------------------
   The catalogue of other developers' apps: every project of
   islands.ts with its live stars, its icon and its screens, for
   the carousels of the home page and the lightbox.
   ------------------------------------------------------------ */
import type { ProjectColor } from './tint';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { ISLANDS, OTHER_USED_BY, appIcon } from './islands';
import { getExternalRepo } from './data';
import { getProjects } from './projects';
import type { LightboxShot } from './showcase';
import { t, type Lang } from './i18n';

export const THEMES = ['music', 'video', 'reading', 'files', 'other'] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_ICON: Record<Theme, string> = { music: 'music_note', video: 'movie', reading: 'menu_book', files: 'folder', other: 'widgets' };

/** theme of the projects with screenshots; the ones not named here are music */
const THEME_OF: Record<string, Theme> = {
  'jumpingfox-dev/chameleon': 'video',
  'varunsalian/debrify': 'video',
  'sen-to/mochi_player': 'video',
  'freeKC/Immuch360': 'video',
  'tcaplette/Nightingale-TV': 'video',
  'snapetech-org/pleazyng': 'video',
  'akajimmy/bedereader': 'reading',
  'CrispStrobe/crisperplayer': 'reading',
  'GabryXnLab/kagami': 'reading',
  'Infernal-Insights/ManaReader': 'reading',
  'lonnnnnng/fluxdown': 'files',
  'mmMrz/SambaClient_Android': 'files',
  'ASHISDEY1998/aerofiles': 'files',
  'koundinyalanka1/filemate': 'files',
  'foliageSea/Azusa': 'files',
  'MoathCodes/tawaq-app': 'other',
  'catpuppyapp/HahaNote-Release': 'other',
  'joywareapps/foc-companion': 'other',
};

/** name and line of the projects without screenshots that have an icon, from their READMEs and code; the ones
    with neither are counted here and shown only on the GitHub list */
const PLAIN: Record<string, [name: string, en: string, it: string]> = {
  'daniel-hiller/jellymusic': ['JellyMusic', 'Music client for Jellyfin, on desktop, mobile and the web.', 'Client musicale per Jellyfin, su desktop, telefono e web.'],
  'amitrke/relay-player': ['Subnext Player', 'Player for a Plex server, a NAS or local files, on phones and TVs.', 'Player per un server Plex, un NAS o file locali, su telefono e TV.'],
  'yhsj0919/MixMusic': ['MixMusic', 'Music player whose sources are plugins.', 'Player musicale con le sorgenti a plugin.'],
  'lrm-com/Still_New': ['Still', 'Local music player for Windows, Linux and macOS.', 'Player di musica locale per Windows, Linux e macOS.'],
  'uigleki/nazuna': ['nazuna', 'Player with search by pinyin and romaji, lyrics and ReplayGain.', 'Player con ricerca in pinyin e romaji, testi e ReplayGain.'],
  'MatheusWDB/music-wave-player': ['Music Wave', 'Player with ratings, queue, sleep timer and a listening recap.', 'Player con voti, coda, timer e riepilogo degli ascolti.'],
  'TechPsychotic/harp': ['Harp', 'Learns your taste on your own device, with no account.', 'Impara i tuoi gusti sul dispositivo, senza account.'],
  'neckbeard-io/flax': ['flax', 'Hi-fi player for Navidrome and Subsonic, with AutoEQ.', 'Player hi-fi per Navidrome e Subsonic, con AutoEQ.'],
  'LnyOtoya/laetibeat': ['laetibeat', 'Music player for local and online libraries.', 'Player musicale per librerie locali e online.'],
  'midi-HL/myune_music_android_tv': ['StarNote', 'MyuneMusic for Android TV, by remote, keyboard or gamepad.', 'MyuneMusic per Android TV, con telecomando, tastiera o gamepad.'],
  'FTSFrosTy/Starloom': ['Starloom', 'Player in stop-motion clay, for iPhone and Windows.', 'Player in plastilina stop-motion, per iPhone e Windows.'],
  'Jonlekern/lafleurmusic-desktop': ['LAFLEURMUSIC desktop', 'iPod-style player and library manager for macOS.', 'Player e gestore della libreria in stile iPod per macOS.'],
  'opaiopaio/Venera-Nas': ['Venera NAS', 'Comic reader that streams from a NAS.', 'Lettore di fumetti direttamente dal NAS.'],
  'huangshi10492/flutter_danmaku_player': ['fldanplay', 'Video player with danmaku comments and network libraries.', 'Player video con commenti danmaku e librerie di rete.'],
  'Nihmar/cbzmanager': ['cbzmanager', 'Desktop tool to check and convert CBZ comics.', 'Strumento desktop per controllare e convertire fumetti CBZ.'],
  'PhoPersonalOrg/flutter_application_final_emotiv_logger': ['Emotiv Logger', 'Records EEG and motion from an Emotiv headset.', 'Registra EEG e movimento da un caschetto Emotiv.'],
  'miludeshiji/Reelva': ['Reelva', 'Film and series library with posters, for Windows and Android.', 'Libreria di film e serie con locandine, per Windows e Android.'],
  'victoralvelais/navidrome-hyperstream': ['Hyperstream', 'Navidrome player for iPhone, iPad and Windows.', 'Player Navidrome per iPhone, iPad e Windows.'],
  'Kimcop-kc/PerchPlay': ['PerchPlay', 'Video player with HDR, casting and NAS storage.', 'Player video con HDR, trasmissione e archivi NAS.'],
  'mangNSXying/SelfMusic': ['SelfMusic', 'Self-hosted music service, from folders, SMB or WebDAV.', 'Servizio musicale self-hosted, da cartelle, SMB o WebDAV.'],
  'TheBestMKS/RedFileExplorer': ['Red File Explorer', 'File manager with a built-in media editor.', 'File manager con un editor multimediale integrato.'],
  'mmMrz/MiCamReplaySMB_PC': ['MiCam Replay', 'Plays Xiaomi camera recordings straight from a NAS.', 'Riproduce le registrazioni delle telecamere Xiaomi dal NAS.'],
  'IacPc/SambaGo': ['SambaGo', 'SMB client for Android and iOS.', 'Client SMB per Android e iOS.'],
  'viethvq/music_app': ['ViệtHVQ Music', 'Streams music from Google Drive and a NAS.', 'Musica in streaming da Google Drive e dal NAS.'],
  'SMART4SMART-LLC/keepass-mobile': ['KeePass Mobile', 'KeePass on Android, synced over SFTP or a Windows share.', 'KeePass su Android, sincronizzato via SFTP o condivisione Windows.'],
  'vhoda/nazrin': ['Nazrin', 'Plays audio over SMB, FTP and SFTP.', 'Riproduce audio via SMB, FTP e SFTP.'],
  'MUSH2077/wowgallery-app': ['WowGallery', 'Phone, WebDAV and SMB photos in one gallery.', "Foto del telefono, WebDAV e SMB in un'unica galleria."],
  'NoraMusic/NoraMusic': ['NoraMusic', 'Music app with a self-hosted cloud and shared listening.', 'App musicale con cloud self-hosted e ascolto condiviso.'],
  'TranDangKhoaAutomation/Nas-For-Xiaomi-AC1200-Openwrt': ['MyNas', 'Turns a Xiaomi router with OpenWrt into a NAS.', 'Trasforma un router Xiaomi con OpenWrt in un NAS.'],
  'Valvoa/unboundchat-app': ['UnboundChat', 'Chat app for cloud and local AI models, with backups to a NAS.', 'App di chat per modelli AI nel cloud e in locale, con backup su un NAS.'],
};

/** apps that depend on more of my packages than the one they are listed under, from their pubspec */
const ALSO_ON: Record<string, string[]> = {
  'vhoda/nazrin': ['mpv_audio_kit'],
};

/** black see-through icons, which would vanish on the dark theme without a white tile behind them */
const BLACK_ICON = new Set(['midi-HL/myune_music_android_tv', 'PhoPersonalOrg/flutter_application_final_emotiv_logger']);

export interface CatalogueApp {
  repo: string;
  owner: string;
  name: string;
  icon?: ImageMetadata;
  blackIcon: boolean;
  theme: Theme;
  /** my packages it depends on, the one it is listed under first */
  pkgs: { pkg: string; logo?: ImageMetadata; color?: ProjectColor }[];
  stars: number;
  note: string;
  framed: boolean;
  shots: { src: ImageMetadata; clip?: string; alt: string }[];
  lbSet: string;
}

/** a screenshot as the lightbox shows it */
export const big = (src: ImageMetadata) =>
  getImage({ src, width: Math.min(src.width, src.height > src.width ? 1000 : 2000), format: 'webp' }).then((i) => i.src);

/** every app, most starred first, and the number of apps on each package */
export async function getCatalogue(lang: Lang) {
  const projects = await getProjects(lang);
  const perPackage = [
    ...Object.entries(ISLANDS).map(([id, i]) => ({ pkg: projects.find((p) => p.id === id)?.data.package ?? id, usedBy: i.usedBy })),
    ...OTHER_USED_BY,
  ].map((p) => {
    const own = projects.find((x) => x.data.package === p.pkg)?.data;
    return { ...p, logo: own?.logo, color: own?.color };
  });
  const apps: CatalogueApp[] = await Promise.all(
    perPackage.flatMap((p) =>
      p.usedBy.map(async (u) => {
        const plain = PLAIN[u.repo];
        const icon = appIcon(u.repo);
        if (icon && !plain && !u.shots?.length) throw new Error(`no name and line for ${u.repo} in lib/catalogue.ts`);
        const shots = (u.shots ?? []).map((s) => ({ src: s.src, clip: s.clip, alt: s.alt[lang] }));
        return {
          repo: u.repo,
          owner: u.repo.split('/')[0],
          name: u.name ?? plain?.[0] ?? u.repo.split('/')[1],
          icon,
          blackIcon: BLACK_ICON.has(u.repo),
          theme: THEME_OF[u.repo] ?? 'music',
          pkgs: [p.pkg, ...(ALSO_ON[u.repo] ?? [])].map((pkg) => {
            const own = perPackage.find((x) => x.pkg === pkg);
            return { pkg, logo: own?.logo, color: own?.color };
          }),
          stars: (await getExternalRepo(u.repo))?.stargazers_count ?? u.stars,
          note: u.note?.[lang] ?? plain?.[lang === 'it' ? 2 : 1] ?? '',
          framed: !!u.framed,
          shots,
          lbSet: `app:${u.repo}`,
        };
      }),
    ),
  );
  apps.sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  return { apps, perPackage: perPackage.map((p) => ({ pkg: p.pkg, logo: p.logo, color: p.color, count: apps.filter((a) => a.pkgs.some((x) => x.pkg === p.pkg)).length })) };
}

/** the lightbox sets of some apps */
export async function lightboxSets(apps: CatalogueApp[], lang: Lang) {
  const sets: Record<string, LightboxShot[]> = {};
  for (const a of apps) {
    if (!a.shots.length) continue;
    const srcs = await Promise.all(a.shots.map((s) => big(s.src)));
    sets[a.lbSet] = a.shots.map((s, i) => ({
      src: srcs[i],
      clip: s.clip,
      portrait: s.src.height > s.src.width,
      framed: a.framed,
      alt: s.alt,
      view: s.alt.slice(s.alt.indexOf(': ') + 2),
      name: a.name,
      href: `https://github.com/${a.repo}`,
      link: a.repo,
      stars: a.stars.toLocaleString(t(lang).locale),
      note: a.note,
      i: i + 1,
      n: a.shots.length,
    }));
  }
  return sets;
}
