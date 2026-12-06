---
source: 03478866d40c
subtitle: "Motore audio per Flutter."
---

<p align="center">
<img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/header/banner.png" width="100%" alt="mpv_audio_kit, motore audio per Flutter basato su mpv e FFmpeg, mostrato nel player mpv_studio">
</p>

---

## Fatto per la tua libreria multimediale

Il pacchetto è un player audio per le app Flutter che riproducono una libreria multimediale, da un server o dal dispositivo. Fa girare mpv e FFmpeg dietro un'API Dart tipizzata, su Android, iOS, macOS, Windows, Linux, il web, Android TV, tvOS, Wear OS, Tizen, webOS e HarmonyOS.

<table>
<tr>
<td valign="middle" width="80"><a href="https://ales-drnz.github.io/mpv_studio/"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/mpv_studio.png" width="64" alt="MPV Studio"></a></td>
<td valign="middle"><b><a href="https://ales-drnz.github.io/mpv_studio/">Prova MPV Studio nel browser</a></b><br>L'app demo esegue il pacchetto con libmpv compilata in WebAssembly. Il sorgente è nel repository <a href="https://github.com/ales-drnz/mpv_studio">mpv_studio</a>.</td>
</tr>
</table>

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/protocols/jellyfin.png" width="32" alt="Jellyfin"></td>
<td valign="middle"><b>Jellyfin</b><br>Riproduci la tua libreria in stream diretto o transcodificato. Gli stream transcodificati arrivano come HLS, e puoi comunque spostarti al loro interno.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/protocols/plex.png" width="32" alt="Plex"></td>
<td valign="middle"><b>Plex</b><br>Riproduci brani e playlist via HLS o DASH. Ogni voce chiede lo stream al server solo quando si apre, così una coda lunga parte subito.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/protocols/samba.png" width="32" alt="Samba"></td>
<td valign="middle"><b>Samba</b><br>Riproduci direttamente da un NAS o da una qualsiasi condivisione di rete via SMB2 e SMB3.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/wrench.png" width="32" alt=""></td>
<td valign="middle"><b>Regolazione e analisi</b><br>Regola la cache e la rete, modella il suono con <a href="https://pub.dev/documentation/mpv_audio_kit/latest/topics/Effects-topic.html">una catena di effetti FFmpeg</a>, e seguilo con uno spettro in tempo reale, una forma d'onda e un misuratore di loudness.</td>
</tr>
</table>

<p align="center">
  <video src="/media/mpv-audio-kit/playback.mp4" muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback data-autoplay data-gif="https://raw.githubusercontent.com/ales-drnz/mpv_studio/main/imgs/playback.gif" aria-label="mpv_studio che riproduce un brano, con la forma d'onda e lo spettro"></video>
</p>

---

## Per iniziare

```yaml
dependencies:
  mpv_audio_kit: ^0.8.1
```

La build scarica il binario di libmpv per ogni target nativo e ne verifica lo SHA-256, quindi la prima build richiede l'accesso alla rete. Sul web il modulo è incluso nel pacchetto.

| Piattaforma | Minimo | Architetture | Dimensione |
| :--- | :--- | :--- | :---: |
| Android | 7.0 (SDK 24) | arm64-v8a, armeabi-v7a, x86_64 | da 8,0 a 8,5 MB per ABI |
| iOS | 15.0 | arm64, simulatore arm64 e x86_64 | 7,6 MB |
| macOS | 12.0 | arm64, x86_64 | 15,7 MB universale |
| tvOS | 15.0 | arm64, simulatore arm64 e x86_64 | 7,6 MB |
| Tizen | 6.0 | armv7l, emulatore x86_64 | 6,4 MB, 9,0 MB sull'emulatore |
| webOS | 26 | armv7l | 6,2 MB |
| HarmonyOS | 5.0 (API 12) | arm64-v8a, emulatore x86_64 | 8,6 MB, 9,0 MB sull'emulatore |
| Windows | 10 | arm64, x86_64 | da 7,8 a 8,1 MB |
| Linux | glibc 2.31 | aarch64, x86_64 | da 8,7 a 8,9 MB |
| Web | Chrome 92, Firefox 114, Safari 15.2 | wasm32 | 4,4 MB, 2,1 MB compresso |

