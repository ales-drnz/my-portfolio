---
source: 0abd2a1032e2
subtitle: "Client Plex Media Server per Flutter e Dart."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/dart_plex.png" width="70" alt="logo"></td>
<td valign="middle"><code>dart_plex</code> è un client Dart per Plex Media Server 1.43. Copre librerie, playlist, streaming, reporting della riproduzione, code di riproduzione e ricerca tramite oggetti Dart tipizzati, e gestisce l'accesso a plex.tv e il rilevamento dei server.</td>
</tr>
</table>

---

## Funzionalità

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/package.png" width="32"></td>
<td valign="middle" width="45%"><b>Dart puro</b><br>nessun plugin nativo e nessuna dipendenza da Flutter. La libreria principale gira anche sul web; solo gli helper per i file in <code>io.dart</code> richiedono <code>dart:io</code>.</td>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/shield-check.png" width="32"></td>
<td valign="middle" width="45%"><b>Modelli tipizzati</b><br>librerie, elementi, media, stream, hub, informazioni sul server, cronologia ed eventi sono oggetti Dart tipizzati, con una mappa <code>raw</code> su richiesta per i campi che non espongono.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/key-round.png" width="32"></td>
<td valign="middle"><b>Accesso con JWT</b><br>una <a href="https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html">chiave del dispositivo</a> Ed25519 e token plex.tv da 7 giorni che il client rinnova da solo, con i vecchi flussi tramite PIN e password ancora disponibili.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/globe.png" width="32"></td>
<td valign="middle"><b>Rilevamento dei server</b><br><code>fetchResources()</code> elenca i server propri e condivisi; <a href="https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html"><code>connectToResource()</code></a> prova tutte le connessioni insieme e sceglie la migliore tra quelle che rispondono, IPv6 compreso.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/layers.png" width="32"></td>
<td valign="middle"><b>Un solo client</b><br>un <code>PlexClient</code> contiene identità, server e token, e ogni sotto-API passa da lì.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/audio-lines.png" width="32"></td>
<td valign="middle"><b>Streaming</b><br><a href="https://pub.dev/documentation/dart_plex/latest/topics/Streaming-topic.html"><code>startAudioTranscode()</code></a> e <code>startVideoTranscode()</code> prendono la decisione e restituiscono l'URL; <a href="https://pub.dev/documentation/dart_plex/latest/topics/Streaming-topic.html"><code>directFileUrl()</code></a> fornisce il file originale.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/sliders-horizontal.png" width="32"></td>
<td valign="middle"><b>Qualsiasi stack HTTP</b><br>basato su <code>package:http</code>: passa un <code>CupertinoClient</code> o un <code>CronetClient</code> per HTTP/2 e il proxy di sistema, o un <code>MockClient</code> nei test (vedi <a href="https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html">Client e accesso</a>).</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/cpu.png" width="32"></td>
<td valign="middle"><b>Fuori dall'isolate chiamante</b><br>le risposte grandi vengono decompresse, decodificate e convertite in modelli su un isolate in background, così l'interfaccia non perde frame.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/zap.png" width="32"></td>
<td valign="middle"><b>Annullamento e retry</b><br><a href="https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html"><code>withCancelToken()</code></a> rende annullabile ogni chiamata di una vista, e una <a href="https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html"><code>PlexRetryPolicy</code></a> opzionale ripete le richieste idempotenti dopo errori temporanei.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/activity.png" width="32"></td>
<td valign="middle"><b>Eventi in tempo reale</b><br>le notifiche del server decodificate in un tipo sealed <a href="https://pub.dev/documentation/dart_plex/latest/topics/Events%20and%20downloads-topic.html"><code>PlexEvent</code></a>: stati di riproduzione, modifiche alla libreria, scansioni.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/triangle-alert.png" width="32"></td>
<td valign="middle"><b>Errori tipizzati</b><br>ogni errore è una <a href="https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html"><code>PlexException</code></a> con un tipo su cui fare branching: autenticazione, pass richiesto, non trovato, rete, temporaneo, annullato.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/terminal.png" width="32"></td>
<td valign="middle"><b>Via d'uscita</b><br><a href="https://pub.dev/documentation/dart_plex/latest/topics/Raw%20requests-topic.html"><code>request()</code>, <code>requestBytes()</code> e <code>requestStream()</code></a> per gli endpoint che le sotto-API non coprono.</td>
</tr>
</table>

