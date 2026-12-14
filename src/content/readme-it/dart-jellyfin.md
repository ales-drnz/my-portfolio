---
source: b7187528ed1b
subtitle: "Client Jellyfin per Flutter e Dart."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/dart_jellyfin.png" width="70" alt="logo"></td>
<td valign="middle"><code>dart_jellyfin</code> è un client Dart per Jellyfin 12.4, compatibile con i server dalla 12.0 in poi. Copre librerie, playlist, streaming, testi, reporting della riproduzione, controllo remoto e ricerca tramite oggetti Dart tipizzati, e gestisce la sessione al posto tuo.</td>
</tr>
</table>

---

## Funzionalità

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/package.png" width="32"></td>
<td valign="middle" width="45%"><b>Dart puro</b><br>nessun plugin nativo e nessuna dipendenza da Flutter. La libreria principale gira anche sul web; solo <code>downloadToFile()</code> in <code>io.dart</code> richiede <code>dart:io</code>.</td>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/shield-check.png" width="32"></td>
<td valign="middle" width="45%"><b>Modelli tipizzati</b><br>ogni risposta è un oggetto Dart tipizzato, con una mappa <code>raw</code> su richiesta, e tipi di elemento, campi, chiavi di ordinamento e filtri sono <a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Library-topic.html">valori tipizzati</a>.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/key-round.png" width="32"></td>
<td valign="middle"><b>Entrambi i flussi di accesso</b><br><a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html">nome utente e password</a>, e <a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html">Quick Connect</a> con un codice approvato su un altro dispositivo.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/wrench.png" width="32"></td>
<td valign="middle"><b>Header di autorizzazione</b><br>l'header <code>MediaBrowser</code> con client, dispositivo, versione e token, ricostruito quando il token cambia (vedi <a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html">Client e accesso</a>).</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/layers.png" width="32"></td>
<td valign="middle"><b>Un solo client</b><br>un <code>JellyfinClient</code> contiene identità, server, token e utente, e ogni sotto-API passa da lì.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/file-code.png" width="32"></td>
<td valign="middle"><b>Segue il documento OpenAPI</b><br>route, nomi dei parametri e maiuscole/minuscole corrispondono al contratto su <a href="https://api.jellyfin.org">api.jellyfin.org</a>.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/music.png" width="32"></td>
<td valign="middle"><b>Testi sincronizzati</b><br><a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Search%20and%20lyrics-topic.html"><code>JellyfinLyrics</code></a> con i tempi di righe e parole, convertibili in LRC o LRC esteso con <code>toLrc()</code>.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/audio-lines.png" width="32"></td>
<td valign="middle"><b>Streaming audio</b><br><a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Audio%20streaming%20and%20HLS-topic.html">builder di URL</a> per la scelta del server tra riproduzione diretta e transcodifica, il file originale, un file transcodificato e HLS.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/triangle-alert.png" width="32"></td>
<td valign="middle"><b>Errori tipizzati</b><br>ogni errore è una <a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html"><code>JellyfinException</code></a> con un tipo su cui fare branching: autenticazione, non trovato, timeout, connessione, annullato.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/terminal.png" width="32"></td>
<td valign="middle"><b>Via d'uscita</b><br><a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Raw%20requests-topic.html"><code>request()</code>, <code>requestBytes()</code> e <code>requestStream()</code></a> per le route che le sotto-API non coprono.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/globe.png" width="32"></td>
<td valign="middle"><b>Qualsiasi stack HTTP</b><br>basato su <code>package:http</code>: <a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html">qualsiasi <code>http.Client</code></a>, come un <code>CupertinoClient</code> o un <code>CronetClient</code> per HTTP/2 e il proxy di sistema, o un <code>MockClient</code> nei test.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/cpu.png" width="32"></td>
<td valign="middle"><b>Fuori dall'isolate chiamante</b><br>le risposte grandi vengono decompresse, decodificate e parsate su un isolate in background, così l'interfaccia non perde frame.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/zap.png" width="32"></td>
<td valign="middle"><b>Annullamento e retry</b><br><a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html"><code>withCancelToken()</code></a> rende annullabile ogni chiamata di una vista, e una <a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html"><code>JellyfinRetryPolicy</code></a> ripete le richieste idempotenti dopo errori temporanei.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/download.png" width="32"></td>
<td valign="middle"><b>Download in streaming</b><br><a href="https://pub.dev/documentation/dart_jellyfin/latest/topics/Events%20and%20downloads-topic.html"><code>downloadToFile()</code></a> scrive il contenuto su disco man mano che arriva, con l'avanzamento, e non lascia mai un file parziale.</td>
</tr>
</table>

---

## Per iniziare

```yaml
dependencies:
  dart_jellyfin: ^0.5.0
```

Il pacchetto richiede Dart 3.10 o successivo e un server Jellyfin dalla 12.0 in poi.

### Riprodurre una traccia in streaming

