---
source: 3d0fb6350a78
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/banner.svg" width="100%" alt="MPV Studio. Player audio per ogni schermo, basato su mpv_audio_kit."></picture>

Un player audio per la tua musica, ovunque sia: su un server multimediale, su una condivisione di rete o sul dispositivo. È anche l'app di riferimento di [mpv_audio_kit](https://pub.dev/packages/mpv_audio_kit), quindi tutto quello che il motore sa fare ci trova posto.

<p><a href="https://ales-drnz.github.io/mpv_studio/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/link_try_it.svg" width="212" alt="Provala nel browser"></picture></a><a href="https://github.com/ales-drnz/mpv_studio/releases/latest"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/link_download.svg" width="136" alt="Scarica"></picture></a><a href="https://github.com/ales-drnz/mpv_studio/blob/HEAD/doc/guide.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/link_guide.svg" width="107" alt="Guida"></picture></a><a href="https://github.com/ales-drnz/mpv_studio/blob/HEAD/CHANGELOG.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

<a href="https://ales-drnz.github.io/mpv_studio/"><picture><source srcset="/media/mpv-audio-kit/playback.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/playback.webp" width="100%" alt="In riproduzione su un desktop: la copertina, la forma d'onda con i capitoli, lo spettro e i misuratori"></picture></a>

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Una sola libreria</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/feature_1.svg" width="100%" alt="Le sorgenti della Libreria: Jellyfin, Plex, una condivisione Samba, il Lab per qualsiasi URL e i file locali. A destra gli album del server scelto, filtrati sul lossless, ognuno con il suo formato"></picture></p>
<p>Jellyfin, Plex e Samba fianco a fianco, con i tuoi file locali e qualsiasi URL. Filtri per lossless, hi-res, genere o anno.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> Il suono si vede</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/feature_2.svg" width="100%" alt="La pagina del brano, con valori di esempio: una forma d'onda con i capitoli in una fascia sopra e un loop A-B attorno al ritornello, lo spettro in uscita da 20 Hz a 20 kHz e il loudness: momentaneo, a breve termine e dell'intero file"></picture></p>
<p>La forma d'onda è la seekbar, con capitoli e loop A-B, e lo zoom arriva al singolo campione. Spettro, spettrogramma, immagine stereo e loudness seguono il brano in tempo reale.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Un rack di effetti</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/feature_3.svg" width="100%" alt="Una catena di effetti: l'ingresso, i bassi, il compressore, gli alti e l'uscita, con il compressore selezionato. Accanto la sua curva di trasferimento calcolata, da meno 60 a 0 dB, con soglia a meno 18 dB, rapporto 4 a 1 e ginocchio morbido"></picture></p>
<p>Componi una catena mentre la musica suona: equalizzatore, compressore, crossfeed, convoluzione e il resto del catalogo di FFmpeg.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> Sai cosa ascolti</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/feature_4.svg" width="100%" alt="I sei passaggi del percorso del segnale, dalla sorgente all'uscita, ognuno con il suo formato e un verdetto. Qui il volume cambia il guadagno e l'uscita lavora a 48 kHz, quindi il verdetto è: non bit-perfect, guadagno, ricampionamento"></picture></p>
<p>La pagina Motore segue il segnale dal file al driver, e dice quale passaggio lo altera.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> La console di mpv</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/feature_5.svg" width="100%" alt="La console: la riga di log dell'uscita audio, poi get volume e la sua risposta, set volume 70, seek 30 e un comando in scrittura che Tab completa in cycle mute"></picture></p>
<p>Scrivi qualsiasi comando di mpv, con completamento automatico, una scheda per ognuno e il log del motore in tempo reale.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Si adatta a ogni finestra</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/feature_6.svg" width="100%" alt="Tre finestre nella stessa scala: un telefono con le schede e un mini player, un tablet con una barra di navigazione laterale, un desktop con barra laterale, pannello laterale e barra di trasporto. Ctrl K apre i comandi, Ctrl da 1 a 8 le sezioni, il punto interrogativo la lista dei tasti"></picture></p>
<p>Da un telefono a uno schermo ultrawide, scuro o chiaro, con una palette dei comandi e una scorciatoia per quasi tutto.</p>
</td>
</tr>
</table>

---

## Installazione

