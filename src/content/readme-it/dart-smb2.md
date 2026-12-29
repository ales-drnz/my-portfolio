---
source: 79c0cd9eb59f
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/banner.svg" width="100%" alt="dart_smb2. Condivisioni di file SMB2 e SMB3 per Flutter."></picture>

Un client SMB2 e SMB3 per app Flutter, basato su libsmb2. Elenca, legge, trasmette in streaming e scrive file su condivisioni Samba, Windows e NAS senza montarle.

<p><a href="#documentazione"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/link_guides.svg" width="114" alt="Guide"></picture></a><a href="https://pub.dev/documentation/dart_smb2/latest/"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/link_api.svg" width="160" alt="Riferimento API"></picture></a><a href="https://pub.dev/packages/dart_smb2/changelog"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

```sh
flutter pub add dart_smb2
```

```dart
final pool = await Smb2Pool.connect(host: '192.168.1.10', share: 'Music');
final entries = await pool.listDirectory('Night Ferry');
```

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Firma e crittografia</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/feature_1.svg" width="100%" alt="Cosa usano signing: true e seal: true per ogni dialetto: 3.1.1 firma con AES-GMAC, o AES-CMAC se il server non ha GMAC, e offre AES-128-GCM, AES-256-GCM e AES-128-CCM; 3.0 usa AES-CMAC e AES-128-CCM; SMB 2 firma con HMAC-SHA256 e non può crittografare"></picture></p>
<p><code>signing: true</code> e <code>seal: true</code> le richiedono entrambe. Se il server non può fornirle, la connessione fallisce con <code>accessDenied</code>.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> Elenchi con i metadati</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/feature_2.svg" width="100%" alt="listDirectory restituisce le voci con nome, dimensione e date. Per una cartella piccola è un'unica richiesta composta: CREATE, due QUERY_DIRECTORY e CLOSE. Le voci sono un esempio"></picture></p>
<p><code>listDirectory</code> dà ogni nome con dimensione, tipo e date. <code>streamDirectory</code> può percorrere un intero albero.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Letture per intervallo</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/feature_3.svg" width="100%" alt="Un file da 31,4 MB disegnato in scala, con i 256 KiB che vengono letti: meno di un centesimo. Sotto, i messaggi tra client e server: readFileRange richiede un solo giro, openFile, read e close ne richiedono tre"></picture></p>
<p><code>readFileRange</code> legge solo i byte che chiedi, come i tag all'inizio di un brano.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> Stream con lettura anticipata</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/feature_4.svg" width="100%" alt="streamFile a blocchi di 4 MiB, il primo di 128 KiB al massimo: mentre il tuo listener gestisce un blocco, i due successivi vengono letti in anticipo. Mentre è in pausa non parte nessuna nuova lettura"></picture></p>
<p><code>streamFile</code> resta due blocchi avanti rispetto al tuo listener, e non invia nuove letture mentre è in pausa.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> Copie sul server</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/feature_5.svg" width="100%" alt="copy chiede al server di copiare: richieste da 16 MiB, ognuna di 16 blocchi da 1 MiB, in un file temporaneo che prende il nome definitivo una volta completo. Se il server rifiuta, i dati passano dalla tua macchina. Un nome già usato fa fallire la copia prima di trasferire dati"></picture></p>
<p><code>copy</code> lascia che sia il server a spostare i dati. Se rifiuta, i dati passano invece dalla tua macchina.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Modifiche alle cartelle</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/feature_6.svg" width="100%" alt="watch dà ogni modifica con la sua azione e il percorso: added, modified, removed. overflow significa che alcune sono andate perse e che la cartella va elencata di nuovo. Dopo una caduta della linea aspetta 1, 2, 4, 8, 16 e poi 32 secondi tra un tentativo e l'altro, senza limite"></picture></p>
<p><code>watch</code> dà le modifiche fatte da qualsiasi client, si riconnette da solo e dice quando alcune potrebbero essere andate perse.</p>
</td>
</tr>
</table>

---

## Installazione

```yaml
dependencies:
  dart_smb2: ^0.8.2
```

Richiede Flutter 3.38.1 o successivo, oppure Flutter-OH 3.41.9 o successivo per HarmonyOS. La prima build scarica libsmb2 e ne verifica lo SHA-256.

