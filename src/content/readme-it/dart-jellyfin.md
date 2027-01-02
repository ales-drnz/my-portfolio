---
source: 6001c2a48420
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/banner.svg" width="100%" alt="dart_jellyfin. Client Jellyfin per Dart e Flutter."></picture>

Un client Jellyfin tipizzato in Dart puro. Copre librerie, playlist, testi, streaming, report di riproduzione, controllo remoto e SyncPlay, e gira su ogni piattaforma, web compreso. Costruisce gli URL degli stream e lascia la riproduzione al tuo motore audio, come [mpv_audio_kit](https://pub.dev/packages/mpv_audio_kit).

<p><a href="#documentazione"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/link_guides.svg" width="114" alt="Guide"></picture></a><a href="https://pub.dev/documentation/dart_jellyfin/latest/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/link_api.svg" width="160" alt="Riferimento API"></picture></a><a href="https://pub.dev/packages/dart_jellyfin/changelog"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

```sh
dart pub add dart_jellyfin
```

```dart
final tracks = await jellyfin.items.list(
  includeItemTypes: [.audio],
  limit: 50,
);
final (url, _) = jellyfin.audio.directStreamUrl(itemId: tracks.items.first.id);
```

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Password o Quick Connect</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/feature_1.svg" width="100%" alt="Due modi per ottenere una sessione: authenticateByName con nome utente e password, o Quick Connect, con un codice da mostrare, uno stato da controllare finché un altro dispositivo approva, e il token. Entrambi finiscono in setSession"></picture></p>
<p><code>authenticateByName</code>, o un codice Quick Connect che l'utente approva su un dispositivo già connesso.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> Query tipizzate</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/feature_2.svg" width="100%" alt="items.list accetta tipi, filtri, chiavi di ordinamento e campi tipizzati, con 37 tipi, 9 filtri, 30 chiavi di ordinamento e 49 campi tra cui scegliere, e dà un JellyfinQueryResult di JellyfinItem"></picture></p>
<p><code>items.list</code> accetta costanti per tipi, filtri, chiavi di ordinamento e campi, e restituisce una pagina di <code>JellyfinItem</code>.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Diretto, transcodificato o HLS</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/feature_3.svg" width="100%" alt="Quattro chiamate che costruiscono un URL: directStreamUrl per il file originale, transcodedStreamUrl con il codec che chiedi, universalStreamUrl dove decide il server, e audioMasterUrl per HLS"></picture></p>
<p>Ogni chiamata costruisce un URL per il tuo player: il file originale, un codec scelto da te, o quello che decide il server.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> Testi per riga o per parola</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/feature_4.svg" width="100%" alt="Una forma d'onda da 12 a 13,1 secondi con le parole sotto: Hello fino a 12.40, world fino a 13.10, e la testina di riproduzione in mezzo. La stessa riga esportata come LRC enhanced, con un tempo per ogni parola, e come LRC"></picture></p>
<p><code>audio.lyrics</code> dà il tempo di ogni riga, e di ogni parola quando è disponibile, con esportazione in LRC.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> Report di riproduzione</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/feature_5.svg" width="100%" alt="La posizione di un brano in un minuto con una pausa da 24 a 36 secondi. I report sono punti sulla linea: start a 0, progress ogni dieci secondi e subito alla pausa e alla ripresa, stopped a 60"></picture></p>
<p><code>start</code>, <code>progress</code> e <code>stopped</code> dicono al server cosa suona e a che punto, per la sessione attiva e il punto di ripresa.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> SyncPlay e controllo remoto</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/feature_6.svg" width="100%" alt="Un comando SyncPlay lascia il server a emittedAt e raggiunge tre dispositivi in tempi diversi. Ognuno aspetta, e tutti partono a when, sull'orologio del server. sessions.play e sendPlaystateCommand controllano un singolo dispositivo"></picture></p>
<p>I membri di un gruppo agiscono allo stesso istante del server. <code>sessions</code> riproduce su un altro dispositivo, o lo controlla.</p>
</td>
</tr>
</table>

---

## Installazione

```yaml
dependencies:
  dart_jellyfin: ^0.6.1
```

Richiede Dart 3.10 o successivo, e un server Jellyfin dalla 12.0 in poi. Non ha codice nativo. Android richiede il permesso `INTERNET`, iOS `NSLocalNetworkUsageDescription` in `Info.plist`, e macOS l'entitlement `com.apple.security.network.client`. Un'app Android con target SDK 37 chiede all'utente anche `ACCESS_LOCAL_NETWORK`, come spiega [Client and sign-in](https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html).

---

## Per iniziare

```dart
final jellyfin = JellyfinClient(
  baseUrl: 'https://jellyfin.example.com',
  credentials: const JellyfinCredentials(
    client: 'MyApp',
    device: 'iPhone',
    deviceId: 'PUT-YOUR-UUID-HERE', // stable per install
    version: '1.0.0',
  ),
);
final auth = await jellyfin.user.authenticateByName(
  username: 'me',
  password: 'secret',
);
jellyfin.setSession(token: auth.accessToken, userId: auth.user.id);

final views = await jellyfin.library.userViews();
print(views.map((view) => view.name));

jellyfin.close(); // when you are done with the server
```

Il client non salva nulla. Conserva il token e l'id dell'utente in un posto sicuro, e ridaglieli quando l'app si riavvia:

```dart
jellyfin.setSession(token: savedToken, userId: savedUserId);
```

Il client contiene la tua app, il server e l'utente. Ogni parte del server è un suo gruppo, come `jellyfin.items` o `jellyfin.audio`.

---

## Usare il client

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_key.svg" width="28" align="absmiddle" alt=""></picture> Quick Connect

```dart
final init = await jellyfin.quickConnect.initiate();
showCode(init.code); // the user enters it on a device already signed in

while (!(await jellyfin.quickConnect.state(secret: init.secret)).authenticated) {
  await Future<void>.delayed(const Duration(seconds: 2));
}
final auth =
    await jellyfin.user.authenticateWithQuickConnect(secret: init.secret);
jellyfin.setSession(token: auth.accessToken, userId: auth.user.id);
```

Vedi [Client and sign-in](https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html) per la sessione e per usare un tuo client HTTP.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_library_music.svg" width="28" align="absmiddle" alt=""></picture> Sfogliare una libreria

```dart
final page = await jellyfin.items.list(
  parentId: music.id,
  includeItemTypes: const [JellyfinItemKind.musicAlbum],
  sortBy: const [JellyfinSortField.sortName],
  limit: 50,
);
print('${page.items.length} of ${page.totalRecordCount}');
```

Vedi [Library](https://pub.dev/documentation/dart_jellyfin/latest/topics/Library-topic.html) per i filtri tipizzati, e per artisti, generi e collezioni.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_play_arrow.svg" width="28" align="absmiddle" alt=""></picture> Riprodurre un brano in streaming

```dart
final url = jellyfin.audio.universalStreamUrl(
  itemId: track.id,
  maxStreamingBitrate: 320000,
  audioCodec: 'aac',
  playSessionId: sessionId, // one per playback
);
```

L'URL contiene il token, quindi al motore non serve nessun header. Tienilo fuori dai tuoi log. Vedi [Audio streaming and HLS](https://pub.dev/documentation/dart_jellyfin/latest/topics/Audio%20streaming%20and%20HLS-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_history.svg" width="28" align="absmiddle" alt=""></picture> Segnalare una riproduzione

```dart
await jellyfin.playback.start(itemId: track.id, playSessionId: sessionId);

await jellyfin.playback.progress(
  itemId: track.id,
  position: player.position,
  isPaused: !player.isPlaying,
  playSessionId: sessionId,
);
```

Invia `progress()` circa ogni 10 secondi e a ogni cambio di stato, e `stopped()` alla fine. Vedi [Playback negotiation and reporting](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playback%20negotiation%20and%20reporting-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_lyrics.svg" width="28" align="absmiddle" alt=""></picture> Testi

```dart
final lyrics = await jellyfin.audio.lyrics(itemId: track.id);
if (lyrics != null && lyrics.isSynced) print(lyrics.toLrc());
```

`toLrc(enhanced: true)` scrive anche il tempo di ogni parola. Vedi [Search and lyrics](https://pub.dev/documentation/dart_jellyfin/latest/topics/Search%20and%20lyrics-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_bolt.svg" width="28" align="absmiddle" alt=""></picture> Eventi in tempo reale

```dart
final messages = await jellyfin.notifications.connect();
messages.events().listen((event) {
  if (event case JellyfinUserDataChangedEvent(:final changes)) refresh(changes);
}, onError: (Object e) {}, onDone: showOffline); // the connection is closed
```

Vedi [Events and downloads](https://pub.dev/documentation/dart_jellyfin/latest/topics/Events%20and%20downloads-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/title_cancel.svg" width="28" align="absmiddle" alt=""></picture> Errori e annullamento

```dart
final token = JellyfinCancelToken();
try {
  await jellyfin.withCancelToken(token).items.list(parentId: music.id);
} on JellyfinException catch (e) {
  if (e.isCancelled) return;
  if (e.isSessionRefused) return signInAgain();
  if (e.isTransient) return tryLater(e.retryAfter);
  rethrow;
}
```

I retry sono disattivati di default, e una `JellyfinRetryPolicy` li attiva. Vedi [Errors and paging](https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html).

---

## Come funziona

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/architecture.svg" width="100%" alt="JellyfinClient invia ogni richiesta tramite un'unica connessione: unisce le richieste uguali, riprova se glielo permetti, invia. Le risposte da 50 KB in su diventano modelli tipizzati su un isolate in background, quelle più piccole sul tuo. Gli eventi arrivano su un WebSocket a parte"></picture>

Le risposte da 50 KB in su vengono decodificate e trasformate in oggetti su un isolate in background. Sul web, che non ha isolate, il lavoro si svolge sul posto.

---

## Limiti

- Niente riproduzione e niente cache: il client restituisce URL e risposte tipizzate.
- `downloadToFile()`, in `io.dart`, non è disponibile sul web. Vedi [In a browser](https://pub.dev/documentation/dart_jellyfin/latest/topics/In%20a%20browser-topic.html).

---

## Documentazione

Le guide:

- [Client and sign-in](https://pub.dev/documentation/dart_jellyfin/latest/topics/Client%20and%20sign-in-topic.html): creazione del client, credenziali, sessione, stack HTTP, password, Quick Connect e utenti
- [System](https://pub.dev/documentation/dart_jellyfin/latest/topics/System-topic.html): informazioni sul server, conteggi, orologio, amministrazione e localizzazione
- [Library](https://pub.dev/documentation/dart_jellyfin/latest/topics/Library-topic.html): librerie, elementi, tipi, campi e filtri tipizzati, artisti, generi, persone, facet, collezioni e canali
- [Playlists](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playlists-topic.html): creazione, modifica, riordino e condivisione delle playlist
- [Search and lyrics](https://pub.dev/documentation/dart_jellyfin/latest/topics/Search%20and%20lyrics-topic.html): ricerca, suggerimenti, instant mix e testi
- [Audio streaming and HLS](https://pub.dev/documentation/dart_jellyfin/latest/topics/Audio%20streaming%20and%20HLS-topic.html): URL universali, diretti e transcodificati, e le playlist HLS
- [Playback negotiation and reporting](https://pub.dev/documentation/dart_jellyfin/latest/topics/Playback%20negotiation%20and%20reporting-topic.html): informazioni di riproduzione, profili dei dispositivi, stream in diretta, test del bitrate e report di riproduzione
- [Sessions and SyncPlay](https://pub.dev/documentation/dart_jellyfin/latest/topics/Sessions%20and%20SyncPlay-topic.html): sessioni, dispositivi per il cast, controllo remoto e gruppi SyncPlay
- [User data and images](https://pub.dev/documentation/dart_jellyfin/latest/topics/User%20data%20and%20images-topic.html): preferiti, stato di riproduzione, valutazioni, immagini e preferenze di visualizzazione
- [Video and subtitles](https://pub.dev/documentation/dart_jellyfin/latest/topics/Video%20and%20subtitles-topic.html): URL video, riproduzione diretta o transcodifica, sottotitoli, trickplay e segmenti multimediali
- [TV, movies and live TV](https://pub.dev/documentation/dart_jellyfin/latest/topics/TV,%20movies%20and%20live%20TV-topic.html): stagioni, episodi, prossimi da vedere, consigli, trailer, canali, registrazioni e timer
- [Errors and paging](https://pub.dev/documentation/dart_jellyfin/latest/topics/Errors%20and%20paging-topic.html): eccezioni, classificazione degli errori, annullamento, retry e paginazione
- [Events and downloads](https://pub.dev/documentation/dart_jellyfin/latest/topics/Events%20and%20downloads-topic.html): notifiche, eventi tipizzati e download su file
- [In a browser](https://pub.dev/documentation/dart_jellyfin/latest/topics/In%20a%20browser-topic.html): CORS, errori, reindirizzamenti e salvataggio di file sul web
- [Raw requests](https://pub.dev/documentation/dart_jellyfin/latest/topics/Raw%20requests-topic.html): `request()`, `requestBytes()` e `requestStream()`

E inoltre:

- [Riferimento API](https://pub.dev/documentation/dart_jellyfin/latest/): ogni classe e metodo
- [Esempio](https://pub.dev/packages/dart_jellyfin/example)
- [CHANGELOG](https://pub.dev/packages/dart_jellyfin/changelog) e [MIGRATION](https://github.com/ales-drnz/dart_jellyfin/blob/main/MIGRATION.md)

---

## L'ecosistema

I quattro pacchetti hanno lo stesso stile e funzionano anche da soli. Insieme portano un brano da un server all'altoparlante.

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/ecosystem.svg" width="100%" alt="dart_jellyfin e dart_plex danno gli URL della musica su un server Jellyfin o Plex, dart_smb2 i file su un NAS o un PC. mpv_audio_kit li riproduce su telefoni, computer, TV, smartwatch e web"></picture>

---

## Storico delle stelle

<a href="https://star-history.com/#ales-drnz/mpv_audio_kit&ales-drnz/dart_smb2&ales-drnz/dart_jellyfin&ales-drnz/dart_plex&Date"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/stars.svg" width="100%" alt="Stelle su GitHub al 02-01-2027: mpv_audio_kit 50, dart_smb2 10, dart_jellyfin 2, dart_plex 1"></picture></a>

---

## Licenza

BSD-3-Clause.

Jellyfin è un marchio del progetto Jellyfin. dart_jellyfin non è affiliato al progetto.

Se questi pacchetti ti sono utili, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_jellyfin/main/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