---

## Per iniziare

```yaml
dependencies:
  dart_plex: ^0.4.0
```

Il pacchetto richiede Dart 3.10 o successivo ed è testato su Plex Media Server 1.43.2 e 1.43.6.

### Riprodurre una traccia in streaming

```dart
import 'package:dart_plex/dart_plex.dart';

Future<void> main() async {
  final plex = PlexClient(
    credentials: const PlexCredentials(
      clientIdentifier: 'PUT-YOUR-UUID-HERE', // stable per install
      product: 'MyApp',
      version: '1.0.0',
      device: 'iPhone',
      deviceName: 'My iPhone',
      platform: 'iOS',
    ),
  );

  // 1. Sign in with a device key: the user approves the PIN in a browser.
  final key = await PlexDeviceKey.generate(); // persist it, see Client and sign-in
  var pin = await plex.account.createJwtPin(key: key);
  print('Sign in at ${plex.account.authAppUrl(pin)}');
  while (!pin.isAuthenticated) {
    await Future<void>.delayed(const Duration(seconds: 1));
    pin = await plex.account.pollJwtPin(id: pin.id, key: key);
  }
  // The JWT lasts 7 days; the client refreshes it with the key.
  await plex.useJwt(
    PlexJwtSession(key: key, token: PlexJwt.parse(pin.authToken!)),
  );

  // 2. Find the user's server and connect through the best connection
  //    that answers.
  final servers = await plex.account.fetchResources();
  final server = servers.firstWhere((s) => s.owned);
  await plex.connectToResource(server);

  // 3. Browse the music library.
  final sections = await plex.library.sections();
  final music = sections.firstWhere((s) => s.type == PlexLibraryType.music);
  final albums = await plex.library.allByType(
    sectionId: music.id,
    type: PlexMetadataType.album,
    sort: PlexSort.titleSort.asc,
  );

  // 4. Stream the first track of the first album.
  final tracks =
      await plex.library.children(ratingKey: albums.items.first.ratingKey);
  final transcode = await plex.streaming.startAudioTranscode(
    ratingKey: tracks.first.ratingKey,
    session: 'a-uuid-per-playback',
    maxAudioBitrateKbps: 192,
  );
  print(transcode.url); // hand this to your audio engine

  // 5. Release the HTTP client.
  plex.close();
}
```

### Come funziona

`PlexClient` contiene l'identità della tua app, il server e il token. Ogni parte dell'API di Plex è una sotto-API del client (`plex.library`, `plex.playlists`, `plex.streaming` e così via), e ogni chiamata passa da un'unica connessione, lo stesso trasporto usato da `dart_jellyfin`.

<img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/diagrams/architecture.png" width="100%" alt="Architettura: il tuo codice chiama PlexClient; PlexConnection invia le richieste tramite un http.Client e converte le risposte grandi in modelli tipizzati su un isolate in background">

---

## Usare il client

### Un client per i test

```dart
final plex = PlexClient(
  credentials: credentials,
  httpClient: MockClient((request) async => http.Response(
        '{"MediaContainer":{"size":0,"Directory":[]}}',
        200,
        headers: {'content-type': 'application/json'},
      )),
);
```

Funziona qualsiasi `http.Client`, come `cupertino_http` o `cronet_http` per HTTP/2 e il proxy di sistema. Vedi [Client e accesso](https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html) per le opzioni del costruttore, le credenziali, entrambi i flussi di accesso e come viene scelta una connessione.

### Il server

