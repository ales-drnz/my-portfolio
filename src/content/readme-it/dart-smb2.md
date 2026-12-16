---
source: 3caa2442d57d
subtitle: "Client SMB2/3 per Dart e Flutter."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/dart_smb2.png" width="70" alt="logo"></td>
<td valign="middle"><code>dart_smb2</code> è un client Dart per le condivisioni di file SMB2 e SMB3, basato su libsmb2. Elenca, legge, trasmette in streaming, scarica e scrive file su condivisioni Samba, Windows e NAS da worker isolate che si riconnettono da soli.</td>
</tr>
</table>

---

## Funzionalità

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/package.png" width="32"></td>
<td valign="middle" width="45%"><b>Dart puro</b><br>nessun plugin Flutter: un build hook include libsmb2 per Android, iOS, Linux, macOS, Windows, HarmonyOS, Tizen e tvOS, verificata rispetto a SHA-256 fissati.</td>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/layers.png" width="32"></td>
<td valign="middle" width="45%"><b>Worker isolate</b><br><a href="https://pub.dev/documentation/dart_smb2/latest/topics/Connection-topic.html"><code>Smb2Pool</code></a> tiene una connessione per ogni isolate e invia ogni chiamata a quello meno occupato; l'isolate della UI non resta mai in attesa della rete.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/activity.png" width="32"></td>
<td valign="middle"><b>Riconnessione</b><br>una connessione caduta viene <a href="https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html">riconnessa una sola volta</a> per tutti i chiamanti, la chiamata viene ripetuta quando è sicuro farlo e i file aperti vengono riaperti.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/download.png" width="32"></td>
<td valign="middle"><b>Streaming, download e upload</b><br><a href="https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html"><code>streamFile()</code></a> legge un blocco in anticipo; <a href="https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html"><code>downloadToFile()</code></a> e <code>uploadFile()</code> riportano l'avanzamento e rinominano il file al suo posto solo quando è completo.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/zap.png" width="32"></td>
<td valign="middle"><b>Annullamento</b><br>ogni chiamata su un pool connesso, tranne quelle di chiusura, accetta uno <a href="https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html"><code>Smb2CancelToken</code></a>, lo stesso di dart_plex e dart_jellyfin.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/triangle-alert.png" width="32"></td>
<td valign="middle"><b>Errori tipizzati</b><br>ogni errore è una <a href="https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html"><code>Smb2Exception</code></a> classificata in base all'NT status del server: autenticazione, non trovato, rete, temporaneo, annullato.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/cpu.png" width="32"></td>
<td valign="middle"><b>Nessuna copia aggiuntiva</b><br>le letture finiscono in buffer nativi che arrivano al tuo isolate senza copie.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/key-round.png" width="32"></td>
<td valign="middle"><b>Sicurezza SMB3</b><br>accesso NTLM, <a href="https://pub.dev/documentation/dart_smb2/latest/topics/Connection-topic.html">crittografia e firma AES-GCM</a>, e il dialetto che scegli, fino a SMB 3.1.1.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/folder.png" width="32"></td>
<td valign="middle"><b>File e cartelle</b><br>elenchi con i metadati, elenchi ricorsivi, <code>mkdir -p</code> e <code>rm -r</code>, copie, rinomine che sostituiscono, link, osservazione delle cartelle, timestamp ed elenco delle condivisioni.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/terminal.png" width="32"></td>
<td valign="middle"><b>Client sincrono</b><br><a href="https://pub.dev/documentation/dart_smb2/latest/topics/Synchronous%20client-topic.html"><code>Smb2Client</code></a>, il client che eseguono i worker, per il codice che gestisce i propri isolate.</td>
</tr>
</table>

---

## Per iniziare

```yaml
dependencies:
  dart_smb2: ^0.6.0
```

La build scarica il binario di libsmb2 per ogni target e ne verifica lo SHA-256, quindi la prima build richiede l'accesso alla rete.

| Piattaforma | Minimo | Architetture | Dimensione |
| :--- | :--- | :--- | :---: |
| Android | 7.0 (SDK 24) | arm64-v8a, armeabi-v7a, x86_64 | 2,4; 1,8; 3,3 MB |
| iOS | 13.0 | arm64, x86_64 | 1,3; 2,3 MB |
| macOS | 10.15 | arm64, x86_64 | 1,3; 2,3 MB |
| Windows | 10 | arm64, x86_64 | 1,7; 2,9 MB |
| Linux | glibc 2.31 (Ubuntu 20.04, Debian 11) | aarch64, x86_64 | 2,6; 3,5 MB |
| tvOS | 13.0 | arm64, simulatore arm64 e x86_64 | 1,3; 2,3 MB |
| Tizen | 6.0 (TV dal 2021) | armv7l, emulatore x86_64 | 1,3; 3,3 MB |
| HarmonyOS | API 12 (HarmonyOS 5.0), OpenHarmony | arm64-v8a, x86_64 | 2,0; 3,0 MB |

