---
source: 3bed4c4e912c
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
  - [1. Riproduzione](#1-riproduzione)
  - [2. Coda](#2-coda)
  - [3. Stream](#3-stream)
  - [4. Effetti](#4-effetti)
  - [5. Motore](#5-motore)
  - [6. Impostazioni](#6-impostazioni)
  - [7. Console](#7-console)
  - [8. Desktop e telefono](#8-desktop-e-telefono)
  - [9. Compilare dal sorgente](#9-compilare-dal-sorgente)
- [Licenza](#licenza)
- [Contesto del progetto](#contesto-del-progetto)

---

## Guida

### 1. Riproduzione

<p align="center">
  <video src="/media/mpv-audio-kit/playback.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/playback.gif" aria-label=""></video>
</p>

La schermata principale: copertina, informazioni sulla traccia e controlli di trasporto che restano fermi mentre scorri.

#### 1.1 In riproduzione

- Una forma d'onda su cui scorrere, con i capitoli e i loro titoli.
- Un loop A-B con numero di ripetizioni.
- Velocità e volume.
- Avanti e indietro ti avvisano quando non c'è altro dove andare.

#### 1.2 Visualizzatori

- **Spettro**: una curva fluida in tempo reale.
- **VU meter**: il livello in diretta.
- **Forma d'onda**: la seekbar, che si riempie mentre una traccia di rete viene decodificata.

---

### 2. Coda

<p align="center">
  <video src="/media/mpv-audio-kit/queue.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/queue.gif" aria-label=""></video>
</p>

Una coda riordinabile. Ogni riga mostra i tag e la sorgente del brano, e se è stato riprodotto, saltato o è fallito (e perché).

- **Desktop**: un pannello di dettagli accanto alla lista, menu con il tasto destro, e la tastiera per spostare e riprodurre la selezione.
- **Telefoni**: pressione prolungata per le azioni, swipe per rimuovere (con annulla).

---

### 3. Stream

<p align="center">
  <video src="/media/mpv-audio-kit/stream.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/stream.gif" aria-label=""></video>
</p>

Le sorgenti di rete, una scheda ciascuna: Lab, Capitoli, Resolver, Jellyfin, Plex e Samba.

#### 3.1 Lab e capitoli

**Lab** ha stream di riferimento in tutti i codec più comuni, e riproduce qualsiasi URL con user agent, header e dimensione dei chunk propri (`Media.httpHeaders`, `Media.httpChunkSize`).

**Capitoli** riproduce stream con capitoli incorporati.

#### 3.2 Source resolver

La scheda **Resolver** mostra `setSourceResolver` che rinnova link firmati in scadenza. Attiva Simula scadenza e il primo link fallisce, così il nuovo tentativo (`isRetry`) ne recupera uno nuovo. Un log in diretta mostra ogni chiamata.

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

#### 3.3 Jellyfin, Plex e Samba

- **Jellyfin** e **Plex**: accedi, poi sfoglia e cerca brani e album. La riproduzione viene segnalata al server.
- **Samba**: sfoglia una condivisione. La password è conservata nel portachiavi di sistema.

---

### 4. Effetti

<p align="center">
  <video src="/media/mpv-audio-kit/effects.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/effects.gif" aria-label=""></video>
</p>

Una catena del segnale da modificare mentre la musica suona: aggiungi, trascina, duplica, disattiva e rimuovi gli stadi.

#### 4.1 Il rack della catena del segnale

Editor rapidi per:

- equalizzatore a 18 bande, compressore, bassi, alti, sub boost
- ampiezza stereo, crossfeed, chiarezza, loudness

Oltre a questi, l'intero catalogo lavfi e stadi lavfi grezzi. Un bypass globale confronta la catena attiva e disattivata, e la catena viene salvata in ordine.

#### 4.2 Editor interattivi

Ogni stadio disegna una propria vista in tempo reale: una curva del compressore, una risposta in frequenza, uno schema del crossfeed, uno scope stereo o un indicatore di loudness. I misuratori prima e dopo mostrano cosa fa lo stadio al segnale.

---

### 5. Motore

<p align="center">
  <video src="/media/mpv-audio-kit/engine.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/engine.gif" aria-label=""></video>
</p>

Cosa sta facendo il motore in questo momento:

- lo stato della riproduzione e dell'audio
- la cache attorno alla testina, e il prefetch
- le analisi della forma d'onda e della loudness
- i formati del decoder e dell'uscita
- la catena degli effetti
- le build della libreria

---

### 6. Impostazioni

<p align="center">
  <video src="/media/mpv-audio-kit/settings.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/settings.gif" aria-label=""></video>
</p>

| Gruppo | Cosa contiene |
| :--- | :--- |
| **Ascolto** | Riproduzione, volume, normalizzazione, tracce, aspetto e tema |
| **Uscita** | Dispositivo, driver, formato dei campioni e buffer |
| **Rete** | Cache, streaming, proxy, cookie, certificati e user agent |
| **Avanzate** | Log, opzioni del motore, riavvio, ripristino e informazioni |

Una ricerca trova qualsiasi impostazione e ci salta sopra. Le impostazioni lette solo all'avvio si applicano con **Riavvia player**, che mantiene la coda e la posizione. Le tue scelte vengono salvate.

**Licenze open source**, sotto Informazioni, apre la pagina delle licenze di Flutter: i testi delle licenze di ogni pacchetto Dart e, da libmpv-r20 in poi, quelli della libmpv inclusa, che `mpv_audio_kit` registra: mpv, FFmpeg e le librerie che linkano, ognuna con la propria licenza. libmpv compilata da [libmpv-scripts](https://github.com/ales-drnz/libmpv-scripts) è LGPL, versione 3 o successive; il `README.txt` del `licenses.zip` della sua release indica i sorgenti da cui è stata compilata. L'app include anche libsmb2 (LGPL, versione 2.1 o successive) tramite `dart_smb2` su Android, iOS, macOS, Windows e Linux: la pagina la elenca sotto libsmb2, con dove si trova il sorgente di quella build e i testi del suo COPYING e della LGPL 2.1, ed elenca sotto OpenSSL la licenza (Apache 2.0) della libcrypto linkata al suo interno.

---

### 7. Console

<p align="center">
  <video src="/media/mpv-audio-kit/console.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/console.gif" aria-label=""></video>
</p>

Una console di comandi mpv con il log del motore in diretta dall'avvio.

- Un catalogo di comandi con autocompletamento e cronologia.
- Le regole di quoting di mpv.
- I comandi che cambiano cosa si sta riproducendo tengono allineati i controlli dell'app.
- Le credenziali negli URL non compaiono mai nel log.

---

### 8. Desktop e telefono

<table>
<tr>
<td width="25%"><video src="/media/mpv-audio-kit/mobile-playback.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-playback.gif" aria-label="Riproduzione su un telefono"></video></td>
<td width="25%"><video src="/media/mpv-audio-kit/mobile-queue.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-queue.gif" aria-label="Coda su un telefono"></video></td>
<td width="25%"><video src="/media/mpv-audio-kit/mobile-effects.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-effects.gif" aria-label="Effetti su un telefono"></video></td>
<td width="25%"><video src="/media/mpv-audio-kit/mobile-stream.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/mobile-stream.gif" aria-label="Stream su un telefono"></video></td>
</tr>
</table>

| Finestra | Layout |
| :--- | :--- |
| **Telefono** | Schede in basso, pannelli a scomparsa, gesti e il tasto indietro di Android |
| **Tablet, telefono in orizzontale** | Una barra di navigazione laterale |
| **Desktop** | Una barra laterale richiudibile, menu con il tasto destro e scorciatoie da tastiera (premi **?** o **F1** per l'elenco) |

Il tema è scuro, chiaro o segue il sistema. Al primo avvio una schermata di benvenuto ti aiuta a iniziare.

---

### 9. Compilare dal sorgente

#### 9.1 Requisiti

- **Flutter** 3.47 o successivo (3.47.4 o successivo per iOS).
- La toolchain per la tua piattaforma: Xcode per Apple, l'SDK e l'NDK di Android, o gli strumenti di build desktop per Linux e Windows.
- **Linux**: `libsecret-1-dev` per compilare. A runtime servono ALSA, più PipeWire o PulseAudio se installati. Per salvare la password di Samba serve un secret service come GNOME Keyring o KWallet; senza, la password resta solo per la sessione.

#### 9.2 Avvio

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

#### 9.3 Integrazione continua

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
