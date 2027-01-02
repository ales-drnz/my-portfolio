---
source: 22f71cbebc7e
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/banner.svg" width="100%" alt="mpv_audio_kit. Motore audio per Flutter, basato su mpv e FFmpeg."></picture>

Un player audio per le app Flutter che riproducono una libreria multimediale, da un server o dal dispositivo. Controlla libmpv e FFmpeg tramite un'API Dart tipizzata, su telefoni, desktop, TV e web.

<p><a href="https://ales-drnz.github.io/mpv_studio/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/link_try_it.svg" width="212" alt="Provalo nel browser"></picture></a><a href="#documentazione"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/link_guides.svg" width="114" alt="Guide"></picture></a><a href="https://pub.dev/documentation/mpv_audio_kit/latest/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/link_api.svg" width="160" alt="Riferimento API"></picture></a><a href="https://pub.dev/packages/mpv_audio_kit/changelog"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

```sh
flutter pub add mpv_audio_kit
```

```dart
final player = Player();
await player.open(Media('https://example.com/audio.flac'), play: true);
```

Ci sono due app basate su mpv_audio_kit: MPV Studio per il lavoro professionale e Flumael per ascoltare musica.

<a href="https://ales-drnz.github.io/mpv_studio/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/mpv_studio.svg" width="100%" alt="MPV Studio, strumenti audio professionali: effetti, misuratori e la console di mpv. Provalo nel browser"></picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/mpv_studio.webp" width="100%" alt="MPV Studio che riproduce un brano su un desktop e su un telefono"></a>

<a href="https://github.com/ales-drnz/flumael"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/flumael.svg" width="100%" alt="Flumael, per ascoltare la tua musica, dal server, dal NAS o dal dispositivo. Guardalo su GitHub"></picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/flumael.webp" width="100%" alt="Flumael che riproduce un album su un desktop e su un telefono, nel colore della sua copertina"></a>

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Qualsiasi sorgente</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/feature_1.svg" width="100%" alt="Jellyfin, Plex, Emby, condivisioni SMB, file, asset e stream HLS diventano un Media, con il suo URI, gli header HTTP, inizio, fine ed extra. Il PCM in tempo reale viene riprodotto da un PcmSource"></picture></p>
<p>Un <code>Media</code> apre un URL HTTP, HLS o DASH, una condivisione SMB, un file o un asset. Un <code>PcmSource</code> riproduce i campioni che scrivi tu.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> URL risolti all'apertura</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/feature_2.svg" width="100%" alt="Due forme d'onda su un'unica linea temporale. Con setPrefetchPlaylist(true), quando la voce 1 è stata letta fino in fondo il source resolver dà l'URL della voce 2, che si apre ed è pronta prima che la voce 1 finisca, così parte senza pause. Il resolver ha 15 secondi, e viene interpellato un'altra volta se l'apertura fallisce"></picture></p>
<p><code>setSourceResolver</code> dà a ogni voce il suo URL quando si apre, o prima se attivi il prefetch.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Aspetta la rete</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/feature_3.svg" width="100%" alt="Un grafico di 36 secondi. La connessione cade a 0. La cache scende da 20 secondi a zero al secondo 20, e lì il suono si ferma. FFmpeg riprova a 0, 1, 4 e 11 secondi, poi il player a 12, 14, 18, 23, 28 e 33, quando l'apertura riesce e il suono riprende. networkWait passa per none, reading, waiting. Dopo 5 minuti di silenzio diventa givenUp"></picture></p>
<p>Se la connessione cade, il player riproduce la cache, poi aspetta sulla stessa voce e riprova al massimo ogni 5 secondi.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> 88 effetti FFmpeg</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/feature_4.svg" width="100%" alt="La risposta calcolata di tre stadi EqualizerEffect da 20 Hz a 20 kHz, ognuno con una linea sottile e la somma con una spessa: più 6 dB a 100 Hz, meno 5 a 900 Hz, più 4 a 6 kHz"></picture></p>
<p>Ognuno è una classe Dart con le sue opzioni. La maggior parte di guadagni, frequenze e livelli cambia senza ricostruire il filtro.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> Spettro, PCM e loudness</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/feature_5.svg" width="100%" alt="Due grafici: le 64 bande di stream.fft da 20 Hz a 20 kHz in dB, misurate su un segnale di prova, e la forma d'onda di un file intero, con i picchi e dentro l'RMS. Sotto, stream.pcm, e player.analysis con loudness, silenzi e campioni esatti"></picture></p>
<p>Stream con le bande FFT e i campioni grezzi di ciò che suona, e con la forma d'onda e la loudness dell'intero file. <code>player.analysis</code> misura un brano prima che suoni.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Controlli multimediali di sistema</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/feature_6.svg" width="100%" alt="La notifica multimediale con copertina, titolo, posizione e pulsanti. I metadati vanno a Media3, Now Playing, SMTC, MPRIS, mediaSession o AVSession, e i comandi tornano indietro"></picture></p>
<p><code>setMediaSession</code> invia i metadati e applica i comandi della schermata di blocco, della notifica e dei tasti multimediali.</p>
</td>
</tr>
</table>

