---
source: 6ce495930748
subtitle: "Un server Minecraft, condiviso tra amici."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/minesync.png" width="70" alt="logo"></td>
<td valign="middle"><code>minesync</code> permette a un gruppo di amici di giocare sullo stesso server Minecraft senza tenere un PC sempre acceso. Un piccolo hub su un NAS conserva il mondo e <b>tutta la sua storia</b>; chi vuole giocare preme <b>Gioca</b>, e l'app desktop scarica cosa è cambiato, avvia il server su quel PC e salva sull'hub mentre tutti giocano. Gli altri entrano tramite una rete <a href="https://www.zerotier.com">ZeroTier</a> privata, e nessuno ha bisogno di una password: sei chi dice la tua membership ZeroTier.</td>
</tr>
</table>

---

## Installazione

### L'hub

L'hub gira accanto a ZeroTier su una macchina sempre accesa, condividendo la rete del container ZeroTier: è raggiungibile **solo** dall'interno della tua rete ZeroTier, e nessuna porta viene pubblicata sulla LAN.

```yaml
services:
  zerotier:
    image: zyclonite/zerotier:1.14.2
    container_name: zerotier
    restart: unless-stopped
    cap_add: [NET_ADMIN, SYS_ADMIN]
    devices:
      - /dev/net/tun:/dev/net/tun
    volumes:
      - zerotier:/var/lib/zerotier-one
    ports:
      - "9993:9993/udp"

  minesync:
    image: ghcr.io/ales-drnz/minesync-hub:latest   # or :0.1 to stay on 0.1.x, or :0.1.0 for exactly that release
    container_name: minesync
    restart: unless-stopped
    network_mode: service:zerotier
    depends_on: [zerotier]
    stop_grace_period: 30s
    read_only: true
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    volumes:
      - minesync_data:/data                     # a local disk, never SMB or NFS
    environment:
      - TZ=Europe/Rome
      - ZTNET_URL=http://ztnet:3000
      - ZTNET_API_TOKEN=your-ztnet-api-token
      - ZTNET_NETWORK_ID=your-16-char-network-id
      - MINESYNC_ADMINS=your-10-char-node-id     # comma-separated

volumes:
  zerotier:
  minesync_data:
```

Poi fai entrare l'hub nella tua rete e autorizzalo in ZTNET:

```bash
docker compose up -d
docker compose exec zerotier zerotier-cli join <network-id>
```

Il token API di ZTNET si crea in ZTNET, sotto *Account → API*. L'esempio completo, con ZTNET stesso e il DNS opzionale, è [`deploy/docker-compose.example.yml`](https://github.com/ales-drnz/minesync/blob/HEAD/deploy/docker-compose.example.yml).

### L'app

Apri `http://<zerotier-ip-of-the-hub>:8084` da qualsiasi dispositivo nella rete e scarica l'app per il tuo sistema dalla pagina *Download*. Al primo avvio l'app chiede l'indirizzo dell'hub; da lì in poi si aggiorna da sola dal tuo hub, con pacchetti firmati.

Sul PC che ospita, apri nel firewall la porta di Minecraft (25565 di default), per esempio con `sudo ufw allow 25565/tcp`. L'hub ti avvisa quando è chiusa.

## Requisiti