Il pacchetto richiede Flutter 3.38.10 o successivo, e Flutter 3.47.4 per la build iOS. Su Linux serve ALSA, e vengono usati PipeWire o PulseAudio quando sono installati.

### Riprodurre un file

```dart
void main() {
  WidgetsFlutterBinding.ensureInitialized();
  MpvAudioKit.ensureInitialized();
  runApp(const MyApp());
}
```

Poi, nell'app:

```dart
final player = Player();
await player.open(Media('https://example.com/audio.flac'));
await player.play();

player.stream.position.listen((position) => print(position));

await player.dispose(); // when you are done
```

`player.state` contiene i valori attuali, e `player.stream` invia ogni cambiamento.

<img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/diagrams/player_lifecycle.png" width="100%" alt="Ciclo di vita del player: ensureInitialized una volta, poi per ogni player creazione, apertura, ascolto e controllo, e dispose">

### Come funziona

Il player vive sull'isolate principale e chiama libmpv senza bloccarlo. Un isolate in background resta in attesa degli eventi di libmpv e riporta lo stato. Sul web è il modulo a risvegliare il player sul thread principale.

<img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/diagrams/architecture.png" width="100%" alt="Architettura: il Player sull'isolate principale chiama libmpv, l'isolate degli eventi inoltra eventi e stato, e il plugin di piattaforma collega la media session">

---

## Usare il player

### Una coda

```dart
await player.openAll([track1, track2, track3]);
await player.insert(player.state.playback.playlist.index + 1, track4); // play next
await player.next();
await player.setLoop(Loop.playlist);
await player.setPrefetchPlaylist(true); // gapless over the network
```

Vedi [Playback](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Playback-topic.html) per le sorgenti, gli header, i capitoli, i punti di ripresa e il PCM in tempo reale.

### Effetti

```dart
await player.setAudioEffects(const [
  EqualizerEffect(frequency: 100, width: 50, widthType: EqualizerWidthType.h, gain: 3),
  LoudnormEffect(i: -16),
  AlimiterEffect(limit: 0.9),
]);
```

Ognuno degli 86 effetti è un filtro FFmpeg con opzioni tipizzate. Vedi [Effects](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Effects-topic.html) per l'intera catena.

### Errori

```dart
player.stream.error.listen((error) {
  switch (error) {
    case EndFileError():
      print('The file stopped: ${error.message}');
    case LogError():
      print('mpv reported: ${error.message}');
  }
});
```

Vedi [Errors and logs](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Errors%20and%20logs-topic.html) per tutti i tipi di errore e lo stream dei log.

### Un URL che scade

Un source resolver dà a ogni voce il suo URL di stream quando si apre, così i token di una coda non scadono mai.

```dart
await player.setSourceResolver((request) async {
  final id = request.media.extras?['trackId'] as String?;
  return id == null ? null : api.streamUrl(id); // null keeps the URL
});

await player.openAll([
  Media('resolve://1', extras: {'trackId': '1'}),
  Media('resolve://2', extras: {'trackId': '2'}),
]);
```

Vedi [Hooks and raw access](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Hooks%20and%20raw%20access-topic.html) per il resolver, gli hook di mpv e le proprietà grezze.

### Schermata di blocco e notifica

```dart
await player.setMediaSession(const MediaSession());
```

Da quel momento il player compare nei controlli multimediali di sistema su tutte le piattaforme tranne Tizen e webOS. Su Android e HarmonyOS questo lo tiene anche in riproduzione in background. Vedi [Media session](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Media%20session-topic.html) per i metadati, i pulsanti e ogni piattaforma.

### Visualizzazione

```dart
player.stream.fft.listen((frame) => paintSpectrum(frame));
```

Il player fornisce uno spettro in tempo reale, il PCM grezzo, la forma d'onda dell'intero file e un'analisi della loudness. Vedi [Visualizer and analysis](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Visualizer%20and%20analysis-topic.html) per ciascuno di questi.