```dart
import 'package:dart_jellyfin/dart_jellyfin.dart';

Future<void> main() async {
  final jellyfin = JellyfinClient(
    baseUrl: 'https://jellyfin.example.com',
    credentials: const JellyfinCredentials(
      client: 'MyApp',
      device: 'iPhone',
      deviceId: 'PUT-YOUR-UUID-HERE', // stable per install
      version: '1.0.0',
    ),
  );

  // Sign in.
  final auth = await jellyfin.user.authenticateByName(
    username: 'me',
    password: 'hunter2',
  );
  jellyfin.setSession(token: auth.accessToken, userId: auth.user.id);

  // Find the music library and list its albums.
  final views = await jellyfin.library.userViews();
  final music = views.firstWhere((v) => v.isMusic);
  final albums = await jellyfin.items.list(
    parentId: music.id,
    includeItemTypes: const [JellyfinItemKind.musicAlbum],
    sortBy: const [JellyfinSortField.sortName],
    limit: 50,
  );

  // List the first album's tracks and build a stream URL for one.
  final tracks = await jellyfin.items.list(
    parentId: albums.items.first.id,
    includeItemTypes: const [JellyfinItemKind.audio],
  );
  final url = jellyfin.audio.universalStreamUrl(
    itemId: tracks.items.first.id,
    maxStreamingBitrate: 320000,
    audioCodec: 'aac',
    playSessionId: 'my-session-uuid',
  );
  print(url); // hand it to your audio engine

  // Release the HTTP client when the app is done with the server.
  jellyfin.close();
}
```

### Come funziona

`JellyfinClient` contiene l'identità della tua app, il server, il token e l'utente. Ogni parte dell'API di Jellyfin è una sotto-API del client (`jellyfin.items`, `jellyfin.playlists`, `jellyfin.audio` e così via), e ogni chiamata passa da un'unica connessione, lo stesso trasporto usato da `dart_plex`. Id, nomi e chiavi sono sempre parametri con nome.

<img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/diagrams/architecture.png" width="100%" alt="Architettura: il tuo codice chiama JellyfinClient; JellyfinConnection invia le richieste tramite un http.Client e converte le risposte grandi in modelli tipizzati su un isolate in background">

---

## Usare il client

### Accesso con Quick Connect

```dart
final init = await jellyfin.quickConnect.initiate();
print('Enter ${init.code} in Jellyfin, under Settings, Quick Connect');

while (!(await jellyfin.quickConnect.state(secret: init.secret)).authenticated) {
  await Future<void>.delayed(const Duration(seconds: 2));
}

final auth = await jellyfin.user.authenticateWithQuickConnect(secret: init.secret);
jellyfin.setSession(token: auth.accessToken, userId: auth.user.id);
```

Vedi [Client e accesso](https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html) per le credenziali, la sessione, lo stack HTTP e gli utenti.

### Sfogliare una libreria

```dart
final page = await jellyfin.items.list(
  parentId: music.id,
  includeItemTypes: const [JellyfinItemKind.musicAlbum],
  sortBy: const [JellyfinSortField.sortName],
  fields: JellyfinItemsApi.browseFields,
  limit: 50,
);
print('${page.items.length} of ${page.totalRecordCount}');
```