| | Minimo | Note |
| :--- | :--- | :--- |
| **Hub** | Linux su amd64 o arm64 con Docker | oppure direttamente il binario `minesync-hub`. `/data` su un disco locale |
| **ZeroTier** | 1.14 | la rete è gestita con [ZTNET](https://ztnet.network), che sa chi è ognuno |
| **Windows** | 10 22H2, x64 | installer |
| **macOS** | 13 Ventura, Apple Silicon o Intel | dmg |
| **Linux** | glibc 2.31 (Ubuntu 20.04, Debian 11, Fedora 32), x64 o arm64 | AppImage |
| **Minecraft** | Vanilla, Fabric, Quilt, Forge, NeoForge, Paper | l'app trova una versione di Java adatta sul PC, o ti dice quale installare |
| **Browser** | qualsiasi browser evergreen | per le pagine web dell'hub. WebAssembly dove supportato, JavaScript altrove |

---

## Indice

* [Schermate](#schermate)
* [Funzionalità](#funzionalità)
* [Avvio rapido](#avvio-rapido)
* [Guida](#guida)
  <details>
  <summary><a href="#1-lhub"><b>1. L'hub</b></a></summary>

  * [1.1 Variabili d'ambiente](#11-variabili-dambiente)
  * [1.2 Admin e membri](#12-admin-e-membri)
  * [1.3 Un indirizzo fisso per ogni server](#13-un-indirizzo-fisso-per-ogni-server)

  </details>

  <details>
  <summary><a href="#2-giocare"><b>2. Giocare</b></a></summary>

  * [2.1 Un host alla volta](#21-un-host-alla-volta)
  * [2.2 Salvare mentre giochi](#22-salvare-mentre-giochi)
  * [2.3 Entrare](#23-entrare)

  </details>

  <details>
  <summary><a href="#3-cronologia"><b>3. Cronologia</b></a></summary>
  </details>

  <details>
  <summary><a href="#4-mod"><b>4. Mod</b></a></summary>
  </details>

  <details>
  <summary><a href="#5-privacy"><b>5. Privacy</b></a></summary>
  </details>

  <details>
  <summary><a href="#6-sviluppo"><b>6. Sviluppo</b></a></summary>
  </details>

* [Licenza](#licenza)

---

## Schermate

#### Home: ogni server, chi sta giocando, cosa è successo

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/home.png" width="100%">
</p>

#### Un server che qualcuno sta ospitando, con l'indirizzo per entrare

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/server.png" width="100%">
</p>

#### La tua sessione: passaggi, console e giocatori

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/session.png" width="100%">
</p>

#### Mod del server da Modrinth, con gli aggiornamenti e il pacchetto per i giocatori

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/mods.png" width="100%">
</p>

#### Ogni salvataggio è una versione a cui puoi tornare

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/history.png" width="100%">
</p>

#### Tema chiaro

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/light.png" width="100%">
</p>

#### Le pagine web dell'hub: server, attività e l'area Admin

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/hub.png" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/hub-admin.png" width="100%">
</p>

#### Su un telefono: i server, la pagina di un server e i download

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/phone-home.png" width="32%">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/phone-server.png" width="32%">
  <img src="https://raw.githubusercontent.com/ales-drnz/minesync/main/imgs/phone-download.png" width="32%">
</p>

---

## Funzionalità

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/key-round.png" width="32"></td>
<td valign="middle" width="45%"><b>Un host alla volta</b><br>un lock con heartbeat: due persone non avviano mai lo stesso mondo. Un host che smette di rispondere viene mostrato come tale, e il server può essere ripreso.</td>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/hard-drive.png" width="32"></td>
<td valign="middle" width="45%"><b>Salvato mentre giochi</b><br>ogni pochi minuti il mondo viene scritto su disco, fotografato in uno snapshot e caricato in background, senza fermare il gioco, entro un limite di banda.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/layers.png" width="32"></td>
<td valign="middle"><b>Una storia completa</b><br>ogni salvataggio è una versione: vedi cosa è cambiato, torna a una qualsiasi, scaricala come ZIP. I file vengono salvati una volta sola, per quante versioni li condividano.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/shield-check.png" width="32"></td>
<td valign="middle"><b>Niente si perde a sorpresa</b><br>le modifiche sul tuo PC che non sono mai arrivate all'hub vengono conservate e mostrate, mai sovrascritte; le cancellazioni di massa e i salvataggi su una base vecchia vengono rifiutati.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/terminal.png" width="32"></td>
<td valign="middle"><b>Una vera sessione del server</b><br>console con filtri e comandi, giocatori online, riavvii dopo un crash, e un arresto automatico quando non c'è nessuno online da un po'.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/package.png" width="32"></td>
<td valign="middle"><b>Mod da Modrinth</b><br>aggiungi, aggiorna e rimuovi le mod del server con le loro dipendenze; nuovi server da zero, da un modpack o da una cartella.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/download.png" width="32"></td>
<td valign="middle"><b>Il pacchetto per i giocatori</b><br>le mod che servono ai giocatori, pronte per Prism Launcher o il launcher ufficiale, preparate dall'hub a partire dalla lista del server.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/globe.png" width="32"></td>
<td valign="middle"><b>Un indirizzo per server</b><br>un DNS integrato opzionale fa puntare <code>zerotier.&lt;server&gt;.&lt;zone&gt;</code> a chi ospita stasera, e controlla che la sua porta risponda.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/webhook.png" width="32"></td>
<td valign="middle"><b>Telegram</b><br>un bot opzionale avvisa quando un server si apre e si chiude, segnala i problemi e risponde a <code>/status</code>, con un topic del forum per ogni server.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/sliders-horizontal.png" width="32"></td>
<td valign="middle"><b>Area Admin</b><br>regole della cronologia, protezione, sessioni, Telegram, DNS e membri, nelle pagine web dell'hub; ogni impostazione si applica subito, senza riavvio.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/activity.png" width="32"></td>
<td valign="middle"><b>Aggiornamenti firmati</b><br>l'app si aggiorna da sola dal tuo hub, controlla la firma e torna alla versione precedente se quella nuova non si avvia.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/tag.png" width="32"></td>
<td valign="middle"><b>Inglese e italiano</b><br>tema chiaro e scuro, due palette, dimensioni dell'interfaccia più grandi, supporto a tastiera e screen reader, e mai solo il colore per indicare uno stato.</td>
</tr>
</table>

---

## Avvio rapido

Prova l'hub e l'app su un solo PC, senza ZeroTier: `MINESYNC_DEV_USER` fa arrivare ogni richiesta da un unico utente di sviluppo. Per compilare serve [Flutter](https://docs.flutter.dev/get-started) 3.47.5.

```bash
git clone https://github.com/ales-drnz/minesync.git
cd minesync
flutter pub get --enforce-lockfile
(cd apps/hub_web && flutter build web --wasm)
MINESYNC_DATA=/tmp/minesync-hub MINESYNC_ADDR=127.0.0.1:8084 \
  MINESYNC_DEV_USER=alice MINESYNC_ADMINS=dev-alice \
  MINESYNC_WEB=apps/hub_web/build/web dart run apps/hub/bin/hub.dart
```

In un altro terminale avvia l'app e inserisci `http://127.0.0.1:8084` come hub:

```bash
cd apps/desktop && flutter run -d linux   # or windows / macos
```

Per provare due giocatori insieme, sostituisci `MINESYNC_DEV_USER=alice` con `MINESYNC_DEV_USERS=127.0.0.1=alice,127.0.0.2=bob` e dai alla seconda app una propria cartella di configurazione (`MINESYNC_CONFIG_DIR`) e l'hub `http://127.0.0.2:8084`.

---

## Guida

### 1. L'hub

#### 1.1 Variabili d'ambiente

| Variabile | Default | Descrizione |
| :--- | :--- | :--- |
| `ZTNET_URL` | — | indirizzo di ZTNET, dall'interno della rete Docker |
| `ZTNET_API_TOKEN` | — | **obbligatoria**. Resta sull'hub |
| `ZTNET_NETWORK_ID` | — | **obbligatoria**. L'id della rete, di 16 caratteri |
| `MINESYNC_ADMINS` | — | admin: nomi dei membri ZTNET o node id di 10 caratteri, separati da virgole. I node id sono più sicuri, due membri possono avere lo stesso nome |
| `MINESYNC_ADDR` | `:8084` | indirizzo di ascolto dell'API, delle pagine web e dei download |
| `MINESYNC_HOSTS` | — | nomi host aggiuntivi usati per aprire le pagine web. Indirizzi IP, `localhost` e i nomi nella zona DNS funzionano sempre |
| `MINESYNC_DNS_ZONE` | — | attiva il DNS integrato, vedi [1.3](#13-un-indirizzo-fisso-per-ogni-server) |
| `MINESYNC_DNS_ADDR` | `:53` | indirizzo di ascolto del DNS, con una zona. `off` lo disattiva |
| `MINESYNC_MIN_FREE` | — | rifiuta gli upload sotto questo spazio libero, es. `5GiB` |
| `MINESYNC_MAX_UPLOADS` | `4` | upload letti in parallelo |
| `MINESYNC_DATA` | `/data` | dove l'hub conserva mondi, cronologia e impostazioni. Impostata dall'immagine |
| `TZ` | — | fuso orario dei log e del bot Telegram |

Tutto il resto, dalle regole della cronologia a Telegram, si imposta nelle pagine web, sotto *Admin*.

#### 1.2 Admin e membri

Chiunque sia autorizzato nella tua rete ZeroTier è un membro, con il suo nome ZTNET. I membri possono giocare, vedere ogni server, la sua cronologia e la sua attività, e scaricare l'app e il pacchetto per i giocatori. Gli admin possono anche creare server, cambiare le mod, tornare a una versione vecchia, liberare un server occupato da qualcuno che ha smesso di rispondere, ripulire la cronologia e cambiare le impostazioni dell'hub.

#### 1.3 Un indirizzo fisso per ogni server

Chi ospita cambia di sera in sera, e con lui l'indirizzo da scrivere in Minecraft. Con `MINESYNC_DNS_ZONE=internal` l'hub risponde a `zerotier.<server>.internal` con l'indirizzo ZeroTier di chi ospita quel server in quel momento, più un record SRV per la porta. In ZTNET fai puntare il DNS della rete all'hub (*DNS → dominio `internal`, server: l'indirizzo ZeroTier dell'hub*) e l'indirizzo in Minecraft non cambia più. Il gioco in sé continua ad andare direttamente al PC dell'host.

### 2. Giocare

#### 2.1 Un host alla volta

Premere **Gioca** prende il lock del server sull'hub. Finché lo tieni, gli altri vedono che stai giocando, quanti sono online e l'indirizzo per entrare. Se il tuo PC smette di rispondere, il server viene mostrato come *non risponde*: puoi riprenderlo dallo stesso PC, e un admin può liberarlo dopo due conferme.

#### 2.2 Salvare mentre giochi

Ogni 5 minuti, di default, l'app chiede al server di scrivere il mondo su disco, fa uno snapshot e carica in background cosa è cambiato. Il gioco non si ferma mai. Quando chiudi, viene caricato lo stato finale e il lock viene liberato. Se il server va in crash viene riavviato due volte, di default, e un server vuoto si ferma da solo dopo 30 minuti. Questi valori di default si impostano per ogni server nell'area Admin.

#### 2.3 Entrare

Gli amici entrano da Minecraft con l'indirizzo ZeroTier dell'host (o quello fisso, [1.3](#13-un-indirizzo-fisso-per-ogni-server)), e con le stesse mod: la pagina *Pacchetto per i giocatori* le ha pronte per Prism Launcher o il launcher ufficiale.

### 3. Cronologia

Ogni salvataggio è una versione con un autore, un orario e i file che sono cambiati. Di default l'hub conserva le ultime 30 versioni, ogni versione delle ultime 24 ore e una al giorno per 7 giorni; l'area Admin cambia queste regole e mostra cosa rimuoverebbe una pulizia prima di farla. Tornare a una versione non cancella mai quelle più recenti: aggiunge una nuova versione con il contenuto vecchio.

I file sono divisi in pezzi salvati una volta sola in base al loro hash, quindi cento versioni di un mondo costano poco più di una.

### 4. Mod

La scheda *Mod* di un server elenca le sue mod con le loro icone, le trova su Modrinth e propone gli aggiornamenti compatibili con la versione di Minecraft e il loader del server. Le modifiche vengono raccolte prima e applicate insieme, al Gioca successivo. Ogni mod dice dove serve: sul server, ai giocatori o a entrambi; il pacchetto per i giocatori ne deriva.

I nuovi server partono da zero (scegli Minecraft e il loader), da un modpack Modrinth o un `.mrpack`, o da una cartella di un server che hai già.

### 5. Privacy

- l'hub è raggiungibile **solo** all'interno della tua rete ZeroTier;
- le persone vengono riconosciute dalla loro membership ZeroTier: non ci sono account né password, e il token di ZTNET non lascia mai l'hub;
- i mondi restano sul tuo hub e sui PC di chi ospita; niente viene inviato altrove. Le ricerche delle mod vanno a Modrinth;
- gli aggiornamenti dell'app arrivano dal tuo hub e la loro firma viene verificata prima che vengano eseguiti.

### 6. Sviluppo

```text
packages/ms_protocol   API models and paths, shared by the hub and the apps
packages/ms_core       sync engine: scan, hashing, pieces, pull, push
packages/ms_minecraft  server layout, Java, server.properties, mods
packages/ms_session    the game session: lock, autosave, crash restarts, console
packages/ms_modpack    Modrinth, .mrpack, dependencies, server installers
packages/ms_ui         the pixel design system
packages/ms_l10n       Italian and English strings
apps/hub               the hub (dart:io)
apps/hub_web           the hub's web pages (Flutter web)
apps/desktop           the desktop app (Flutter)
apps/cli               the minesync command line
apps/guard             supervisor of the Minecraft server process
apps/launcher          launcher and signed updates
deploy/                Dockerfile, Compose example, smoke test of the image
docs/                  guides, designs and the behaviour rules
```

```bash
tools/check.sh                                    # format, analysis and every test
dart compile exe apps/hub/bin/hub.dart -o build/minesync-hub
(cd apps/desktop && flutter build linux)          # or windows / macos
docker build --build-arg VERSION=$(cat VERSION) -t minesync-hub -f deploy/Dockerfile .
```

Il repository è un workspace pub con un solo lockfile. Le schermate qui sopra sono disegnate dalle app stesse, in `apps/desktop/test/readme` e `apps/hub_web/test/readme`: dopo una modifica visiva, `flutter test --update-goldens test/readme` in ciascuna app le aggiorna.

Altro nelle guide: [far girare l'hub](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/hub.md), [l'app desktop e la CLI](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/app.md), [i modpack](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/modpacks.md), e nei documenti su [architettura](https://github.com/ales-drnz/minesync/blob/HEAD/docs/design/architecture.md), [protocollo](https://github.com/ales-drnz/minesync/blob/HEAD/docs/design/protocol.md) e [regole di comportamento](https://github.com/ales-drnz/minesync/blob/HEAD/docs/spec/behaviour.md).

Le **release** seguono il [Semantic Versioning](https://semver.org) e sono elencate nel [changelog](https://github.com/ales-drnz/minesync/blob/HEAD/CHANGELOG.md). Imposta la versione in `VERSION`, aggiungi la sua sezione al changelog, fai il commit, poi pusha un tag `vX.Y.Z`: la CI compila e firma i pacchetti per ogni sistema, pubblica le immagini `X.Y.Z`, `X.Y` e `latest` e prepara la bozza della release su GitHub. Vedi [fare una release](https://github.com/ales-drnz/minesync/blob/HEAD/docs/release.md).

---

## Licenza

Il progetto è **BSD 3-Clause**, in [LICENSE](https://github.com/ales-drnz/minesync/blob/HEAD/LICENSE). Font inclusi: Atkinson Hyperlegible e JetBrains Mono, con licenza **SIL Open Font License 1.1** (`packages/ms_ui/assets/fonts`). Flutter e i suoi pacchetti mantengono le proprie licenze. MineSync non è un prodotto ufficiale di Minecraft e non è affiliato a Mojang o Microsoft.

---

*Sviluppato da Alessandro Di Ronza*