---

## Installazione

```yaml
dependencies:
  mpv_audio_kit: ^0.11.0
```

Richiede Flutter 3.41 o successivo, e 3.47.4 per compilare per iOS. La prima build scarica libmpv e ne verifica lo SHA-256.

| Piattaforma&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Minimo&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Architetture | libmpv |
| :--- | :--- | :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_android.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android<br><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_androidtv.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android&nbsp;TV<br><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_wearos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Wear&nbsp;OS | 7.0 (SDK 24) | `arm64-v8a` `armeabi-v7a` `x86_64` | da 6,4 a 6,9 MB per ABI |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;iOS, tvOS | 15.0 | `arm64`<br>Simulatore: `arm64` `x86_64` | 6,7 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;macOS | 12.0 | `arm64` `x86_64` | 14,0 MB universale |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_windows.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Windows | 10 | `arm64` `x86_64` | da 6,7 a 7,0 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_linux.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Linux | glibc 2.31 | `aarch64` `x86_64` | da 7,6 a 8,0 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_web.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Web | <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_chrome.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Chrome&nbsp;92<br><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_firefox.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Firefox&nbsp;114<br><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_safari.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Safari&nbsp;15.2 | `wasm32` | 4,3 MB, 2,0 MB compressa |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_tizen.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Tizen | 6.0 | `armv7l`<br>Emulatore: `x86_64` | 5,6 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_webos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;webOS | 26 | `armv7l` | 5,5 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_harmonyos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;HarmonyOS | 5.0 (API 12) | `arm64-v8a`<br>Emulatore: `x86_64` | 7,4 MB |

---

## Per iniziare

```dart
MpvAudioKit.ensureInitialized(); // once, in main(), after WidgetsFlutterBinding

final player = Player();
await player.open(Media('https://example.com/audio.flac'), play: true);
player.stream.position.listen(print);

await player.dispose(); // when you are done
```

`player.state` è un'istantanea dei valori correnti. `player.stream` ha uno stream per ogni valore, e chi si mette in ascolto riceve subito quello corrente.

---

## Usare il player

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_queue_music.svg" width="28" align="absmiddle" alt=""></picture> Una coda

```dart
await player.openAll([track1, track2, track3]);
await player.insert(player.state.playback.playlist.index + 1, track4); // play next
await player.setPrefetchPlaylist(true); // gapless over the network
```

Vedi [Playback](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Playback-topic.html) per sorgenti, header, capitoli e punti di ripresa.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_link.svg" width="28" align="absmiddle" alt=""></picture> URL che scadono

```dart
await player.setSourceResolver((request) async {
  final id = request.media.extras?['trackId'] as String?;
  return id == null ? null : api.streamUrl(id); // null keeps the URL
});
```

