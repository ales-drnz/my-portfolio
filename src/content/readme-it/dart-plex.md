---
source: 7489b0c99cd1
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/banner.svg" width="100%" alt="dart_plex. Client Plex Media Server per Dart e Flutter."></picture>

Un client tipizzato per Plex Media Server e plex.tv, in Dart puro. Copre accesso, rilevamento dei server, librerie, playlist, streaming, report di riproduzione e TV in diretta, e gira su ogni piattaforma, web compreso. Costruisce gli URL degli stream e lascia la riproduzione al tuo motore audio, come [mpv_audio_kit](https://pub.dev/packages/mpv_audio_kit).

<p><a href="#documentazione"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/link_guides.svg" width="114" alt="Guide"></picture></a><a href="https://pub.dev/documentation/dart_plex/latest/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/link_api.svg" width="160" alt="Riferimento API"></picture></a><a href="https://pub.dev/packages/dart_plex/changelog"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

```sh
dart pub add dart_plex
```

```dart
await plex.connectToResource(server);
final albums = await plex.library.allByType(sectionId: '1', type: .album);
```

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Accesso con PIN e chiave del dispositivo</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/feature_1.svg" width="100%" alt="Le quattro chiamate dell'accesso con PIN: createJwtPin con una chiave Ed25519, authAppUrl per il browser, pollJwtPin una volta al secondo, useJwt. Il token dura sette giorni e viene rinnovato nell'ultimo"></picture></p>
<p>L'utente approva un PIN su plex.tv. <code>useJwt</code> rinnova il token di 7 giorni con la tua chiave Ed25519, senza un nuovo accesso.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> L'indirizzo migliore di un server</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/feature_2.svg" width="100%" alt="Barre temporali per quattro indirizzi di un server provati insieme: il relay risponde a 120 ms, poi un'attesa altrettanto lunga lascia rispondere uno migliore. A 240 ms viene scelto l'indirizzo https remoto, di rango 4"></picture></p>
<p><code>findConnection</code> interroga insieme gli indirizzi locali, remoti e relay, e prende il migliore in classifica tra quelli che rispondono.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Filtri sul server</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/feature_3.svg" width="100%" alt="Tre filtri tipizzati e cosa invia ognuno: genre=6, year&gt;&gt;=2009, unwatched=1, in un'unica richiesta GET alla sezione"></picture></p>
<p>Un <code>PlexFilter</code> diventa parte della query, con sei operatori, così tornano solo gli elementi corrispondenti.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> File diretto, HLS o DASH</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/feature_4.svg" width="100%" alt="Cosa dà ogni protocollo per l'audio e per il video: HLS start.m3u8, DASH start.mpd, HTTP start.mkv solo per il video. directFileUrl dà il file originale"></picture></p>
<p><code>startAudioTranscode</code> e <code>startVideoTranscode</code> danno un URL per il tuo player. <code>directFileUrl</code> dà il file sul server.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> Report di riproduzione</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/feature_5.svg" width="100%" alt="La posizione di un brano di 60 secondi, segnalata ogni 10 secondi, con una soglia a metà. Se si ferma a metà o oltre, la riproduzione conta: viewCount aumenta, lastViewedAt viene impostato e la cronologia ha una nuova voce"></picture></p>
<p><code>playback.timeline</code> dice al server cosa suona, che così conta la riproduzione. Le code di riproduzione stanno sul server.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Eventi in tempo reale</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/feature_6.svg" width="100%" alt="Cinque tipi di notifica e la classe che ognuno diventa: PlexPlaySessionEvent, PlexLibraryItemEvent, PlexActivityEvent, PlexStatusEvent e PlexUnknownEvent"></picture></p>
<p>Il server invia stati di riproduzione, modifiche alla libreria e attività, che arrivano come <code>PlexEvent</code>, una classe sealed.</p>
</td>
</tr>
</table>

---

## Installazione

```yaml
dependencies:
  dart_plex: ^0.6.0
```

Richiede Dart 3.10 o successivo. Testato con Plex Media Server 1.43.2 e 1.43.6. Non ha codice nativo. Android richiede il permesso `INTERNET`, iOS `NSLocalNetworkUsageDescription` in `Info.plist`, e macOS l'entitlement `com.apple.security.network.client`. Un'app Android con target SDK 37 chiede all'utente anche `ACCESS_LOCAL_NETWORK`, come spiega [Client and sign-in](https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html).

---

## Per iniziare

```dart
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

// The user approves the PIN in a browser. Keep the key: it signs the renewals.
final key = await PlexDeviceKey.generate();
var pin = await plex.account.createJwtPin(key: key);
openBrowser(plex.account.authAppUrl(pin));
while (!pin.isAuthenticated) {
  await Future<void>.delayed(const Duration(seconds: 1));
  pin = await plex.account.pollJwtPin(id: pin.id, key: key);
}
final session = PlexJwtSession(
  key: key,
  token: PlexJwt.parse(pin.authToken!),
  onChanged: saveSession, // called with every new token
);
await saveSession(session);
await plex.useJwt(session);

final servers = await plex.account.fetchResources();
if (servers.isEmpty) return; // this account reaches no server
final server = servers.firstWhere(
  (s) => s.owned,
  orElse: () => servers.first, // shared by somebody else
);
await plex.connectToResource(server);

print((await plex.library.sections()).map((section) => section.title));
```

Il client non salva nulla. In `saveSession`, conserva `session.toJson()` in un posto sicuro, e ridaglielo quando l'app si riavvia:

```dart
await plex.useJwt(
  await PlexJwtSession.fromJson(savedSession, onChanged: saveSession),
);
```

Il client contiene la tua app, il server e il token. Ogni parte di Plex è un suo gruppo, come `plex.library` o `plex.streaming`.

`connectToResource` prova insieme tutti gli indirizzi del server e tiene il migliore tra quelli che rispondono. Vedi [Client and sign-in](https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html).

---

## Usare il client

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/title_library_music.svg" width="28" align="absmiddle" alt=""></picture> Sfogliare una libreria

```dart
final page = await plex.library.allByType(
  sectionId: music.id,
  type: PlexMetadataType.album,
  filters: [PlexFilter.genre(6), PlexFilter.yearAfter(2009)],
  sort: PlexSort.addedAt.desc,
);
print('${page.items.length} of ${page.totalSize}');
```

Vedi [Library](https://pub.dev/documentation/dart_plex/latest/topics/Library-topic.html) per sezioni, collezioni, modifica e sonic radio.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/title_play_arrow.svg" width="28" align="absmiddle" alt=""></picture> Riprodurre un brano in streaming

```dart
final transcode = await plex.streaming.startAudioTranscode(
  ratingKey: track.ratingKey,
  session: sessionId, // one per playback
  maxAudioBitrateKbps: 192,
);
print(transcode.url); // hand it to your audio engine
```

`directFileUrl()` dà il file originale, e con `download: false` un URL per riprodurlo. Mentre una transcodifica è in pausa, `pingUniversal()` ogni 30 secondi la tiene attiva. Vedi [Streaming](https://pub.dev/documentation/dart_plex/latest/topics/Streaming-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/title_history.svg" width="28" align="absmiddle" alt=""></picture> Segnalare una riproduzione

```dart
await plex.playback.timeline(
  ratingKey: track.ratingKey,
  playState: PlexPlayState.playing,
  timeMs: 42000,
  durationMs: track.durationMs!,
);
```

Invialo a ogni cambio di stato e ogni 10 secondi durante la riproduzione. Vedi [Playback and play queues](https://pub.dev/documentation/dart_plex/latest/topics/Playback%20and%20play%20queues-topic.html) per sapere quando una riproduzione conta.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/title_playlist_play.svg" width="28" align="absmiddle" alt=""></picture> Playlist

```dart
final machineId = (await plex.server.identity()).machineIdentifier;
final playlist = await plex.playlists.create(
  title: 'My Mix',
  type: PlexMediaType.audio,
  machineIdentifier: machineId,
  itemRatingKeys: const ['12345', '12346'],
);
```

Vedi [Playlists](https://pub.dev/documentation/dart_plex/latest/topics/Playlists-topic.html) per la modifica, le smart playlist e l'importazione.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/title_bolt.svg" width="28" align="absmiddle" alt=""></picture> Eventi in tempo reale

```dart
final events = plex.notifications.connectEventSource().events();
events.listen((event) {
  if (event is PlexActivityEvent && event.isLibraryScan && event.isEnded) {
    reloadLibrary();
  }
}, onError: (Object e) {}, onDone: showOffline); // the connection is closed
```

Vedi [Events and downloads](https://pub.dev/documentation/dart_plex/latest/topics/Events%20and%20downloads-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/title_error.svg" width="28" align="absmiddle" alt=""></picture> Errori

```dart
try {
  await plex.library.sections();
} on PlexException catch (e) {
  if (e.isSessionRefused) return signInAgain();
  if (e.isTransient) return tryLater(e.retryAfter);
  rethrow;
}
```

I retry sono disattivati di default, e una `PlexRetryPolicy` li attiva. Vedi [Errors and paging](https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html).

---

## Come funziona

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/architecture.svg" width="100%" alt="PlexClient invia ogni richiesta tramite un'unica connessione: unisce le richieste uguali, riprova se glielo permetti, rinnova il token, invia. Le risposte da 50 KB in su diventano modelli tipizzati su un isolate in background, quelle più piccole sul tuo. Gli eventi arrivano su una connessione a parte"></picture>

Le risposte da 50 KB in su vengono decodificate e trasformate in oggetti su un isolate in background. Sul web, che non ha isolate, il lavoro si svolge sul posto.

---

## Limiti

- Niente riproduzione e niente cache: il client restituisce URL e risposte tipizzate.
- La TV in diretta non è stata testata con un sintonizzatore reale, e il telecomando solo con un player simulato.
- Le funzioni per i file in `io.dart` non sono disponibili sul web. Vedi [In a browser](https://pub.dev/documentation/dart_plex/latest/topics/In%20a%20browser-topic.html).

---

## Documentazione

Le guide:

- [Client and sign-in](https://pub.dev/documentation/dart_plex/latest/topics/Client%20and%20sign-in-topic.html): il client, le credenziali, lo stack HTTP, i test, l'accesso con JWT e con PIN, Plex Home, la watchlist e la connessione a un server
- [Server](https://pub.dev/documentation/dart_plex/latest/topics/Server-topic.html): identità, attività, task del butler, impostazioni e amministrazione
- [Library](https://pub.dev/documentation/dart_plex/latest/topics/Library-topic.html): sezioni, elementi, filtri, collezioni, modifica e sonic radio
- [Playlists](https://pub.dev/documentation/dart_plex/latest/topics/Playlists-topic.html): elenco, creazione e modifica delle playlist, smart playlist e importazione
- [Search](https://pub.dev/documentation/dart_plex/latest/topics/Search-topic.html): ricerca per gruppo, per libreria, in tutto il server e vocale
- [Playback and play queues](https://pub.dev/documentation/dart_plex/latest/topics/Playback%20and%20play%20queues-topic.html): report della timeline, valutazioni e code di riproduzione
- [Sessions and players](https://pub.dev/documentation/dart_plex/latest/topics/Sessions%20and%20players-topic.html): chi sta riproducendo, la cronologia e il controllo a distanza di un altro player
- [Streaming](https://pub.dev/documentation/dart_plex/latest/topics/Streaming-topic.html): transcodifiche audio e video, il pass per lo streaming remoto, file diretti, testi e loudness
- [Images and hubs](https://pub.dev/documentation/dart_plex/latest/topics/Images%20and%20hubs-topic.html): copertine ridimensionate, chiavi di cache, UltraBlur e hub
- [Live TV](https://pub.dev/documentation/dart_plex/latest/topics/Live%20TV-topic.html): sessioni in diretta, DVR, regole di registrazione, sintonizzatori e guida
- [Errors and paging](https://pub.dev/documentation/dart_plex/latest/topics/Errors%20and%20paging-topic.html): errori tipizzati, annullamento, retry e paginazione
- [Events and downloads](https://pub.dev/documentation/dart_plex/latest/topics/Events%20and%20downloads-topic.html): notifiche, eventi tipizzati, download e code di download
- [In a browser](https://pub.dev/documentation/dart_plex/latest/topics/In%20a%20browser-topic.html): CORS, errori, reindirizzamenti e salvataggio di file sul web
- [Raw requests](https://pub.dev/documentation/dart_plex/latest/topics/Raw%20requests-topic.html): `request()`, `requestBytes()` e `requestStream()`

E inoltre:

- [Riferimento API](https://pub.dev/documentation/dart_plex/latest/): ogni classe e metodo
- [Esempio](https://pub.dev/packages/dart_plex/example)
- [CHANGELOG](https://pub.dev/packages/dart_plex/changelog) e [MIGRATION](https://github.com/ales-drnz/dart_plex/blob/main/MIGRATION.md)

---

## L'ecosistema

I quattro pacchetti hanno lo stesso stile e funzionano anche da soli. Insieme portano un brano da un server all'altoparlante.

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/ecosystem.svg" width="100%" alt="dart_jellyfin e dart_plex danno gli URL della musica su un server Jellyfin o Plex, dart_smb2 i file su un NAS o un PC. mpv_audio_kit li riproduce su telefoni, computer, TV, smartwatch e web"></picture>

---

## Storico delle stelle

<a href="https://star-history.com/#ales-drnz/mpv_audio_kit&ales-drnz/dart_smb2&ales-drnz/dart_jellyfin&ales-drnz/dart_plex&Date"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/stars.svg" width="100%" alt="Stelle su GitHub al 27-12-2026: mpv_audio_kit 50, dart_smb2 10, dart_jellyfin 2, dart_plex 1"></picture></a>

---

## Licenza

BSD-3-Clause.

Plex è un marchio di Plex, Inc. dart_plex non è affiliato all'azienda.

Se questi pacchetti ti sono utili, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_plex/main/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