| Piattaforma&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Minimo | Architetture | Dimensione |
| :--- | :--- | :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_android.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android<br><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_androidtv.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android&nbsp;TV<br><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_wearos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Wear&nbsp;OS | 7.0 (SDK 24) | `arm64-v8a` `armeabi-v7a` `x86_64` | da 1,3 a 2,6 MB per ABI |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;iOS, tvOS | 13.0 | `arm64`<br>Simulatore: `arm64` `x86_64` | 1,4 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;macOS | 10.15 | `arm64` `x86_64` | da 1,4 a 2,4 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_windows.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Windows | 10 | `arm64` `x86_64` | da 1,4 a 2,5 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_linux.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Linux | glibc 2.31 | `aarch64` `x86_64` | da 2,0 a 3,0 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_tizen.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Tizen | 6.0 | `armv7l`<br>Emulatore: `x86_64` | 1,0 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_webos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;webOS | 26 | `armv7l` | 1,0 MB |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_harmonyos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;HarmonyOS | 5.0 (API 12) | `arm64-v8a`<br>Emulatore: `x86_64` | 1,6 MB |

---

## Per iniziare

```dart
final pool = await Smb2Pool.connect(
  host: '192.168.1.10',
  share: 'Music',
  user: 'alice',
  password: 'secret',
);

for (final entry in await pool.listDirectory('')) {
  print('${entry.name}  ${entry.size}');
}

await pool.disconnect();
```

I percorsi sono relativi alla condivisione, e `''` ne è la radice. Un pool serve una sola condivisione.

---

## Usare il pool

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/title_folder.svg" width="28" align="absmiddle" alt=""></picture> File e cartelle

```dart
await pool.mkdir('Backup/2026/11', recursive: true);
await pool.rename('Backup/log.new', 'Backup/log.bin', overwrite: true);
await pool.copyTree('Album', 'Backup/Album');
pool.watch('Inbox').listen((e) => print('${e.action.name} ${e.path}'));
```