Il resolver viene interpellato quando si apre ogni voce, e un'altra volta dopo un'apertura fallita, così i token di una coda lunga non scadono mai. Vedi [Hooks and raw access](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Hooks%20and%20raw%20access-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_equalizer.svg" width="28" align="absmiddle" alt=""></picture> Effetti

```dart
await player.setAudioEffects(const [
  EqualizerEffect(frequency: 100, width: 50, widthType: EqualizerWidthType.h, gain: 3),
  LoudnormEffect(i: -16),
]);
```

Ogni stadio è un filtro FFmpeg con opzioni tipizzate e con limiti definiti. La maggior parte di guadagni e frequenze cambia sul filtro in funzione, senza interruzioni. Vedi [Effects](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Effects-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_graphic_eq.svg" width="28" align="absmiddle" alt=""></picture> Spettro e forma d'onda

```dart
player.stream.fft.listen((frame) => paintSpectrum(frame.bands));
player.stream.waveform.listen(paintWaveform);
```

La forma d'onda dell'intero file viene dai byte che la riproduzione scarica già. Ogni stream lavora solo finché qualcuno lo ascolta.

`player.analysis` legge i campioni esatti di un brano a qualsiasi zoom, anche in HLS e DASH mentre suonano, e misura qualsiasi voce della playlist prima che suoni:

```dart
final next = await player.analysis.analyze(1).last;
print('${next.loudness?.integrated} LUFS, ${next.silences?.length} silences');
```

Vedi [Visualizer and analysis](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Visualizer%20and%20analysis-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_lock.svg" width="28" align="absmiddle" alt=""></picture> Schermata di blocco e tasti multimediali

```dart
await player.setMediaSession(const MediaSession());
```

Su Android questo tiene anche l'app in riproduzione in background, e così su HarmonyOS quando l'app dichiara il permesso. Tizen e webOS non hanno una media session. Vedi [Media session](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Media%20session-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_wifi.svg" width="28" align="absmiddle" alt=""></picture> Cadute della rete

```dart
await player.setNetworkRecovery(
  const NetworkRecovery(giveUpAfter: Duration(minutes: 10)), // 5 by default
);
```

Un brano che ha perso la connessione riproduce quello che è nella cache, poi aspetta e riprende dallo stesso punto. Solo un errore del contenuto, come un 404, fa passare subito la coda alla voce successiva. Vedi [Network and cache](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Network%20and%20cache-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/title_error.svg" width="28" align="absmiddle" alt=""></picture> Errori

```dart
player.stream.error.listen((error) {
  switch (error) {
    case NetworkError(givenUp: true):
      showRetry(player.retry);
    case NetworkError(:final cause, :final attempt):
      showWaiting(cause, attempt);
    case EndFileError():
      showFailed(error.message);
    case LogError():
      break; // playback can go on
  }
});
```

Vedi [Errors and logs](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Errors%20and%20logs-topic.html).

---

## Configurazione delle piattaforme

| Piattaforma&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Cosa dichiara l'app |
| :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_android.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android | `android.permission.INTERNET` nel manifest |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;iOS, in background | `audio` sotto `UIBackgroundModes` in `Info.plist` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;macOS | `com.apple.security.network.client` in entrambi i file di entitlements |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_web.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Web | `Cross-Origin-Opener-Policy: same-origin` e `Cross-Origin-Embedder-Policy: require-corp` su ogni risposta ([Web](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Web-topic.html)) |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_linux.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Linux | ALSA (`libasound2`); PipeWire o PulseAudio vengono usati se installati. In un container `alsa` non raggiunge la scheda audio |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/os_harmonyos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;HarmonyOS, in background | `ohos.permission.KEEP_BACKGROUND_RUNNING` e `"backgroundModes": ["audioPlayback"]` in `module.json5` ([HarmonyOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/HarmonyOS-topic.html)) |

I dettagli di ogni piattaforma sono in [Platforms](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Platforms-topic.html).

---

## Come funziona

<picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/architecture.svg" width="100%" alt="Player chiama libmpv tramite dart:ffi con funzioni asincrone, quindi nessuna chiamata aspetta. In libmpv il suono va dalla sorgente alla cache, al decoder, agli effetti, al volume e al driver audio. Forma d'onda, analisi della loudness e player.analysis leggono dalla cache ciò che arriva via HTTP e riaprono i file locali e SMB, tap() legge uno stadio degli effetti, fft e pcm leggono il suono dopo il volume. Eventi e risposte tornano tramite un isolate degli eventi per ogni player. MediaSession parla con il plugin di piattaforma, che gestisce i controlli di sistema"></picture>

---

## Limiti

- Solo audio, e nessuna cache persistente. Per l'ascolto offline, scarica il file e apri il suo percorso.
- Un solo player per processo possiede la media session.
- Niente `smb2://` sul web, dove è il browser a scaricare le sorgenti.
- Effetti, volume e analisi non si applicano a un brano inviato in passthrough a un ricevitore (AC3, DTS).

---

## Documentazione

Le guide:

- [Playback](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Playback-topic.html): sorgenti, coda, controlli e punti di ripresa
- [Effects](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Effects-topic.html): la catena di effetti FFmpeg, ReplayGain e gapless
- [Output](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Output-topic.html): driver, dispositivi, formati e modalità esclusiva
- [Network and cache](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Network%20and%20cache-topic.html): la cache, i timeout, TLS, i proxy e l'attesa della rete
- [Metadata](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Metadata-topic.html): tag e copertine
- [State and streams](https://pub.dev/documentation/mpv_audio_kit/latest/topics/State%20and%20streams-topic.html): leggere e seguire lo stato del player
- [Errors and logs](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Errors%20and%20logs-topic.html): errori tipizzati, fine del file e log
- [Hooks and raw access](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Hooks%20and%20raw%20access-topic.html): il source resolver, gli hook di mpv e le proprietà grezze
- [Visualizer and analysis](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Visualizer%20and%20analysis-topic.html): spettro, PCM, forma d'onda, loudness, silenzi e campioni esatti
- [Media session](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Media%20session-topic.html): schermata di blocco, notifica e controlli di sistema
- [Platforms](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Platforms-topic.html): l'uscita, la media session e le funzionalità di ogni piattaforma
- [Web](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Web-topic.html): servire la pagina, autoplay e limiti del browser
- [Android TV](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Android%20TV-topic.html), [Wear OS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Wear%20OS-topic.html), [Tizen](https://pub.dev/documentation/mpv_audio_kit/latest/topics/Tizen-topic.html), [webOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/webOS-topic.html) e [HarmonyOS](https://pub.dev/documentation/mpv_audio_kit/latest/topics/HarmonyOS-topic.html): cosa serve in più a ognuna

E inoltre:

- [Riferimento API](https://pub.dev/documentation/mpv_audio_kit/latest/): ogni classe e metodo
- [App di esempio](https://pub.dev/packages/mpv_audio_kit/example), e le app [MPV Studio](https://github.com/ales-drnz/mpv_studio) e [Flumael](https://github.com/ales-drnz/flumael)
- [CHANGELOG](https://pub.dev/packages/mpv_audio_kit/changelog) e [MIGRATION](https://github.com/ales-drnz/mpv_audio_kit/blob/main/MIGRATION.md)

---

## L'ecosistema

I quattro pacchetti hanno lo stesso stile e funzionano anche da soli. Insieme portano un brano da un server all'altoparlante.

<picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/ecosystem.svg" width="100%" alt="dart_jellyfin e dart_plex danno gli URL della musica su un server Jellyfin o Plex, dart_smb2 i file su un NAS o un PC. mpv_audio_kit li riproduce su telefoni, computer, TV, smartwatch e web"></picture>

---

## Storico delle stelle

<a href="https://star-history.com/#ales-drnz/mpv_audio_kit&ales-drnz/dart_smb2&ales-drnz/dart_jellyfin&ales-drnz/dart_plex&Date"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/stars.svg" width="100%" alt="Stelle su GitHub al 27-12-2026: mpv_audio_kit 50, dart_smb2 10, dart_jellyfin 2, dart_plex 1"></picture></a>

---

## Licenza

BSD-3-Clause. La libmpv inclusa è LGPL, versione 3 o successiva, e la tua app mantiene la propria licenza. [LICENSES.md](https://github.com/ales-drnz/mpv_audio_kit/blob/main/LICENSES.md) indica cosa deve includere la tua app.

Jellyfin, Plex e Samba sono marchi dei rispettivi proprietari. mpv_audio_kit non è affiliato a loro.

Se questi pacchetti ti sono utili, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/mpv_audio_kit/main/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