Ogni versione è nella [pagina delle release](https://github.com/ales-drnz/mpv_studio/releases/latest).

| Piattaforma&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Minimo&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Download |
| :--- | :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/os_android.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android | 7.0 (SDK 24) | Un `.apk` per `arm64-v8a`, oppure uno che aggiunge `armeabi-v7a` e `x86_64` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;iOS | 15.6 | Un `.ipa` non firmato, da installare con AltStore o Sideloadly |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;macOS | 12.0 | Un'unica app per Apple silicon e Intel, in un `.tar.gz` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/os_windows.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Windows | 10 | Uno `.zip` per `x64` o `arm64`, da estrarre e avviare |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/os_linux.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Linux | glibc 2.31 | Un `.tar.gz` per `x64` o `arm64`, da estrarre e avviare |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/os_web.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Web | Chrome o Edge 137 | Niente: [aprila](https://ales-drnz.github.io/mpv_studio/) |

Le versioni per Windows e macOS non sono firmate, quindi il sistema può chiedere conferma la prima volta che le apri.

Su Linux, `./install.sh` nella cartella estratta aggiunge l'app al menu e dà un'icona alla sua finestra.

Nel browser non ci sono Samba, la scelta delle cartelle e i server su semplice `http://`. La [guida](https://github.com/ales-drnz/mpv_studio/blob/HEAD/doc/guide.md#in-the-browser) spiega perché.

---

## Uno sguardo all'interno

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/title_library_music.svg" width="28" align="absmiddle" alt=""></picture> Libreria

<picture><source srcset="/media/mpv-audio-kit/stream.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/stream.webp" width="100%" alt="La Libreria: gli album di un server Jellyfin a griglia, con il filtro lossless attivo"></picture>

Ogni server conserva la propria ricerca, il proprio ordine e la propria qualità, e sa cosa hai ascoltato. In una condivisione Samba sfogli le cartelle.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/title_tune.svg" width="28" align="absmiddle" alt=""></picture> Effetti

<picture><source srcset="/media/mpv-audio-kit/effects.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/effects.webp" width="100%" alt="La pagina Effetti: una catena del segnale a sinistra, lo stadio scelto al centro, i misuratori a destra"></picture>

Trascina un nodo sullo spettro in tempo reale, confronta una catena con il suo bypass allo stesso loudness, ascolta una banda da sola, annulla qualsiasi modifica. Salva con un nome le catene che ti piacciono.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/title_memory.svg" width="28" align="absmiddle" alt=""></picture> Motore

<picture><source srcset="/media/mpv-audio-kit/engine.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/engine.webp" width="100%" alt="La pagina Motore: frequenza di uscita, buffer e CPU, il percorso del segnale con il suo verdetto, la cache nel tempo e l'analisi del brano"></picture>

Cosa sta facendo il motore adesso: il formato a ogni passaggio, la cache e la rete su un unico asse temporale, il loudness del file.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Su un telefono

<table>
<tr>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-playback.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/mobile-playback.webp" width="100%" alt="In riproduzione su un telefono"></picture></td>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-stream.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/mobile-stream.webp" width="100%" alt="La Libreria su un telefono"></picture></td>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-queue.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/mobile-queue.webp" width="100%" alt="La Coda su un telefono"></picture></td>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-effects.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/mobile-effects.webp" width="100%" alt="Gli Effetti su un telefono"></picture></td>
</tr>
</table>

La stessa app, con le schede in basso e il brano in riproduzione a schermo intero.

---

## Documentazione

- [Guida](https://github.com/ales-drnz/mpv_studio/blob/HEAD/doc/guide.md): ogni sezione dell'app, una per una
- [Compilare dai sorgenti](https://github.com/ales-drnz/mpv_studio/blob/HEAD/doc/building.md): requisiti, comandi e la versione web
- [Privacy](https://github.com/ales-drnz/mpv_studio/blob/HEAD/PRIVACY.md) e [sicurezza](https://github.com/ales-drnz/mpv_studio/blob/HEAD/SECURITY.md): cosa resta sul dispositivo, e a cosa si collega l'app
- [CHANGELOG](https://github.com/ales-drnz/mpv_studio/blob/HEAD/CHANGELOG.md)

---

## Realizzata con

<picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/ecosystem.svg" width="100%" alt="dart_jellyfin e dart_plex parlano con i server multimediali, dart_smb2 con la condivisione Samba e mpv_audio_kit riproduce il suono. MPV Studio li riunisce in un'app per Android, iOS, macOS, Windows, Linux e il web"></picture>

[mpv_audio_kit](https://pub.dev/packages/mpv_audio_kit), [dart_jellyfin](https://pub.dev/packages/dart_jellyfin), [dart_plex](https://pub.dev/packages/dart_plex) e [dart_smb2](https://pub.dev/packages/dart_smb2) sono su pub.dev, e funzionano anche da soli in qualsiasi app. Il codice di MPV Studio li mostra al lavoro.

---

## Licenza

BSD-3-Clause ([LICENSE](https://github.com/ales-drnz/mpv_studio/blob/HEAD/LICENSE)). L'app include libmpv (LGPL, versione 3 o successiva), libsmb2 (LGPL, versione 2.1 o successiva) e altre opere, ognuna con la propria licenza. La [guida](https://github.com/ales-drnz/mpv_studio/blob/HEAD/doc/guide.md#licenses) le elenca, e così fa l'app in Impostazioni, Avanzate, Licenze open source.

Jellyfin, Plex e Samba sono marchi dei rispettivi proprietari. MPV Studio non è affiliato a loro.

Se l'app ti piace, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/HEAD/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