`copyTree` fa spostare i dati al server, e passa dalla tua macchina solo quando il server rifiuta. Vedi [Files and directories](https://pub.dev/documentation/dart_smb2/latest/topics/Files%20and%20directories-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/title_edit_document.svg" width="28" align="absmiddle" alt=""></picture> Lettura e scrittura

```dart
final header = await pool.readFileRange('Album/01.flac', length: 64 * 1024);
await pool.writeFile('Notes/todo.txt', utf8.encode('buy milk\n'));
```

Per leggere un file in più passaggi, `withFile` lo tiene aperto e lo chiude in ogni caso di uscita. Vedi [Reading and writing](https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/title_waves.svg" width="28" align="absmiddle" alt=""></picture> Streaming

```dart
await for (final chunk in pool.streamFile('Album/01.flac', start: offset)) {
  decoder.add(chunk);
}
```

I due blocchi successivi sono già in arrivo mentre gestisci quello corrente. Vedi [Reading and writing](https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/title_swap_vert.svg" width="28" align="absmiddle" alt=""></picture> Download e upload

```dart
await pool.downloadToFile('Album/01.flac', '/tmp/01.flac',
    onProgress: (received, total) => print('$received / $total'));
await pool.uploadFile('/tmp/cover.jpg', 'Album/cover.jpg');
```

Il nuovo file prende il posto del vecchio solo una volta completo, così chi legge non ne vede mai metà. Vedi [Reading and writing](https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/title_lock.svg" width="28" align="absmiddle" alt=""></picture> Firma e crittografia

```dart
final pool = await Smb2Pool.connect(
  host: '192.168.1.10',
  share: 'Music',
  user: 'alice',
  password: 'secret',
  seal: true, // SMB3 encryption, or signing: true to sign only
);
```

Di default una sessione è firmata o crittografata solo quando il server lo richiede, quindi chiedilo tu su una rete di cui non ti fidi. Entrambe richiedono un utente e una password, perché una sessione guest non ha una chiave. Vedi [Connection](https://pub.dev/documentation/dart_smb2/latest/topics/Connection-topic.html).

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/title_cancel.svg" width="28" align="absmiddle" alt=""></picture> Errori e annullamento

```dart
final token = Smb2CancelToken();
try {
  await pool.listDirectory('Album', cancelToken: token);
} on Smb2Exception catch (e) {
  if (e.isCancelled) return;
  if (e.isAuthError) return askPassword();
  if (e.isTransient) return tryLater();
  rethrow;
}
```

Ogni errore ha lo stesso `type` su ogni piattaforma. Quando una connessione cade, il pool si riconnette e ripete una volta una lettura o un elenco, mentre gli altri worker vanno avanti. Un download, uno stream o la lettura di un file aperto aspettano anche il ritorno della rete, 30 secondi per impostazione predefinita. Vedi [Errors and cancellation](https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html).

---

## Configurazione delle piattaforme

| Piattaforma&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Cosa dichiara l'app |
| :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_android.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Android | `android.permission.INTERNET` nel manifest. Un'app con target SDK 37 chiede all'utente anche `android.permission.ACCESS_LOCAL_NETWORK` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;iOS, tvOS | `NSLocalNetworkUsageDescription` in `Info.plist` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;macOS | `com.apple.security.network.client` in entrambi i file di entitlements |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_harmonyos.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;HarmonyOS | `ohos.permission.INTERNET` in `module.json5` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/os_tizen.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Tizen | `http://tizen.org/privilege/internet` in `tizen-manifest.xml` |

I dettagli di ogni piattaforma sono in [Platforms](https://pub.dev/documentation/dart_smb2/latest/topics/Platforms-topic.html).

---

## Come funziona

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/architecture.svg" width="100%" alt="La tua app chiama Smb2Pool, che affida ogni chiamata al meno occupato di cinque worker isolate, qui il worker 4. Ognuno ha una coda, uno Smb2Client e una connessione TCP alla porta 445 della condivisione. Il worker 1 prende solo chiamate brevi, un watch ha il proprio isolate. Le risposte tornano in buffer nativi."></picture>

---

## Limiti

- Da SMB 2.0.2 a 3.1.1, senza SMB1. L'accesso è NTLM, senza Kerberos.
- Il pool di default apre cinque connessioni. Se il server ne accetta meno, il pool lavora con quelle che ha.
- Dopo una riconnessione un file viene riaperto dal suo percorso. Se nel frattempo qualcuno lo ha sostituito, la chiamata fallisce con `io`. Un file sovrascritto sul posto conta come lo stesso, e così può essere per uno eliminato e ricreato, se il server gli assegna l'id di quello vecchio.
- Un upload non aspetta il ritorno della rete: fallisce, e lo fai ripartire tu.
- Niente web, dove Dart non ha `dart:ffi`.

---

## Documentazione

Le guide:

- [Connection](https://pub.dev/documentation/dart_smb2/latest/topics/Connection-topic.html): connessione di un pool, le sue opzioni, elenco delle condivisioni, percorsi e disconnessione
- [Files and directories](https://pub.dev/documentation/dart_smb2/latest/topics/Files%20and%20directories-topic.html): elenchi, metadati, spazio della condivisione, gestione di file e alberi, link, copie e osservazione di una cartella
- [Reading and writing](https://pub.dev/documentation/dart_smb2/latest/topics/Reading%20and%20writing-topic.html): intervalli, handle, streaming, download, upload e scritture
- [Errors and cancellation](https://pub.dev/documentation/dart_smb2/latest/topics/Errors%20and%20cancellation-topic.html): cancel token, tipi di errore e riconnessioni
- [Synchronous client](https://pub.dev/documentation/dart_smb2/latest/topics/Synchronous%20client-topic.html): `Smb2Client` in un tuo isolate
- [Platforms](https://pub.dev/documentation/dart_smb2/latest/topics/Platforms-topic.html): cosa richiede ogni piattaforma, TV, orologi e HarmonyOS compresi

E inoltre:

- [Riferimento API](https://pub.dev/documentation/dart_smb2/latest/): ogni classe e metodo
- [Esempio](https://github.com/ales-drnz/dart_smb2/blob/HEAD/example/)
- [CHANGELOG](https://github.com/ales-drnz/dart_smb2/blob/HEAD/CHANGELOG.md) e [MIGRATION](https://github.com/ales-drnz/dart_smb2/blob/HEAD/MIGRATION.md)

---

## L'ecosistema

I quattro pacchetti hanno lo stesso stile e funzionano anche da soli. Insieme portano un brano da un server all'altoparlante.

<picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/ecosystem.svg" width="100%" alt="dart_jellyfin e dart_plex danno gli URL della musica su un server Jellyfin o Plex, dart_smb2 i file su un NAS o un PC. mpv_audio_kit li riproduce su telefoni, computer, TV, smartwatch e web"></picture>

---

## Storico delle stelle

<a href="https://star-history.com/#ales-drnz/mpv_audio_kit&ales-drnz/dart_smb2&ales-drnz/dart_jellyfin&ales-drnz/dart_plex&Date"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/stars.svg" width="100%" alt="Stelle su GitHub al 27-12-2026: mpv_audio_kit 50, dart_smb2 10, dart_jellyfin 2, dart_plex 1"></picture></a>

---

## Licenza

BSD-3-Clause. La [libsmb2](https://github.com/sahlberg/libsmb2) inclusa ([libsmb2-r28](https://github.com/ales-drnz/dart_smb2/releases/tag/libsmb2-r28)), di Ronnie Sahlberg, è LGPL-2.1, con la libcrypto di OpenSSL (Apache-2.0) collegata. [NOTICE](https://github.com/ales-drnz/dart_smb2/blob/HEAD/NOTICE) indica cosa deve includere la tua app.

Samba è un marchio della Software Freedom Conservancy, e Windows un marchio di Microsoft. dart_smb2 non è affiliato a nessuno dei due.

Se questi pacchetti ti sono utili, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/dart_smb2/main/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