### Il browser

La pagina deve essere cross-origin isolated, con due header, e il player aspetta un gesto dell'utente prima di riprodurre. I player di una pagina condividono al massimo 512 MiB di memoria, 256 MiB su iPhone o iPad. Fai i test su un iPhone vero: un browser desktop non mostra i limiti di iOS. Vedi [Web](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Web-topic.html) per la configurazione e i limiti del browser.

---

## Configurazione delle piattaforme

### Android

Per le sorgenti di rete, aggiungi questo permesso al manifest della tua app:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

Il pacchetto dichiara già `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK` e `POST_NOTIFICATIONS`. Non serve richiedere `POST_NOTIFICATIONS` a runtime: le notifiche multimediali ne sono esenti.

**La riproduzione in background** richiede la [media session](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Media%20session-topic.html). `setMediaSession` avvia un servizio in primo piano di tipo `mediaPlayback`, che tiene viva l'app dopo che l'utente la lascia. Senza una session, Android può congelare o fermare l'app in background.

- Dopo 10 minuti in pausa, il servizio esce dal primo piano e Android può fermare l'app. Una pausa causata da una telefonata con `pauseAndResume` non conta.
- Se Android rifiuta il servizio in primo piano a una riproduzione avviata in background, il player va in pausa.
- Il player non prende alcun wake lock. Se un blocco della rete mette in pausa l'uscita a schermo spento, il dispositivo può andare in sospensione finché qualcosa non lo risveglia.
- Premere Indietro sulla route principale, o chiudere l'app dalle app recenti, può distruggere il motore Flutter e fermare i suoi player. Per continuare a riprodurre dopo la chiusura dell'activity, tieni vivo il motore, in cache o eseguito da un servizio.

### iOS

Per la riproduzione in background, aggiungi la capability Background Modes in Signing & Capabilities e seleziona `Audio, AirPlay, and Picture in Picture`. Questo scrive in `Info.plist`:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

### Android TV

Android TV, Fire TV e Google TV eseguono la build Android. L'app richiede una voce leanback e un banner nel manifest, e la media session per i tasti del telecomando. Vedi [Android TV](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Android%20TV-topic.html) per il manifest e il passthrough HDMI.

### Wear OS

Gli smartwatch Wear OS eseguono la build Android. Le regole di Google per le app multimediali richiedono delle cuffie Bluetooth, non l'altoparlante dell'orologio: l'app controlla l'uscita prima di riprodurre, e con la media session attiva il pacchetto va in pausa quando quell'uscita sparisce. Vedi [Wear OS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Wear%20OS-topic.html) per il manifest e l'uscita.

### tvOS

