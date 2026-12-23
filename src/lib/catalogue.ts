/* ------------------------------------------------------------
   The catalogue of other developers' apps: every project of
   islands.ts with its live stars, its icon and its screens, for
   the carousels of the home page and the lightbox.
   ------------------------------------------------------------ */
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
  'varunsalian/debrify': 'video',
  'sen-to/mochi_player': 'video',
  'freeKC/Immuch360': 'video',
  'tcaplette/Nightingale-TV': 'video',
  'snapetech-org/pleazyng': 'video',
  'akajimmy/bedereader': 'reading',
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

/** name and line of the projects without screenshots, from their READMEs and code */
const PLAIN: Record<string, [name: string, en: string, it: string]> = {
  'daniel-hiller/jellymusic': ['JellyMusic', 'Music client for Jellyfin, on desktop, mobile and the web.', 'Client musicale per Jellyfin, su desktop, telefono e web.'],
  'jumpingfox-dev/chameleon': ['Chameleon', 'Jellyfin client whose home page you put together yourself.', 'Client Jellyfin con una home da comporre a piacere.'],
  'pizi-0/pudding': ['Pudding', 'Jellyfin client.', 'Client per Jellyfin.'],
  'amitrke/relay-player': ['Subnext Player', 'Player for a Plex server, a NAS or local files, on phones and TVs.', 'Player per un server Plex, un NAS o file locali, su telefono e TV.'],
  'yhsj0919/MixMusic': ['MixMusic', 'Music player whose sources are plugins.', 'Player musicale con le sorgenti a plugin.'],
  'lrm-com/Still_New': ['Still', 'Local music player for Windows, Linux and macOS.', 'Player di musica locale per Windows, Linux e macOS.'],
  'd0rj/mumpa': ['Mumpa', 'Local albums and torrent streaming in one library.', 'Album locali e streaming da torrent in una sola libreria.'],
  'prit-007/Spindle': ['Spindle', 'Local-first player: no accounts, no cloud, no tracking.', 'Player tutto in locale: niente account, cloud o tracciamento.'],
  'uigleki/nazuna': ['nazuna', 'Player with search by pinyin and romaji, lyrics and ReplayGain.', 'Player con ricerca in pinyin e romaji, testi e ReplayGain.'],
  'MatheusWDB/music-wave-player': ['Music Wave', 'Player with ratings, queue, sleep timer and a listening recap.', 'Player con voti, coda, timer e riepilogo degli ascolti.'],
  'TechPsychotic/harp': ['Harp', 'Learns your taste on your own device, with no account.', 'Impara i tuoi gusti sul dispositivo, senza account.'],
  'liuchuancong/media_core': ['media_core', 'Reusable playback core for Flutter players.', 'Nucleo di riproduzione riusabile per player Flutter.'],
  'luciferr1212/aestheticy': ['Aestheticy', 'Minimal desktop player for Windows, with synced lyrics.', 'Player minimale per Windows, con testi sincronizzati.'],
  'Alizesa/Motif-Music': ['Motif', 'Music player for Windows and Android.', 'Player musicale per Windows e Android.'],
  'neckbeard-io/flax': ['flax', 'Hi-fi player for Navidrome and Subsonic, with AutoEQ.', 'Player hi-fi per Navidrome e Subsonic, con AutoEQ.'],
  'augztn/PocketLink': ['PocketLink', "Your phone's files and media on your other devices.", 'I file e i media del telefono sugli altri tuoi dispositivi.'],
  'LnyOtoya/laetibeat': ['laetibeat', 'Music player for local and online libraries.', 'Player musicale per librerie locali e online.'],
  'midi-HL/myune_music_android_tv': ['StarNote', 'MyuneMusic for Android TV, by remote, keyboard or gamepad.', 'MyuneMusic per Android TV, con telecomando, tastiera o gamepad.'],
  'EricDerre/SoundMix': ['SoundMix', 'Offline-first player with a studio for musicians.', 'Player offline con uno studio per musicisti.'],
  'FTSFrosTy/Starloom': ['Starloom', 'Player in stop-motion clay, for iPhone and Windows.', 'Player in plastilina stop-motion, per iPhone e Windows.'],
  'Ls-Arc/playvan': ['Playvan', 'Local music library.', 'Libreria di musica locale.'],
  'Jonlekern/lafleurmusic-desktop': ['LAFLEURMUSIC desktop', 'iPod-style player and library manager for macOS.', 'Player e gestore della libreria in stile iPod per macOS.'],
  '1clxrnce/Reverb': ['Reverb', 'Android player to search, stream and save favourites.', 'Player Android per cercare, ascoltare e salvare i preferiti.'],
  'opaiopaio/Venera-Nas': ['Venera NAS', 'Comic reader that streams from a NAS.', 'Lettore di fumetti direttamente dal NAS.'],
  'huangshi10492/flutter_danmaku_player': ['fldanplay', 'Video player with danmaku comments and network libraries.', 'Player video con commenti danmaku e librerie di rete.'],
  'Nihmar/cbzmanager': ['cbzmanager', 'Desktop tool to check and convert CBZ comics.', 'Strumento desktop per controllare e convertire fumetti CBZ.'],
  'PhoPersonalOrg/flutter_application_final_emotiv_logger': ['Emotiv Logger', 'Records EEG and motion from an Emotiv headset.', 'Registra EEG e movimento da un caschetto Emotiv.'],
  'miludeshiji/Reelva': ['Reelva', 'Film and series library with posters, for Windows and Android.', 'Libreria di film e serie con locandine, per Windows e Android.'],
  'victoralvelais/navidrome-hyperstream': ['Hyperstream', 'Navidrome player for iPhone, iPad and Windows.', 'Player Navidrome per iPhone, iPad e Windows.'],
  'Kimcop-kc/PerchPlay': ['PerchPlay', 'Video player with HDR, casting and NAS storage.', 'Player video con HDR, trasmissione e archivi NAS.'],
  'mangNSXying/SelfMusic': ['SelfMusic', 'Self-hosted music service, from folders, SMB or WebDAV.', 'Servizio musicale self-hosted, da cartelle, SMB o WebDAV.'],
  'TrapEmAll/neonamp': ['NeonAmp', 'Winamp-inspired player with a synthwave visualizer.', 'Player ispirato a Winamp, con visualizer synthwave.'],
  'katyurua/PlayerXReader': ['PlayerXReader', 'Android player for video, audio and comics on a NAS.', 'Player Android per video, audio e fumetti sul NAS.'],
  'TheBestMKS/RedFileExplorer': ['Red File Explorer', 'File manager with a built-in media editor.', 'File manager con un editor multimediale integrato.'],
  'corlin/HiMusic': ['HiMusic', "Lossless music from the drive on your router.", 'Musica lossless dal disco collegato al router.'],
  'trancore/music-base': ['Music Base', 'Player for local and SMB music, with CD ripping on Windows.', 'Player per musica locale e SMB, con import da CD su Windows.'],
  'mmMrz/MiCamReplaySMB_PC': ['MiCam Replay', 'Plays Xiaomi camera recordings straight from a NAS.', 'Riproduce le registrazioni delle telecamere Xiaomi dal NAS.'],
  'IacPc/SambaGo': ['SambaGo', 'SMB client for Android and iOS.', 'Client SMB per Android e iOS.'],
  'viethvq/music_app': ['ViệtHVQ Music', 'Streams music from Google Drive and a NAS.', 'Musica in streaming da Google Drive e dal NAS.'],
  'SMART4SMART-LLC/keepass-mobile': ['KeePass Mobile', 'KeePass on Android, synced over SFTP or a Windows share.', 'KeePass su Android, sincronizzato via SFTP o condivisione Windows.'],
  'Furry-wucheng/resource-viewer-flutter': ['Resource Viewer', 'Desktop collection of comics, picture sets and PDFs.', 'Raccolta desktop di fumetti, immagini e PDF.'],
  'vhoda/nazrin': ['Nazrin', 'Plays audio over SMB, FTP and SFTP.', 'Riproduce audio via SMB, FTP e SFTP.'],
  'jam7/image-viewer': ['image-viewer', 'Streams pictures from Pixiv, SMB and the cloud.', 'Immagini in streaming da Pixiv, SMB e cloud.'],
  'MUSH2077/wowgallery-app': ['WowGallery', 'Phone, WebDAV and SMB photos in one gallery.', "Foto del telefono, WebDAV e SMB in un'unica galleria."],
  'NoraMusic/NoraMusic': ['NoraMusic', 'Music app with a self-hosted cloud and shared listening.', 'App musicale con cloud self-hosted e ascolto condiviso.'],
  'rogerstech/orpheus': ['Orpheus', 'Always-dark video and music player that reads your NAS.', 'Player video e musicale sempre scuro che legge dal NAS.'],
  'TranDangKhoaAutomation/Nas-For-Xiaomi-AC1200-Openwrt': ['MyNas', 'Turns a Xiaomi router with OpenWrt into a NAS.', 'Trasforma un router Xiaomi con OpenWrt in un NAS.'],
};