```dart
final info = await plex.server.info();
print('${info.friendlyName} ${info.version}, sonic analysis: ${info.musicAnalysis}');

final running = await plex.activities.list();
final scan = running.where((a) => a.cancellable).firstOrNull;
if (scan != null) await plex.activities.cancel(activityId: scan.uuid);
```

Vedi [Server](https://pub.dev/documentation/dart_plex/latest/topics/Server-topic.html) per i task del butler, le impostazioni, il log, gli aggiornamenti e le altre chiamate di amministrazione.

### Navigazione con filtri

```dart
final page = await plex.library.allByType(
  sectionId: music.id,
  type: PlexMetadataType.album,
  filters: [PlexFilter.genre(6), PlexFilter.yearAfter(2009)],
  sort: PlexSort.addedAt.desc,
);
print('Got ${page.items.length} of ${page.totalSize}');
```

Vedi [Libreria](https://pub.dev/documentation/dart_plex/latest/topics/Library-topic.html) per sezioni, filtri, facet, collezioni, modifica e sonic radio.

### Segnalare una riproduzione

```dart
await plex.playback.timeline(
  ratingKey: track.ratingKey,
  playState: PlexPlayState.playing,
  timeMs: 42000,
  durationMs: track.durationMs!,
);
```

Invia un report a ogni cambio di stato e ogni 10 s durante la riproduzione. Vedi [Riproduzione e code di riproduzione](https://pub.dev/documentation/dart_plex/latest/topics/Playback%20and%20play%20queues-topic.html) per sapere quando una riproduzione viene conteggiata, e per valutazioni, sessioni, cronologia e code di riproduzione sul server.

### Una playlist

```dart
final playlist = await plex.playlists.create(
  title: 'My Mix',
  type: PlexMediaType.audio,
  machineIdentifier: machineId,
  itemRatingKeys: const ['12345', '12346'],
);
```

Vedi [Playlist](https://pub.dev/documentation/dart_plex/latest/topics/Playlists-topic.html) per l'elenco, la modifica delle voci, le smart playlist e l'importazione.

### Una transcodifica da tenere attiva

```dart
final transcode = await plex.streaming.startAudioTranscode(
  ratingKey: track.ratingKey,
  session: sessionId,
  maxAudioBitrateKbps: 128,
);
await plex.streaming.pingUniversal(session: sessionId); // every 30 s while paused
await plex.streaming.stopUniversal(session: sessionId); // when the user leaves
```

Le chiamate restituiscono URL e non scaricano mai l'audio. Vedi [Streaming](https://pub.dev/documentation/dart_plex/latest/topics/Streaming-topic.html) per le transcodifiche video su HLS, DASH o HTTP, il pass per lo streaming remoto, i file diretti, gli URL del transcoder, i testi e la loudness.

### TV in diretta

```dart
final dvrs = await plex.liveTv.dvrs();
await plex.dvrs.tuneChannel(dvrId: dvrId, channel: '2.1');
final rules = await plex.subscriptions.list();
```

Le risposte sono tipizzate (`PlexDvr`, `PlexMediaSubscription`, …). Vedi [TV in diretta](https://pub.dev/documentation/dart_plex/latest/topics/Live%20TV-topic.html) per sessioni, DVR, regole di registrazione, sintonizzatori e guida dei programmi.

### Errori

```dart
try {
  await plex.library.sections();
} on PlexException catch (e) {
  if (e.isPassRequired) showPassNeeded(); // remote video needs a pass
  else if (e.isAuthError) await signInAgain();
  else if (e.isTransient) scheduleRetry(e.retryAfter);
  else showError(e.message);
}
```

Vedi [Errori e paginazione](https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html) per i tipi di errore, i cancel token, la politica di retry e la paginazione. Le [richieste raw](https://pub.dev/documentation/dart_plex/latest/topics/Raw%20requests-topic.html) raggiungono gli endpoint che le sotto-API non coprono.

### Ricerca durante la digitazione

```dart
searchToken?.cancel(); // drop the previous keystroke's request
final token = searchToken = PlexCancelToken();
final hubs = await plex.withCancelToken(token).search.hubs(query: text);
```

Vedi [Ricerca](https://pub.dev/documentation/dart_plex/latest/topics/Search-topic.html) per la ricerca per hub, per sezione, piatta e vocale.

### Eventi in tempo reale

```dart
final frames = await plex.notifications.connectWebSocket();
frames.events().listen((event) {
  if (event is PlexActivityEvent && event.isLibraryScan && event.isEnded) {
    reloadLibrary();
  }
});
```

Vedi [Eventi e download](https://pub.dev/documentation/dart_plex/latest/topics/Events%20and%20downloads-topic.html) per tutti i tipi di evento e per i download su disco.

### Copertine

```dart
final url = plex.images.transcodeUrl(sourcePath: album.thumb!, width: 300, height: 300);
final cacheKey = '${album.ratingKey}@${album.thumbVersion}';
```

Vedi [Immagini e hub](https://pub.dev/documentation/dart_plex/latest/topics/Images%20and%20hubs-topic.html) per le versioni delle copertine, gli sfondi UltraBlur e gli hub della schermata principale.

---

## Documentazione

- [Riferimento API](https://pub.dev/documentation/dart_plex/latest/), con queste guide:
  - [Client e accesso](https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html): il client, le credenziali, lo stack HTTP, i test, l'accesso con JWT e con PIN, Plex Home, la watchlist e la connessione a un server
  - [Server](https://pub.dev/documentation/dart_plex/latest/topics/Server-topic.html): identità, attività, task del butler, impostazioni e amministrazione
  - [Libreria](https://pub.dev/documentation/dart_plex/latest/topics/Library-topic.html): sezioni, elementi, filtri, collezioni, modifica e sonic radio
  - [Playlist](https://pub.dev/documentation/dart_plex/latest/topics/Playlists-topic.html): elenco, creazione e modifica delle playlist, smart playlist e importazione
  - [Ricerca](https://pub.dev/documentation/dart_plex/latest/topics/Search-topic.html): ricerca per hub, per sezione, piatta e vocale
  - [Riproduzione e code di riproduzione](https://pub.dev/documentation/dart_plex/latest/topics/Playback%20and%20play%20queues-topic.html): report della timeline, valutazioni, sessioni, cronologia e code di riproduzione
  - [Streaming](https://pub.dev/documentation/dart_plex/latest/topics/Streaming-topic.html): transcodifiche audio e video, il pass per lo streaming remoto, file diretti, testi e loudness
  - [Immagini e hub](https://pub.dev/documentation/dart_plex/latest/topics/Images%20and%20hubs-topic.html): copertine ridimensionate, chiavi di cache, UltraBlur e hub
  - [TV in diretta](https://pub.dev/documentation/dart_plex/latest/topics/Live%20TV-topic.html): sessioni in diretta, DVR, regole di registrazione, sintonizzatori e guida
  - [Errori e paginazione](https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html): errori tipizzati, annullamento, retry e paginazione
  - [Eventi e download](https://pub.dev/documentation/dart_plex/latest/topics/Events%20and%20downloads-topic.html): notifiche, eventi tipizzati, download e code di download
  - [Richieste raw](https://pub.dev/documentation/dart_plex/latest/topics/Raw%20requests-topic.html): `request()`, `requestBytes()` e `requestStream()`
- [Esempio](https://github.com/ales-drnz/dart_plex/blob/HEAD/example/)
- [CHANGELOG](https://github.com/ales-drnz/dart_plex/blob/HEAD/CHANGELOG.md) e [MIGRATION](https://github.com/ales-drnz/dart_plex/blob/HEAD/MIGRATION.md)

## Contesto del progetto

Ho scritto i modelli tipizzati, le sotto-API e il trasporto con Claude Code.

Plex è un marchio di Plex, Inc. dart_plex non è affiliato a Plex, Inc.

---

*Sviluppato da Alessandro Di Ronza*