Ogni libreria include la libcrypto di OpenSSL, collegata per la crittografia SMB3 con AES-GCM: è la parte principale della sua dimensione.

Il pacchetto richiede Dart 3.10 o successivo, e Flutter 3.47 o successivo in un'app Flutter (Flutter-OH dalla 3.41.9, vedi sotto). È un normale pacchetto Dart: lo possono usare anche tool a riga di comando e server.

HarmonyOS, Tizen e tvOS si compilano con fork di Flutter, le cui build eseguono lo stesso hook:

- **HarmonyOS** e OpenHarmony: [Flutter-OH](https://gitcode.com/CPF-Flutter/flutter_flutter) 3.41.9 o successivo. L'hook riconosce la build dal compilatore dell'SDK di OpenHarmony; imposta `ohos: true` se il tuo si trova altrove, cosa che dà anche alla build desktop Linux dell'app la libreria di HarmonyOS.
- **Tizen**: [flutter-tizen](https://github.com/flutter-tizen/flutter-tizen). Una build arm è per le TV; la build x64 per l'emulatore TV richiede lo user define `tizen: true`, che dà anche alla build desktop Linux dell'app la libreria di Tizen. Una build Linux arm a 32 bit riceve la libreria di Tizen di default, quindi un tool per un Linux diverso da Tizen su quella piattaforma imposta `tizen: false`.
- **tvOS**: [flutter-tvos](https://fluttertv.dev) su Flutter 3.50 o successivo, che esegue i build hook solo dopo `flutter config --enable-dart-data-assets`. L'hook include la slice per Apple TV; imposta `tvos_simulator: true` per il simulatore.

```yaml
hooks:
  user_defines:
    dart_smb2:
      tizen: true
```

### Leggere una condivisione

```dart
import 'package:dart_smb2/dart_smb2.dart';

Future<void> main() async {
  final pool = await Smb2Pool.connect(
    host: '192.168.1.10',
    share: 'Music',
    user: 'alice',
    password: 'secret',
  );
  try {
    // List the share's root.
    for (final entry in await pool.listDirectory('')) {
      print('${entry.name}  ${entry.isDirectory ? 'dir' : '${entry.size} B'}');
    }

    // Read a small file whole.
    final cover = await pool.readFile('Album/cover.jpg');
    print('cover: ${cover.length} bytes');

    // Download a large one to disk.
    final bytes = await pool.downloadToFile(
      'Album/01 - Intro.flac',
      '/tmp/intro.flac',
      onProgress: (received, total) => print('$received / $total'),
    );
    print('downloaded $bytes bytes');
  } on Smb2Exception catch (e) {
    print('SMB error: ${e.type.name}: ${e.message}');
  } finally {
    await pool.disconnect();
  }
}
```

### Come funziona

`Smb2Pool` è il punto di ingresso. Avvia alcuni worker isolate, ognuno con la propria connessione alla condivisione e il proprio `Smb2Client`, il client sincrono sopra libsmb2. Il tuo codice chiama il pool da qualsiasi isolate. Ogni chiamata va al worker meno occupato, e il risultato torna indietro senza bloccare il chiamante.

<img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/diagrams/architecture.png" width="100%" alt="Architettura: il tuo codice chiama Smb2Pool, che invia ogni richiesta a uno dei suoi worker isolate; ogni worker esegue uno Smb2Client sopra il proprio contesto libsmb2 e mantiene una connessione al server SMB">

---

## Usare il pool

### Connessione

```dart
final pool = await Smb2Pool.connect(
  host: 'nas.local',
  share: 'Private',
  user: 'alice',
  password: 'secret',
  seal: true, // require SMB3 encryption
);
```

I percorsi sono relativi alla condivisione, e `''` ne è la radice. Vedi [Connection](https://pub.dev/documentation/dart_smb2/latest/topics/Connection-topic.html) per le opzioni, l'elenco delle condivisioni di un server e la disconnessione.

### File e cartelle

```dart
final entries = await pool.listDirectory('Album');
final stat = await pool.stat('Album/01 - Intro.flac');
await pool.mkdir('Backup/2026/11', recursive: true);
await pool.rename('Backup/log.new', 'Backup/log.bin', overwrite: true);
await pool.copyTree('Album', 'Backup/Album');
pool.watch('Inbox').listen((e) => print('${e.action.name} ${e.path}'));
```

Un elenco contiene i metadati di ogni voce, quindi non serve una richiesta per ciascuna. Vedi [Files and directories](https://pub.dev/documentation/dart_smb2/latest/topics/Files%20and%20directories-topic.html) per i metadati, lo spazio della condivisione, i link, le copie, l'osservazione delle cartelle e le altre operazioni.

### Lettura, scrittura e streaming

```dart
final header = await pool.readFileRange('Album/01 - Intro.flac', length: 64 * 1024);
await pool.writeFile('Notes/todo.txt', utf8.encode('buy milk\n'));
await for (final chunk in pool.streamFile('Album/01 - Intro.flac')) {
  print('${chunk.length} bytes');
}
```

Vedi [Reading and writing](https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html) per gli handle, `withFile`, i download su disco e le scritture in streaming.

### Annullamento ed errori

```dart
final token = Smb2CancelToken();
try {
  await pool.downloadToFile('Album/01 - Intro.flac', '/tmp/intro.flac', cancelToken: token);
} on Smb2Exception catch (e) {
  if (e.isAuthError) print('ask for the password again');
  if (e.isTransient) print('try again later');
}
```

Una connessione caduta viene riconnessa una sola volta per tutti i chiamanti, e la chiamata viene ripetuta quando è sicuro farlo. Vedi [Errors and cancellation](https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html) per tutti i tipi di errore e per sapere cosa ripete il pool.

### I tuoi isolate

`Smb2Client` è il client bloccante che eseguono i worker. Vedi [Synchronous client](https://pub.dev/documentation/dart_smb2/latest/topics/Synchronous%20client-topic.html) per usarlo da un tuo isolate.

---

## Permessi

### Android

Aggiungi questo permesso al manifest della tua app:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

### HarmonyOS

Aggiungi il permesso a `ohos/entry/src/main/module.json5`:

```json5
"requestPermissions": [
  { "name": "ohos.permission.INTERNET" }
]
```

### Tizen

Aggiungi il privilegio a `tizen/tizen-manifest.xml`:

```xml
<privileges>
  <privilege>http://tizen.org/privilege/internet</privilege>
</privileges>
```

### iOS e tvOS

Da iOS e tvOS 14 il sistema chiede all'utente il permesso prima che l'app raggiunga un server sulla rete locale. Aggiungi il motivo che mostra a `ios/Runner/Info.plist`, o `tvos/Runner/Info.plist`:

```xml
<key>NSLocalNetworkUsageDescription</key>
<string>Reads the files on your network shares.</string>
```

### macOS

Aggiungi a `DebugProfile.entitlements` e `Release.entitlements`:

```xml
<key>com.apple.security.network.client</key>
<true/>
```

---

## Documentazione

- [Riferimento API](https://pub.dev/documentation/dart_smb2/latest/), con queste guide:
  - [Connection](https://pub.dev/documentation/dart_smb2/latest/topics/Connection-topic.html): connessione di un pool, le sue opzioni, elenco delle condivisioni, percorsi e disconnessione
  - [Files and directories](https://pub.dev/documentation/dart_smb2/latest/topics/Files%20and%20directories-topic.html): elenchi, metadati, spazio della condivisione, gestione di file e alberi, link, copie e osservazione di una cartella
  - [Reading and writing](https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html): intervalli, handle, streaming, download, upload e scritture
  - [Errors and cancellation](https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html): cancel token, tipi di errore e riconnessione
  - [Synchronous client](https://pub.dev/documentation/dart_smb2/latest/topics/Synchronous%20client-topic.html): `Smb2Client` in un tuo isolate
- [Esempio](https://github.com/ales-drnz/dart_smb2/blob/HEAD/example/)
- [CHANGELOG](https://github.com/ales-drnz/dart_smb2/blob/HEAD/CHANGELOG.md) e [MIGRATION](https://github.com/ales-drnz/dart_smb2/blob/HEAD/MIGRATION.md)

## Licenze

Il pacchetto è distribuito con licenza BSD-3-Clause. La [libsmb2](https://github.com/sahlberg/libsmb2) che include, di Ronnie Sahlberg, è LGPL-2.1, con la libcrypto di [OpenSSL](https://www.openssl.org) (Apache-2.0) collegata. Il file [NOTICE](https://github.com/ales-drnz/dart_smb2/blob/HEAD/NOTICE) indica cosa deve includere un'app che le distribuisce.

## Contesto del progetto

Ho scritto i binding, il client, il pool e il build hook con Claude Code.

Samba è un marchio della Software Freedom Conservancy, e Windows un marchio di Microsoft. dart_smb2 non è affiliato a nessuno dei due.

---

*Sviluppato da Alessandro Di Ronza*