Fai la build con [flutter-tvos](https://fluttertv.dev). Non installa code asset, quindi su tvOS è il `tvos/Package.swift` del plugin a collegare libmpv al posto del build hook: Swift Package Manager scarica `libmpv_tvos.xcframework.zip` dalla release e ne verifica il checksum.

### Tizen

Fai la build con [flutter-tizen](https://github.com/flutter-tizen/flutter-tizen). Il build hook include la libmpv per Tizen per le TV, e per l'emulatore TV quando l'app imposta lo user define `tizen: true`. Vedi [Tizen](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Tizen-topic.html).

### webOS

Fai la build con [flutter-webos](https://github.com/lg-flutter-webos/flutter-webos), per webOS 26 e successivi. Non esegue build hook, quindi è il `webos/CMakeLists.txt` del pacchetto a includere libmpv. Vedi [webOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/webOS-topic.html).

### HarmonyOS

Fai la build con [Flutter-OH](https://gitcode.com/CPF-Flutter/flutter_flutter), 3.41.9 o successivo, per OpenHarmony e HarmonyOS. Il build hook include la libmpv per OHOS, che riproduce tramite OHAudio. La media session è una AVSession, e il suo continuous task di riproduzione audio tiene l'app in riproduzione in background. Vedi [HarmonyOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/HarmonyOS-topic.html).

### macOS

Per le sorgenti di rete, aggiungi a `DebugProfile.entitlements` e `Release.entitlements`:

```xml
<key>com.apple.security.network.client</key>
<true/>
```

---

## Risoluzione dei problemi

### Build e test nei container

Questi passaggi valgono per WSL, Docker e Distrobox. libmpv arriva già compilata, quindi per la build bastano gli strumenti desktop di Flutter. A runtime libmpv richiede `libasound2`, e un client PipeWire (0.3.57 o successivo) o PulseAudio per raggiungere il server audio dell'host. Le distribuzioni desktop li includono. Un container minimale no, quindi installali:

```bash
sudo apt update

# Flutter desktop build tools
sudo apt install clang cmake ninja-build pkg-config libgtk-3-dev liblzma-dev

# Runtime libraries to play sound through the host
sudo apt install libasound2 libpipewire-0.3-0 libpulse0
```

Dentro un container il driver `alsa` non riesce a raggiungere la scheda audio. Usa `pipewire` o `pulse`. Su WSL funziona solo `pulse`.

---

## Documentazione

- [Riferimento API](https://pub.dev/documentation/mpv_audio_kit/latest/), con queste guide:
  - [Playback](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Playback-topic.html): sorgenti, coda, controlli e punti di ripresa
  - [Effects](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Effects-topic.html): la catena di effetti FFmpeg, ReplayGain e gapless
  - [Output](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Output-topic.html): driver, dispositivi, formati e modalità esclusiva
  - [Network and cache](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Network%20and%20cache-topic.html): cache, timeout, TLS, proxy e riconnessione
  - [Metadata](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Metadata-topic.html): tag e copertine
  - [State and streams](https://pub.dev/documentation/mpv_audio_kit/latest/topics/State%20and%20streams-topic.html): leggere e seguire lo stato del player
  - [Errors and logs](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Errors%20and%20logs-topic.html): errori tipizzati, fine del file e log
  - [Hooks and raw access](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Hooks%20and%20raw%20access-topic.html): il source resolver, gli hook di mpv e le proprietà grezze
  - [Visualizer and analysis](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Visualizer%20and%20analysis-topic.html): spettro, PCM, forma d'onda e loudness
  - [Media session](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Media%20session-topic.html): schermata di blocco, notifica e controlli di sistema
  - [Platforms](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Platforms-topic.html): l'uscita, la media session e le funzionalità di ogni piattaforma
  - [Web](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Web-topic.html): servire la pagina, autoplay e limiti del browser
  - [Android TV](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Android%20TV-topic.html), [Wear OS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Wear%20OS-topic.html), [Tizen](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Tizen-topic.html), [webOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/webOS-topic.html) e [HarmonyOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/HarmonyOS-topic.html): cosa serve in più su ciascuna
- [App di esempio](https://github.com/ales-drnz/mpv_audio_kit/blob/HEAD/example/) e [mpv_studio](https://github.com/ales-drnz/mpv_studio), un player completo
- [CHANGELOG](https://github.com/ales-drnz/mpv_audio_kit/blob/HEAD/CHANGELOG.md) e [MIGRATION](https://github.com/ales-drnz/mpv_audio_kit/blob/HEAD/MIGRATION.md)

## Licenze

Il pacchetto è distribuito con licenza BSD-3-Clause. La libmpv che include è LGPL, versione 3 o successiva, e la tua app mantiene la propria licenza. `showLicensePage` elenca i testi di libmpv senza nulla da configurare. I tuoi utenti devono poter sostituire libmpv e ottenerne il sorgente, indicato nel `licenses.zip` della release. [LICENSES.md](https://github.com/ales-drnz/mpv_audio_kit/blob/HEAD/LICENSES.md) contiene i dettagli e la build GPL con Rubber Band.

## Contesto del progetto

Ho scritto i binding nativi, il codice degli isolate e gran parte dell'architettura con Claude Code.

Jellyfin, Plex e Samba sono marchi dei rispettivi proprietari. mpv_audio_kit non è affiliato con loro.

---

*Sviluppato da Alessandro Di Ronza*
