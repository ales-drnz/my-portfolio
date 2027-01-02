/* ------------------------------------------------------------
   Islands: a featured package on the home page together with
   what belongs to it. My apps built on it, the repo
   that builds its native library (both in the package's band),
   and other people's projects that depend on it (in the
   "built with" section, apart from my own work).

   The "used by" lists come from a search of GitHub on
   2026-12-13, redone on 2026-12-16, 2026-12-20, 2026-12-23, 2026-12-30 and 2027-01-02 (repos, READMEs, forks, dependents pages and
   issues, plus other forges; then the pubspec, vendored copy
   or git dependency of each repo checked by hand). Re-uploads
   and rebrands of Mornye, forks of the listed apps and second
   copies of the same app are left out, and projects that no
   longer depend on a package dropped; the lists match the
   public list linked below. Stars are refreshed at build time;
   the numbers here are only the fallback.
   ------------------------------------------------------------ */
import type { ImageMetadata } from 'astro';
import type { Lang } from './i18n';

/** public GitHub list with every project that uses one of the libraries */
export const USED_BY_LIST = 'https://github.com/stars/ales-drnz/lists/projects-using-my-libraries';

// screenshots live in src/assets/used-by, named <project>-<view>
const files = import.meta.glob<ImageMetadata>('../assets/used-by/*', { eager: true, import: 'default' });
const img = (name: string) => {
  const hit = Object.entries(files).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '') === name);
  if (!hit) throw new Error(`used-by screenshot not found: ${name}`);
  return hit[1];
};

// app icons, from the projects' own repos, named <owner>__<name>.png
const icons = import.meta.glob<ImageMetadata>('../assets/used-by-icons/*.png', { eager: true, import: 'default' });
/** the app's own icon, or undefined */
export const appIcon = (repo: string) => icons[`../assets/used-by-icons/${repo.replace('/', '__')}.png`];

// looping clips (animated AVIF) of the apps' own sites and repos, named like the screenshot that is their still
const clips = import.meta.glob<string>('../assets/used-by-clips/*.avif', { eager: true, query: '?url', import: 'default' });

export interface Shot {
  src: ImageMetadata;
  /** the same screen moving, shown instead unless the visitor prefers less motion */
  clip?: string;
  alt: Record<Lang, string>;
}

export interface UsedBy {
  /** owner/name on GitHub */
  repo: string;
  /** used when the GitHub API is unreachable at build time */
  stars: number;
  /** with screenshots the project gets a card in its theme's carousel; without, a small box in the last
      one if it has an icon, with its name and line in catalogue.ts. The first screens are the ones in front. */
  shots?: Shot[];
  /** the screenshots already include a phone frame, so no bezel is drawn around them */
  framed?: boolean;
  /** display name, for projects with screenshots */
  name?: string;
  note?: Record<Lang, string>;
}

export interface Island {
  /** case-study ids of my apps built on the package, each in a band of its own after it: the reference app first */
  apps?: string[];
  /** own repos that build the package's native library */
  builtOn: string[];
  /** short line under the native build repo's name */
  buildNote: Record<Lang, string>;
  usedBy: UsedBy[];
}

/** shots('looper', 'Looper', ['home', 'Home'], ['player', 'Player']): one Shot per view, the view also names the file */
const shots = (project: string, title: string, ...views: [file: string, en: string, it?: string][]): Shot[] =>
  views.map(([file, en, it]) => ({ src: img(`${project}-${file}`), clip: clips[`../assets/used-by-clips/${project}-${file}.avif`], alt: { en: `${title}: ${en}`, it: `${title}: ${it ?? en}` } }));
const note = (en: string, it: string) => ({ en, it });
const chip = (repo: string, stars: number): UsedBy => ({ repo, stars });

