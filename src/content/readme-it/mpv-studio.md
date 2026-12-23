---
source: d424a7bfc374
subtitle: "Player audio multipiattaforma basato su mpv_audio_kit."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/assets/mpv_studio.png" width="70" alt="logo"></td>
<td valign="middle"><b>MPV Studio</b> è l'app di riferimento per il motore <a href="https://pub.dev/packages/mpv_audio_kit"><code>mpv_audio_kit</code></a>: un player audio con un rack di effetti, visualizzatori in tempo reale, streaming da Jellyfin, Plex e Samba, un inspector del motore e una console mpv. Si adatta a ogni finestra, da un telefono a un desktop ultrawide, con il tema scuro o chiaro.</td>
</tr>
</table>

**[Provala nel browser](https://ales-drnz.github.io/mpv_studio/)**: l'app completa, con libmpv in WebAssembly. Va meglio in Chrome o Edge.

---

## Piattaforme

| Piattaforma  | Minimo | Architetture |
| :--- | :--- | :--- |
| **Android** | 7.0 (SDK 24) | arm64-v8a, armeabi-v7a, x86_64 |
| **iOS** | 15.6 | arm64, x86_64 |
| **macOS** | 12.0 | arm64, x86_64 |
| **Windows**| 10 | arm64, x86_64 |
| **Linux** | glibc 2.31 (Ubuntu 20.04, Debian 11) | aarch64, x86_64 |
| **Web** | Chrome o Edge 137 (WebAssembly) | wasm32 |

Nel browser alcune cose non sono disponibili:

- **Samba**: una pagina web non può aprire una connessione SMB.
- **Indirizzi `http://`**: la pagina HTTPS li blocca come contenuto misto (è ammessa solo la macchina stessa: `localhost`, `127.0.0.1`, `::1`). Usa l'indirizzo `https://` del server.
- **Aggiungi cartella**: scegli o trascina i file.

---

## Indice

- [Guida](#guida)
  - [1. In riproduzione](#1-in-riproduzione)
  - [2. Libreria](#2-libreria)
  - [3. Coda](#3-coda)
  - [4. Effetti](#4-effetti)
  - [5. Motore](#5-motore)
  - [6. Impostazioni](#6-impostazioni)
  - [7. Console](#7-console)
  - [8. Lab](#8-lab)
  - [9. Desktop e telefono](#9-desktop-e-telefono)
  - [10. Compilare dal sorgente](#10-compilare-dal-sorgente)
- [Licenza](#licenza)
- [Contesto del progetto](#contesto-del-progetto)

---

## Guida

La barra laterale raggruppa le sezioni sotto **Ascolto** (In riproduzione, Libreria, Coda), **Elaborazione** (Effetti) e **Strumenti** (Motore, Console, Lab), con le Impostazioni in fondo; da Ctrl+1 a Ctrl+8 le aprono in quest'ordine. Nelle finestre larghe la barra di trasporto occupa tutta la larghezza, la barra di stato sotto mostra il percorso del segnale dal formato decodificato al driver audio, e un pannello laterale (Ctrl+I) tiene in vista i prossimi brani, le informazioni sulla traccia e i capitoli. Ctrl+K apre la palette dei comandi: le sezioni, ogni comando con il suo tasto, gli album e i brani del server, le impostazioni per nome e i comandi mpv dopo `>`.

### 1. In riproduzione

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/playback.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/playback.gif" width="100%" alt=""></picture>
</p>

In alto la copertina, il titolo e le etichette tecniche (formato, frequenza, canali, loudness, come arriva la traccia), poi:

- **Forma d'onda**: la seekbar, con zoom, scorrimento automatico, un loop A-B con numero di ripetizioni e i capitoli in una fascia sopra. Si riempie mentre una traccia di rete viene decodificata.
- **Spettro**: una curva precisa in tempo reale, per tutti i canali o per uno solo, con le sue impostazioni FFT.
- **PPM**: il misuratore di picco stereo, con i picchi trattenuti e le spie di clipping.
- **Loudness**: momentanea, a breve termine e integrata, in diretta.

Velocità e intonazione, con preset da 0,5x a 2x, e il volume stanno nella barra di trasporto.

---

### 2. Libreria

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/stream.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/stream.gif" width="100%" alt=""></picture>
</p>

Una colonna di sorgenti, Jellyfin, Plex e Samba, ognuna con il suo stato, le sue viste e i relativi conteggi: Brani, Album, Artisti, Playlist, Preferiti e Aggiunti di recente.

- Gli album in griglia o in righe, con il formato di ciascuno, e filtri rapidi: Lossless, Hi-res, Preferiti, Genere e Anno.
- Ricerca, ordinamento e qualità vengono ricordati per ogni server. La riproduzione viene segnalata al server.
- **Samba**: sfoglia una condivisione. La password è conservata nel portachiavi di sistema.
- **Apri URL** (Ctrl+U) riproduce qualsiasi indirizzo.

---

### 3. Coda

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/queue.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/queue.gif" width="100%" alt=""></picture>
</p>

Una tabella di cosa verrà riprodotto, raggruppata per provenienza, con il formato letto dal motore per ogni voce e se è stata riprodotta, saltata o è fallita (e perché).

- Più voci insieme (clic con Ctrl o Maiusc, Ctrl+A): Riproduci dopo, Sposta, Salva come playlist, Rimuovi.
- Cerca nella coda (Ctrl+F), trascina per riordinare, Rimuovi duplicati e Mescola una volta, ognuno con il suo annulla.

---

### 4. Effetti

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/effects.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/effects.gif" width="100%" alt=""></picture>
</p>

Una catena del segnale da modificare mentre la musica suona: un filo di riquadri in tempo reale, ognuno con i suoi misuratori, e un pannello per lo stadio selezionato.

- Editor rapidi per equalizzatore a 18 bande, compressore, bassi, alti, sub boost, ampiezza stereo, crossfeed, chiarezza e loudness; oltre a questi, l'intero catalogo lavfi, la convoluzione con una risposta all'impulso inclusa o tua, le cuffie che collocano altoparlanti stereo, 5.1 o 7.1 attorno alla tua testa, e stadi lavfi grezzi, da un browser con ricerca, categorie e cosa fa ogni filtro.
- Un nodo dell'EQ da trascinare sullo spettro in tempo reale, la curva di trasferimento del compressore, preset e A/B.
- Ogni modifica si annulla e si ripete (Ctrl+Z, Ctrl+Maiusc+Z). Le catene si salvano per nome; un bypass globale confronta la catena attiva e disattivata.

---

### 5. Motore

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/engine.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/engine.gif" width="100%" alt=""></picture>
</p>

Cosa sta facendo il motore in questo momento:

- lo stato, le build della libreria e il tempo di attività, con Blocca (F) e Copia diagnostica
- frequenza di uscita, buffer, buffer in anticipo, underrun e CPU
- il percorso del segnale, con il suo verdetto (bit-perfect o cosa lo altera) e un link da ogni passaggio alla sua impostazione
- cache, prefetch e rete su un unico asse del tempo
- le analisi della forma d'onda e della loudness

---

### 6. Impostazioni

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/settings.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/settings.gif" width="100%" alt=""></picture>
</p>

| Gruppo | Cosa contiene |
| :--- | :--- |
| **Generali** | Tema, la sessione e la ripresa |
| **Riproduzione** | Riproduzione, volume, tracce audio, i passi dei controlli, file e lingue |
| **Loudness** | Normalizzazione, ReplayGain e downmix |
| **Uscita** | Dispositivo, driver, passthrough, il resampler e lo stato dell'uscita |
| **Rete** | Connessione, streaming, cache, demuxer e la qualità di ogni server multimediale |
| **Visualizzazione** | I visualizzatori e le copertine |
| **Avanzate** | Log, opzioni grezze del motore, riavvio, ripristino, backup e informazioni |

Una ricerca trova qualsiasi impostazione; i filtri Modificate e Richiedono riavvio restringono l'elenco, e ogni modifica si annulla e si ripete. Le opzioni grezze del motore sono un editor che controlla ogni riga mentre la scrivi. Le impostazioni lette solo all'avvio si applicano con **Riavvia player**, che mantiene la coda e la posizione.

**Licenze open source**, sotto Avanzate, si apre come pagina dentro le Impostazioni: i testi delle licenze di ogni pacchetto Dart e, da libmpv-r20 in poi, quelli della libmpv inclusa, che `mpv_audio_kit` registra: mpv, FFmpeg e le librerie che linkano, ognuna con la propria licenza. libmpv compilata da [libmpv-scripts](https://github.com/ales-drnz/libmpv-scripts) è LGPL, versione 3 o successive; il `README.txt` del `licenses.zip` della sua release indica i sorgenti da cui è stata compilata. L'app include anche libsmb2 (LGPL, versione 2.1 o successive) tramite `dart_smb2` su Android, iOS, macOS, Windows e Linux: la pagina la elenca sotto libsmb2, con dove si trova il sorgente di quella build e i testi del suo COPYING e della LGPL 2.1, ed elenca sotto OpenSSL la licenza (Apache 2.0) della libcrypto linkata al suo interno.

---

### 7. Console

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/console.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/console.gif" width="100%" alt=""></picture>
</p>

Una console di comandi mpv con il log del motore in diretta dall'avvio.

- Il log come tabella di ora, livello, modulo e messaggio, con i conteggi per livello, un filtro per modulo e una ricerca con maiuscole/minuscole ed espressioni regolari che trova senza filtrare.
- Una riga di comando con catalogo, autocompletamento e le regole di quoting di mpv; un pannello laterale con il riferimento del comando che stai scrivendo, la cronologia con i preferiti fissati e i valori in diretta da tenere d'occhio.
- I comandi che cambiano cosa si sta riproducendo tengono allineati i controlli dell'app. Le credenziali negli URL non compaiono mai nel log.

---

### 8. Lab

<p align="center">
  <picture><source srcset="/media/mpv-audio-kit/lab.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/lab.gif" width="100%" alt=""></picture>
</p>

Un banco di prova per il lato di rete del motore, in tre strumenti:

- **Stream**: stream di riferimento in tutti i codec più comuni, raggruppati per cosa mettono alla prova, con filtri (Live, HLS, Lossless, Capitoli). Un unico campo URL riproduce qualsiasi indirizzo con user agent, header e dimensione dei chunk propri (`Media.httpHeaders`, `Media.httpChunkSize`). Il pannello laterale analizza lo stream in riproduzione: demuxer, codec, formati, bitrate in diretta, cache, il titolo ICY e gli header inviati.
- **Resolver**: `setSourceResolver` che rinnova link firmati in scadenza. Attiva la scadenza e il primo link fallisce, così il nuovo tentativo (`isRetry`) ne recupera uno nuovo; ogni chiamata compare in una tabella.
- **PCM dal vivo**: un segnale generato in Dart e riprodotto come PCM grezzo.

Qualsiasi resolver si collega allo stesso modo, per esempio uno che trova l'audio dietro una pagina web:

```dart
final cache = <String, String>{};

await player.setSourceResolver((request) async {
  final page = request.media.extras?['pageUrl'] as String?;
  if (page == null) return null; // not ours: keep the URL
  if (!request.isRetry && cache[page] != null) return cache[page];
  final direct = await myExtractor.audioUrlFor(page); // your extractor
  return cache[page] = direct;
});

await player.open(Media('page:track-42', extras: {
  'pageUrl': 'https://media.example/watch/track-42',
  'title': 'My track',
}));
```

---

### 9. Desktop e telefono

<table>
<tr>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-playback.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-playback.gif" width="100%" alt="In riproduzione su un telefono"></picture></td>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-stream.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-stream.gif" width="100%" alt="Libreria su un telefono"></picture></td>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-queue.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-queue.gif" width="100%" alt="Coda su un telefono"></picture></td>
<td width="25%"><picture><source srcset="/media/mpv-audio-kit/mobile-effects.avif" type="image/avif"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-effects.gif" width="100%" alt="Effetti su un telefono"></picture></td>
</tr>
</table>

| Finestra | Layout |
| :--- | :--- |
| **Telefono** | Schede per Libreria, Coda, Effetti e Altro; In riproduzione a schermo intero dal mini-player; il tasto indietro di Android |
| **Tablet, telefono in orizzontale** | Una barra di navigazione laterale |
| **Desktop** | Una barra laterale richiudibile, le barre di trasporto e di stato, il pannello laterale, menu con il tasto destro e scorciatoie da tastiera (premi **?** o **F1** per l'elenco) |

Il tema è scuro, chiaro o segue il sistema. Al primo avvio In riproduzione (su un telefono, la Libreria) mostra come iniziare, finché non c'è qualcosa in coda.

---

### 10. Compilare dal sorgente

#### 10.1 Requisiti

- **Flutter** 3.47 o successivo (3.47.4 o successivo per iOS).
- La toolchain per la tua piattaforma: Xcode per Apple, l'SDK e l'NDK di Android, o gli strumenti di build desktop per Linux e Windows.
- **Linux**: `libsecret-1-dev` per compilare. A runtime servono ALSA, più PipeWire o PulseAudio se installati. Per salvare la password di Samba serve un secret service come GNOME Keyring o KWallet; senza, la password resta solo per la sessione.

#### 10.2 Avvio

```bash
flutter pub get
flutter run -d macos        # or windows, linux, <android-device>, <ios-device>
```

Compila una release con `flutter build <platform>`.

Per il browser:

```bash
flutter run -d chrome --wasm --cross-origin-isolation
flutter build web --wasm --no-web-resources-cdn
```

La pagina deve essere cross-origin isolated. Dove il server non può inviare gli header COOP e COEP, come su GitHub Pages, li aggiunge `web/coi-serviceworker.js`.

Finché l'app dipende da `mpv_audio_kit` tramite path, recupera i file web della libreria eseguendo `scripts/update_libmpv.sh <release>` (per esempio `scripts/update_libmpv.sh r20`) nel suo checkout.

#### 10.3 Integrazione continua

GitHub Actions analizza il codice sulla versione di Flutter più vecchia supportata e sulla stable corrente, controlla la formattazione, esegue i test dei widget e i golden test, e compila l'app Linux, un APK Android e l'app web, verificando con `tool/web_smoke.sh` che l'app web si avvii in Chromium, a ogni push su main e a ogni pull request. I push su main compilano anche Windows, macOS e iOS. Quel workflow non pubblica nulla: ogni esecuzione conserva le build Linux, Android, Windows e macOS come artifact per una settimana. Un workflow separato, `pages.yml`, fa la stessa build web e la pubblica su GitHub Pages.

---

## Licenza

Il codice di MPV Studio è BSD-3-Clause ([LICENSE](https://github.com/ales-drnz/mpv_studio/blob/HEAD/LICENSE)). L'app include libmpv tramite `mpv_audio_kit` (LGPL, versione 3 o successive, da libmpv-r20 in poi) e libsmb2 tramite `dart_smb2` (LGPL, versione 2.1 o successive, con al suo interno la libcrypto di OpenSSL, Apache 2.0), ognuna con la propria licenza.

`web/coi-serviceworker.js` è coi-serviceworker v0.1.7 di Guido Zuidhof e collaboratori, con licenza MIT (vedi [web/coi-serviceworker.LICENSE](https://github.com/ales-drnz/mpv_studio/blob/HEAD/web/coi-serviceworker.LICENSE)).

`assets/models/general.rnnn` e `speech.rnnn` sono i modelli `mp` e `sh` di [rnnoise-models](https://github.com/GregorR/rnnoise-models) di Gregor Richards, il cui README dice che non sono soggetti a copyright.

---

## Contesto del progetto

L'app è stata realizzata con l'uso di Claude Code.

---

*Sviluppato da Alessandro Di Ronza*