/** apps that depend on more of my packages than the one they are listed under, from their pubspec */
const ALSO_ON: Record<string, string[]> = {
  'vhoda/nazrin': ['mpv_audio_kit'],
};

export interface CatalogueApp {
  repo: string;
  owner: string;
  name: string;
  icon?: ImageMetadata;
  theme: Theme;
  /** my packages it depends on, the one it is listed under first */
  pkgs: { pkg: string; logo?: ImageMetadata }[];
  stars: number;
  note: string;
  framed: boolean;
  shots: { src: ImageMetadata; alt: string }[];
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
  ].map((p) => ({ ...p, logo: projects.find((x) => x.data.package === p.pkg)?.data.logo }));
  const apps: CatalogueApp[] = await Promise.all(
    perPackage.flatMap((p) =>
      p.usedBy.map(async (u) => {
        const plain = PLAIN[u.repo];
        if (!plain && !u.shots?.length) throw new Error(`no name and line for ${u.repo} in lib/catalogue.ts`);
        const shots = (u.shots ?? []).map((s) => ({ src: s.src, alt: s.alt[lang] }));
        return {
          repo: u.repo,
          owner: u.repo.split('/')[0],
          name: u.name ?? plain[0],
          icon: appIcon(u.repo),
          theme: THEME_OF[u.repo] ?? 'music',
          pkgs: [p.pkg, ...(ALSO_ON[u.repo] ?? [])].map((pkg) => ({ pkg, logo: perPackage.find((x) => x.pkg === pkg)?.logo })),
          stars: (await getExternalRepo(u.repo))?.stargazers_count ?? u.stars,
          note: u.note?.[lang] ?? plain[lang === 'it' ? 2 : 1],
          framed: !!u.framed,
          shots,
          lbSet: `app:${u.repo}`,
        };
      }),
    ),
  );
  apps.sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
  return { apps, perPackage: perPackage.map((p) => ({ pkg: p.pkg, logo: p.logo, count: apps.filter((a) => a.pkgs.some((x) => x.pkg === p.pkg)).length })) };
}

/** the lightbox sets of some apps */
export async function lightboxSets(apps: CatalogueApp[], lang: Lang) {
  const sets: Record<string, LightboxShot[]> = {};
  for (const a of apps) {
    if (!a.shots.length) continue;
    const srcs = await Promise.all(a.shots.map((s) => big(s.src)));
    sets[a.lbSet] = a.shots.map((s, i) => ({
      src: srcs[i],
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