/** packages without an island that other projects depend on too, as on the public list */
export const OTHER_USED_BY: { pkg: string; usedBy: UsedBy[] }[] = [
  {
    pkg: 'dart_jellyfin',
    usedBy: [
      { repo: 'daniel-hiller/jellymusic', stars: 2 },
      {
        repo: 'jumpingfox-dev/chameleon',
        stars: 3,
        name: 'Chameleon',
        shots: shots('chameleon', 'Chameleon', ['theme', 'home on a TV', 'home su una TV'], ['phone', 'home on a phone', 'home su telefono'], ['settings', 'choosing a theme', 'scelta del tema']),
        note: note('Jellyfin client for phones, computers and TVs, whose home page and themes you put together yourself.', 'Client Jellyfin per telefono, computer e TV, con home e temi da comporre a piacere.'),
      },
      { repo: 'pizi-0/pudding', stars: 1 },
    ],
  },
  { pkg: 'dart_plex', usedBy: [{ repo: 'amitrke/relay-player', stars: 1 }] },
];

/** keyed by the package's case-study id */
export const ISLANDS: Record<string, Island> = {
  'mpv-audio-kit': {
    apps: ['mpv-studio', 'flumael'],
    builtOn: ['libmpv-scripts'],
    buildNote: note('libmpv and FFmpeg, audio only, built for every platform.', 'libmpv e FFmpeg, solo audio, compilati per ogni piattaforma.'),
    usedBy: [
      {
        repo: 'xiaobaimc/myune_music',
        stars: 512,
        name: 'MyuneMusic',
        shots: shots('myune', 'MyuneMusic', ['spectrum', 'loudness, levels, stereo phase and spectrum', 'loudness, livelli, fase stereo e spettro'], ['lyrics', 'full-screen lyrics', 'testo a schermo intero'], ['library', 'playlist', 'playlist']),
        note: note('Cross-platform local music player, with live loudness, levels and spectrum.', 'Player musicale locale multipiattaforma, con loudness, livelli e spettro in tempo reale.'),
      },
      {
        repo: 'NaivG/bilimusic',
        stars: 388,
        name: 'BiliMusic',
        shots: shots('bilimusic', 'BiliMusic', ['detail', 'player'], ['home', 'home'], ['desktop', 'home on a computer', 'home su computer'], ['lyrics', 'lyrics on a computer', 'testo su computer']),
        note: note('Music player for Bilibili, with a version for HarmonyOS.', 'Player per la musica di Bilibili, con una versione per HarmonyOS.'),
      },
      {
        repo: 'sthrnilshaaa/looper',
        stars: 336,
        name: 'Looper',
        shots: shots('looper', 'Looper', ['home', 'home'], ['player', 'player'], ['lyrics', 'synced lyrics', 'testo sincronizzato'], ['desktop', 'home on a computer', 'home su computer']),
        note: note('Offline player for Android, Linux and Windows, with word-synced lyrics and an 18-band EQ.', 'Player offline per Android, Linux e Windows, con testi sincronizzati parola per parola ed EQ a 18 bande.'),
      },
      {
        repo: 'afkcodes/sunoh',
        stars: 58,
        name: 'Sunoh',
        shots: shots('sunoh', 'Sunoh', ['home', 'home with trending songs and charts', 'home con brani di tendenza e classifiche'], ['player', 'player'], ['album', 'album'], ['search', 'search', 'ricerca']),
        note: note('Android app that plays YouTube Music, Gaana and Saavn behind one interface.', "App Android che riproduce YouTube Music, Gaana e Saavn da un'unica interfaccia."),
      },
      {
        repo: 'he-music/HE-Music-Flutter',
        stars: 25,
        name: 'HE Music',
        shots: shots('hemusic', 'HE Music', ['recommend', 'recommendations', 'consigliati'], ['discover', 'discover', 'scopri'], ['player', 'player'], ['search', 'search', 'ricerca']),
        note: note('Music app for phones and desktops, with online catalogues, local music, downloads and floating lyrics.', 'App musicale per telefono e desktop, con cataloghi online, musica locale, download e testi in una finestra mobile.'),
      },
      {
        repo: 'baishu136/myune_music_android',
        stars: 15,
        name: 'MyuneMusic for Android',
        shots: shots('myunea', 'MyuneMusic for Android', ['player', 'player'], ['lyrics', 'word-synced lyrics', 'testo sincronizzato parola per parola'], ['library', 'library', 'libreria']),
        note: note('Phone and tablet edition of MyuneMusic.', 'Versione di MyuneMusic per telefono e tablet.'),
      },
      {
        repo: 'Aetherfin/mobile-app',
        stars: 12,
        name: 'Aetherfin',
        shots: shots('aetherfin', 'Aetherfin', ['player', 'player'], ['albums', 'album library', 'libreria album'], ['settings', 'playback settings', 'impostazioni di riproduzione']),
        note: note('Android player for self-hosted Jellyfin and Navidrome servers, and for local files.', 'Player Android per server Jellyfin e Navidrome self-hosted e per i file locali.'),
      },
      {
        repo: 'MoathCodes/tawaq-app',
        stars: 3,
        name: 'Tawaq',
        shots: shots('tawaq', 'Tawaq', ['recitation', 'recitation player', 'player delle recitazioni'], ['analytics', 'prayer analytics', 'statistiche delle preghiere'], ['settings', 'settings', 'impostazioni']),
        note: note('Desktop app for prayer times, Quran study, Hadith search and a recitation player.', 'App desktop per gli orari di preghiera, lo studio del Corano, la ricerca negli Hadith e un player per le recitazioni.'),
      },
      {
        repo: 'redevined/intrval-music-player',
        stars: 1,
        name: 'intrval',
        shots: shots('intrval', 'intrval', ['player', 'player with tempo slider', 'player con lo slider del tempo'], ['library', 'library with BPM per track', 'libreria con i BPM di ogni brano'], ['sets', 'practice sets', 'set di allenamento'], ['edit', 'set entry with tempo and duration overrides', 'voce di un set con tempo e durata personalizzati']),
        note: note('Music player for ballroom dancing practice, with tempo control.', 'Player musicale per allenarsi nel ballo da sala, con controllo del tempo.'),
      },
      {
        repo: 'ThanCoder/than_sound',
        stars: 1,
        name: 'ThanSound',
        shots: shots('thansound', 'ThanSound', ['player', 'player'], ['library', 'library by artist', 'libreria per artista'], ['home', 'audio library', 'libreria audio'], ['activity', 'listening stats', 'statistiche di ascolto']),
        note: note('Android player for your own audio files, with a library by artist, album and genre.', 'Player Android per i tuoi file audio, con la libreria per artista, album e genere.'),
      },
      {
        repo: 'kiseding/koyze-music',
        stars: 2,
        name: 'Koyze',
        shots: shots('koyze', 'Koyze', ['home', 'home'], ['charts', 'charts', 'classifiche'], ['player', 'player'], ['lyrics', 'lyrics', 'testo']),
        note: note('Music finder and player for seven platforms, with local files, NAS libraries and Subsonic.', 'Ricerca e riproduzione di musica su sette piattaforme, con file locali, librerie su NAS e Subsonic.'),
      },
      {
        repo: 'TheVolecitor/BeatBoss',
        stars: 189,
        name: 'BeatBoss',
        shots: shots('beatboss', 'BeatBoss', ['desktop', 'home on a computer, from one theme to the next', "home su computer, da un tema all'altro"], ['lyrics', 'player with lyrics on a computer', 'player con il testo su computer'], ['home', 'home in the Liquid Glass theme', 'home con il tema Liquid Glass'], ['player', 'player in the Classic theme', 'player con il tema Classic']),
        note: note('Modular music player for every platform, with addons, plugins and themes.', 'Player musicale modulare per ogni piattaforma, con addon, plugin e temi.'),
      },
      {
        repo: 'Jonlekern/lafleurmusic-mobile',
        stars: 1,
        name: 'LAFLEURMUSIC',
        shots: shots('lafleur', 'LAFLEURMUSIC', ['library', 'library', 'libreria'], ['album', 'album'], ['player', 'player'], ['offline', 'music kept on the phone', 'musica salvata sul telefono']),
        note: note('iPod-style player for Android and iPhone that plays your Subsonic, Jellyfin or Plex server.', 'Player in stile iPod per Android e iPhone che riproduce il tuo server Subsonic, Jellyfin o Plex.'),
      },
      {
        repo: 'jpangestu/nordplayer',
        stars: 16,
        name: 'Nordplayer',
        shots: shots('nordplayer', 'Nordplayer', ['library', 'library', 'libreria'], ['tracks', 'tracks with the queue', 'brani con la coda'], ['album', 'album'], ['theme', 'theme settings', 'impostazioni del tema']),
        note: note('Desktop music player for Windows and Linux, built around customisation and theming.', 'Player musicale desktop per Windows e Linux, pensato per la personalizzazione e i temi.'),
      },
      {
        repo: 'Cedarflake/Cedarflake-Shizuku',
        stars: 2,
        name: 'Shizuku',
        shots: shots('shizuku', 'Shizuku', ['home', 'home'], ['playing', 'now playing, with lyrics', 'in riproduzione, con il testo'], ['albums', 'albums', 'album'], ['equalizer', 'equalizer', 'equalizzatore']),
        note: note('Local music player for Windows, Linux and macOS, whose progress bar moves with the music.', 'Player musicale locale per Windows, Linux e macOS, con una barra di avanzamento che si muove con la musica.'),
      },
      chip('yhsj0919/MixMusic', 9),
      chip('lrm-com/Still_New', 1),
      {
        repo: 'd0rj/mumpa',
        stars: 2,
        name: 'Mumpa',
        shots: shots('mumpa', 'Mumpa', ['library', 'library', 'libreria'], ['album', 'album']),
        note: note('Local albums and torrent streaming in one library.', 'Album locali e streaming da torrent in una sola libreria.'),
      },
      chip('prit-007/Spindle', 1),
      chip('uigleki/nazuna', 1),
      chip('MatheusWDB/music-wave-player', 2),
      chip('TechPsychotic/harp', 1),
      chip('liuchuancong/media_core', 1),
      chip('luciferr1212/aestheticy', 1),
      chip('Alizesa/Motif-Music', 1),
      chip('neckbeard-io/flax', 1),
      chip('augztn/PocketLink', 1),
      chip('midi-HL/myune_music_android_tv', 4),
      chip('EricDerre/SoundMix', 2),
      chip('FTSFrosTy/Starloom', 1),
      chip('Ls-Arc/playvan', 1),
      chip('Jonlekern/lafleurmusic-desktop', 1),
      chip('wahyuukyuun05/WhySound', 0),
    ],
  },
  'dart-smb2': {
    builtOn: ['libsmb2-scripts'],
    buildNote: note('libsmb2 with my patches, built for every platform.', 'libsmb2 con le mie patch, compilato per ogni piattaforma.'),
    usedBy: [
      {
        repo: 'mornyeapp/Mornye',
        stars: 9221,
        name: 'Mornye',
        shots: shots('mornye', 'Mornye', ['player', 'player'], ['lyrics', 'word-synced lyrics', 'testo sincronizzato parola per parola'], ['dark', 'library, player, lyrics and equalizer in the dark theme', 'libreria, player, testi ed equalizzatore con il tema scuro']),
        note: note('Mobile music app built with Flutter and Rust.', 'App musicale per telefono scritta in Flutter e Rust.'),
      },
      {
        repo: 'varunsalian/debrify',
        stars: 699,
        name: 'Debrify',
        shots: shots('debrify', 'Debrify', ['episodes', 'episodes', 'episodi'], ['search', 'search', 'ricerca'], ['catalog', 'catalog', 'catalogo']),
        note: note('Personal media hub to browse, stream and organise your media.', 'Hub multimediale personale per sfogliare, riprodurre e organizzare i tuoi contenuti.'),
      },
      {
        repo: 'axel10/vynody',
        stars: 224,
        name: 'Vynody',
        shots: shots('vynody', 'Vynody', ['phone', 'player on a phone', 'player su telefono'], ['coverflow', 'albums in Cover Flow', 'album in Cover Flow'], ['playback', 'playback', 'riproduzione'], ['lyric', 'lyrics', 'testo']),
        note: note('Feature-rich Flutter music player for desktop and mobile.', 'Player musicale in Flutter, ricco di funzioni, per desktop e mobile.'),
      },
      {
        repo: 'eater-altria/Jellume',
        stars: 175,
        name: 'Jellume',
        shots: shots('jellume', 'Jellume', ['detail', 'film page', 'pagina di un film'], ['home', 'home'], ['library', 'film library', 'libreria dei film']),
        note: note('Watch Jellyfin, Emby, WebDAV and SMB media on your phone, tablet or TV.', 'Film e serie da Jellyfin, Emby, WebDAV e SMB su telefono, tablet o TV.'),
      },
      {
        repo: 'lokal-music/mobile',
        stars: 165,
        name: 'Lokal',
        shots: shots('lokal', 'Lokal', ['home', 'home'], ['library', 'library', 'libreria']),
        note: note('Mobile player for your own music files, with synced lyrics.', 'Player mobile per i tuoi file musicali, con testi sincronizzati.'),
      },
      {
        repo: 'sen-to/mochi_player',
        stars: 113,
        name: 'Mochi Player',
        shots: shots('mochi', 'Mochi Player', ['detail', 'series page', 'pagina di una serie'], ['browser', 'file browser', 'esplora file'], ['settings', 'settings', 'impostazioni']),
        note: note('Media library player for macOS and Windows, with local, WebDAV and SMB sources.', 'Player per la libreria multimediale su macOS e Windows, con sorgenti locali, WebDAV e SMB.'),
      },
      {
        repo: 'lonnnnnng/fluxdown',
        stars: 126,
        name: 'FluxDown',
        shots: shots('fluxdown', 'FluxDown', ['list', 'downloads', 'download'], ['new', 'new task', 'nuova attività'], ['settings', 'settings', 'impostazioni']),
        note: note('Cross-platform downloader for many protocols.', 'Downloader multipiattaforma per molti protocolli.'),
      },
      {
        repo: 'catpuppyapp/HahaNote-Release',
        stars: 44,
        name: 'HahaNote',
        framed: true,
        shots: shots('hahanote', 'HahaNote', ['1', 'sync', 'sincronizzazione'], ['2', 'editor'], ['3', 'files', 'file']),
        note: note('File-based notes with end-to-end encrypted sync.', 'Note basate su file, sincronizzate con crittografia end-to-end.'),
      },
      {
        repo: 'voidvon/maimai-ktv',
        stars: 34,
        name: 'maimai KTV',
        shots: shots('maimai', 'maimai KTV', ['desktop', 'song picker', 'scelta dei brani'], ['mobile', 'song picker on a phone', 'scelta dei brani su telefono']),
        note: note('Karaoke app for desktop and mobile.', 'App di karaoke per desktop e mobile.'),
      },
      {
        repo: 'freeKC/Immuch360',
        stars: 36,
        name: 'Immuch360',
        shots: shots('immuch', 'Immuch360', ['quest', 'library in a Meta Quest headset', 'libreria in un visore Meta Quest'], ['viewer', 'a panorama in the headset', 'un panorama nel visore'], ['platforms', 'the app on phones, TVs and headsets', "l'app su telefoni, TV e visori"]),
        note: note('Flat, 360° and 3D photos and videos from your device, NAS or Immich server.', 'Foto e video normali, a 360° e 3D dal dispositivo, dal NAS o da un server Immich.'),
      },
      {
        repo: 'joywareapps/foc-companion',
        stars: 7,
        name: 'FOC Companion',
        shots: shots('foc', 'FOC Companion', ['1', '3-phase calibration', 'calibrazione trifase'], ['2', '4-phase calibration', 'calibrazione a 4 fasi'], ['3', 'pulse settings', 'impostazioni degli impulsi']),
        note: note('Companion app to calibrate and drive a pulse device.', 'App per calibrare e pilotare un dispositivo a impulsi.'),
      },
      {
        repo: 'tcaplette/Nightingale-TV',
        stars: 7,
        name: 'Nightingale TV',
        shots: shots('nightingale', 'Nightingale TV', ['guide', 'program guide with a live preview', 'guida ai programmi con anteprima dal vivo'], ['retro-look', 'a channel with the CRT and VCR look', "un canale con l'effetto CRT e VCR"], ['watching', 'watching a channel, with captions', 'un canale in onda, con i sottotitoli'], ['remote', 'the phone as a remote', 'il telefono come telecomando']),
        note: note('Always-on cable TV channels from your Jellyfin, Emby or Plex library or your NAS folders, with a program guide.', 'Canali TV sempre in onda dalla tua libreria Jellyfin, Emby o Plex o dalle cartelle del NAS, con la guida ai programmi.'),
      },
      {
        repo: 'mmMrz/SambaClient_Android',
        stars: 1,
        name: 'Samba Client',
        shots: shots('samba', 'Samba Client', ['files-list', 'files on a share', 'file su una condivisione'], ['files-grid', 'grid view', 'vista a griglia'], ['connect', 'connecting to a share', 'connessione a una condivisione'], ['actions', 'actions on a folder', 'azioni su una cartella']),
        note: note('Android file browser for the SMB shares on your NAS, with previews, uploads and downloads.', 'Esplora file Android per le condivisioni SMB del tuo NAS, con anteprime, upload e download.'),
      },
      {
        repo: 'ASHISDEY1998/aerofiles',
        stars: 4,
        name: 'AeroFiles',
        shots: shots('aerofiles', 'AeroFiles', ['home', 'local storage', 'memoria locale'], ['smb', 'network with a server over SMB', 'rete con un server via SMB'], ['library', 'media library', 'libreria multimediale'], ['storage', 'storage analysis', 'analisi dello spazio']),
        note: note('Android file manager for the phone and the SMB shares on your network.', 'File manager Android per il telefono e le condivisioni SMB della tua rete.'),
      },
      {
        repo: 'CrispStrobe/crisperplayer',
        stars: 1,
        name: 'CrisperPlayer',
        shots: shots('crisperplayer', 'CrisperPlayer', ['player', 'player'], ['library', 'library', 'libreria'], ['chapters', 'chapters', 'capitoli']),
        note: note('Audiobook and music player for phones and desktops, with books from a NAS, Plex or Audiobookshelf.', 'Player di audiolibri e musica per telefono e desktop, con i libri da un NAS, Plex o Audiobookshelf.'),
      },
      {
        repo: 'koundinyalanka1/filemate',
        stars: 1,
        name: 'Filemate',
        shots: shots('filemate', 'Filemate', ['desktop', 'home with categories, folders and recent files', 'home con categorie, cartelle e file recenti'], ['storage', 'storage and cleanup', 'spazio e pulizia'], ['nearby', 'network locations: nearby devices, WebDAV and SMB', 'posizioni di rete: dispositivi vicini, WebDAV e SMB'], ['android-usb', 'files on an Android phone over USB', 'file di un telefono Android via USB']),
        note: note('Local file manager for Android, iOS, Linux, macOS and Windows, with SMB and WebDAV locations.', 'File manager locale per Android, iOS, Linux, macOS e Windows, con posizioni SMB e WebDAV.'),
      },
      {
        repo: 'snapetech-org/pleazyng',
        stars: 9,
        name: 'Pleazyng',
        shots: shots('pleazyng', 'Pleazyng', ['music', 'music player', 'player musicale'], ['guide', 'live TV guide', 'guida della TV in diretta'], ['sources', 'connected sources', 'sorgenti collegate']),
        note: note('Media client for Plex, Jellyfin and Emby, with books, music, live TV and files from your NAS.', 'Client multimediale per Plex, Jellyfin ed Emby, con libri, musica, TV in diretta e file dal tuo NAS.'),
      },
      {
        repo: 'akajimmy/bedereader',
        stars: 1,
        name: 'BeDeReader',
        shots: shots('bede', 'BeDeReader', ['library', 'library on a PC', 'libreria su PC'], ['comic', 'reading a comic on a PC', 'lettura di un fumetto su PC'], ['reader', 'reader on a tablet', 'lettore su tablet'], ['tablet', 'library on a tablet', 'libreria su tablet']),
        note: note('Reader for comics, manga and eBooks from a Komga server, the device or a share on your network.', 'Lettore di fumetti, manga ed eBook da un server Komga, dal dispositivo o da una condivisione di rete.'),
      },
      {
        repo: 'foliageSea/Azusa',
        stars: 1,
        name: 'Azusa',
        shots: shots('azusa', 'Azusa', ['organizer', 'organising a series folder', 'riordino della cartella di una serie']),
        note: note('Tidies film and series folders on WebDAV and SMB shares, with TMDB and an AI assistant.', 'Riordina le cartelle di film e serie su condivisioni WebDAV e SMB, con TMDB e un assistente AI.'),
      },
      {
        repo: 'GabryXnLab/kagami',
        stars: 1,
        name: 'Kagami',
        shots: shots('kagami', 'Kagami', ['series', 'series page', 'pagina di una serie'], ['search', 'search', 'ricerca'], ['download', 'choosing what to download', 'scelta di cosa scaricare']),
        note: note('Manga and webtoon reader and downloader for Android, with the library on the phone or on Google Drive.', 'Lettore e downloader di manga e webtoon per Android, con la libreria sul telefono o su Google Drive.'),
      },
      {
        repo: 'Infernal-Insights/ManaReader',
        stars: 1,
        name: 'Mana Reader',
        shots: shots('manareader', 'Mana Reader', ['library', 'library on a phone', 'libreria su telefono'], ['reader', 'reading on a tablet', 'lettura su tablet'], ['pc-library', 'the library on the PC', 'la libreria sul PC'], ['manashelf', 'ManaShelf, the companion for the PC', 'ManaShelf, il programma per il PC']),
        note: note('Reader for manga, comics and books, with a companion that manages the collection on the PC.', 'Lettore di manga, fumetti e libri, con un programma che gestisce la collezione sul PC.'),
      },
      {
        repo: 'kholonkin-dacha/datapocket',
        stars: 1,
        name: 'Setlist Player',
        shots: shots('setlist', 'Setlist Player', ['player', 'player'], ['folder', 'songs in a shared folder', 'brani in una cartella condivisa'], ['home', 'folders and devices on the network', 'cartelle e dispositivi in rete']),
        note: note('Setlist player for working musicians, from folders on the phone or on SMB shares.', 'Player di scalette per musicisti, da cartelle sul telefono o su condivisioni SMB.'),
      },
      chip('opaiopaio/Venera-Nas', 28),
      chip('huangshi10492/flutter_danmaku_player', 6),
      chip('Nihmar/cbzmanager', 2),
      chip('PhoPersonalOrg/flutter_application_final_emotiv_logger', 2),
      chip('miludeshiji/Reelva', 2),
      chip('victoralvelais/navidrome-hyperstream', 1),
      chip('Kimcop-kc/PerchPlay', 4),
      chip('mangNSXying/SelfMusic', 2),
      chip('TrapEmAll/neonamp', 1),
      chip('TheBestMKS/RedFileExplorer', 2),
      {
        repo: 'corlin/HiMusic',
        stars: 2,
        name: 'HiMusic',
        shots: shots('himusic', 'HiMusic', ['library', 'recently played', 'ascoltati di recente']),
        note: note('Lossless music from the drive on your router.', 'Musica lossless dal disco collegato al router.'),
      },
      chip('mmMrz/MiCamReplaySMB_PC', 1),
      chip('IacPc/SambaGo', 1),
      chip('viethvq/music_app', 1),
      chip('SMART4SMART-LLC/keepass-mobile', 1),
      chip('Furry-wucheng/resource-viewer-flutter', 1),
      chip('vhoda/nazrin', 1),
      chip('MUSH2077/wowgallery-app', 1),
      chip('NoraMusic/NoraMusic', 1),
      chip('rogerstech/orpheus', 1),
      chip('TranDangKhoaAutomation/Nas-For-Xiaomi-AC1200-Openwrt', 2),
      chip('Valvoa/unboundchat-app', 0),
    ],
  },
};

/** project ids and repo names that live inside an island */
export const islandMembers = () => ({
  projects: new Set(Object.values(ISLANDS).flatMap((i) => i.apps ?? [])),
  repos: new Set(Object.values(ISLANDS).flatMap((i) => i.builtOn)),
});