Vedi [Libreria](https://pub.dev/documentation/dart_jellyfin/latest/topics/Library-topic.html) per tipi, campi e filtri tipizzati, e per artisti, generi, persone e collezioni.

### Streaming e reporting di una traccia

```dart
final url = jellyfin.audio.universalStreamUrl(
  itemId: track.id,
  maxStreamingBitrate: 320000,
  audioCodec: 'aac',
  playSessionId: 'my-uuid',
);
await jellyfin.playback.start(itemId: track.id, playSessionId: 'my-uuid');
```

Vedi [Streaming audio e HLS](https://pub.dev/documentation/dart_jellyfin/latest/topics/Audio%20streaming%20and%20HLS-topic.html) per gli URL diretti, transcodificati e HLS, e [Negoziazione e reporting della riproduzione](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playback%20negotiation%20and%20reporting-topic.html) per i profili dei dispositivi e i report di avanzamento.

### Una playlist

```dart
final playlist = await jellyfin.playlists.create(
  name: 'My Mix',
  mediaType: 'Audio',
  itemIds: const ['12345', '12346'],
);
await jellyfin.playlists.addItems(playlistId: playlist.id, itemIds: const ['99999']);
```

Vedi [Playlist](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playlists-topic.html) per gli id delle voci, lo spostamento e la rimozione delle voci, la rinomina e la condivisione.

### Testi

```dart
final lyrics = await jellyfin.audio.lyrics(itemId: track.id);
if (lyrics != null && lyrics.isSynced) {
  print(lyrics.toLrc());
}
```

Vedi [Ricerca e testi](https://pub.dev/documentation/dart_jellyfin/latest/topics/Search%20and%20lyrics-topic.html) per i tempi delle parole, il caricamento, i testi remoti, la ricerca e gli instant mix.

### Copertine

```dart
final url = jellyfin.images.url(
  itemId: track.artworkItemId ?? track.id,
  tag: track.artworkVersion,
  maxWidth: 512,
  maxHeight: 512,
);
```

Vedi [Dati utente e immagini](https://pub.dev/documentation/dart_jellyfin/latest/topics/User%20data%20and%20images-topic.html) per il ridimensionamento, i formati, i preferiti e le preferenze di visualizzazione.

### Errori e annullamento

```dart
final token = JellyfinCancelToken();
try {
  await jellyfin.withCancelToken(token).items.list(parentId: music.id);
} on JellyfinException catch (e) {
  if (e.isCancelled) return;
  if (e.isAuthError) await signInAgain();
}
```

Vedi [Errori e paginazione](https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html) per tutti i tipi di errore, i retry e la paginazione.

### Eventi

```dart
final socket = await jellyfin.notifications.connect();
socket.events().listen((event) {
  if (event case JellyfinUserDataChangedEvent(:final changes)) {
    print('${changes.length} items changed');
  }
});
```

Vedi [Eventi e download](https://pub.dev/documentation/dart_jellyfin/latest/topics/Events%20and%20downloads-topic.html) per tutti gli eventi e i download su disco. Le [richieste raw](https://pub.dev/documentation/dart_jellyfin/latest/topics/Raw%20requests-topic.html) raggiungono le route che le sotto-API non coprono.

---

## Documentazione

- [Riferimento API](https://pub.dev/documentation/dart_jellyfin/latest/), con queste guide:
  - [Client e accesso](https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html): creazione del client, credenziali, sessione, stack HTTP, password, Quick Connect e utenti
  - [Sistema](https://pub.dev/documentation/dart_jellyfin/latest/topics/System-topic.html): informazioni sul server, conteggi, orologio, amministrazione e localizzazione
  - [Libreria](https://pub.dev/documentation/dart_jellyfin/latest/topics/Library-topic.html): librerie, elementi, tipi, campi e filtri tipizzati, artisti, generi, persone, facet, collezioni e canali
  - [Playlist](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playlists-topic.html): creazione, modifica, riordino e condivisione delle playlist
  - [Ricerca e testi](https://pub.dev/documentation/dart_jellyfin/latest/topics/Search%20and%20lyrics-topic.html): suggerimenti di ricerca, proposte, instant mix e testi
  - [Streaming audio e HLS](https://pub.dev/documentation/dart_jellyfin/latest/topics/Audio%20streaming%20and%20HLS-topic.html): URL universali, diretti e transcodificati, e le playlist HLS
  - [Negoziazione e reporting della riproduzione](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playback%20negotiation%20and%20reporting-topic.html): informazioni di riproduzione, profili dei dispositivi, live stream, test del bitrate e report di riproduzione
  - [Sessioni e SyncPlay](https://pub.dev/documentation/dart_jellyfin/latest/topics/Sessions%20and%20SyncPlay-topic.html): sessioni, dispositivi di destinazione per il cast, controllo remoto e gruppi SyncPlay
  - [Dati utente e immagini](https://pub.dev/documentation/dart_jellyfin/latest/topics/User%20data%20and%20images-topic.html): preferiti, stato di riproduzione, valutazioni, immagini e preferenze di visualizzazione
  - [Video e sottotitoli](https://pub.dev/documentation/dart_jellyfin/latest/topics/Video%20and%20subtitles-topic.html): URL video, riproduzione diretta o transcodifica, sottotitoli, trickplay e segmenti multimediali
  - [Serie TV, film e TV in diretta](https://pub.dev/documentation/dart_jellyfin/latest/topics/TV,%20movies%20and%20live%20TV-topic.html): stagioni, episodi, prossimi episodi, consigli, trailer, canali, registrazioni e timer
  - [Errori e paginazione](https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html): eccezioni, classificazione degli errori, annullamento, retry e paginazione
  - [Eventi e download](https://pub.dev/documentation/dart_jellyfin/latest/topics/Events%20and%20downloads-topic.html): notifiche, eventi tipizzati e download su file
  - [Richieste raw](https://pub.dev/documentation/dart_jellyfin/latest/topics/Raw%20requests-topic.html): `request()`, `requestBytes()` e `requestStream()`
- [Esempio](https://github.com/ales-drnz/dart_jellyfin/blob/HEAD/example/)
- [CHANGELOG](https://github.com/ales-drnz/dart_jellyfin/blob/HEAD/CHANGELOG.md) e [MIGRATION](https://github.com/ales-drnz/dart_jellyfin/blob/HEAD/MIGRATION.md)

## Contesto del progetto

Ho scritto i modelli tipizzati, le sotto-API e il trasporto con Claude Code.

Jellyfin è un marchio del progetto Jellyfin. dart_jellyfin non è affiliato al progetto.

---

*Sviluppato da Alessandro Di Ronza*
