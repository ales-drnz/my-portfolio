---
source: 621a08ea567e
subtitle: "Una mappa e una dashboard in tempo reale per la tua rete ZeroTier."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/netmap.png" width="70" alt="logo"></td>
<td valign="middle"><code>netmap</code> è una pagina web in sola lettura per i membri di una rete ZeroTier privata gestita con <a href="https://ztnet.network">ZTNET</a>. Mostra <b>chi è connesso, come e quanto bene</b>: una mappa di tutti i dispositivi attorno all'hub, collegamenti diretti o via relay con la loro latenza, la disponibilità nelle 24 ore, cosa è cambiato e quando, e i servizi raggiungibili all'interno della rete. Il token ZTNET non lascia mai il server, e l'IP pubblico di nessuno arriva mai al browser.</td>
</tr>
</table>

---

## Installazione

Netmap gira accanto a ZeroTier e ZTNET e condivide la rete del container di ZeroTier: è raggiungibile **solo** dall'interno della rete ZeroTier, e nessuna porta viene pubblicata sull'host.

```yaml
services:
  netmap:
    image: ghcr.io/ales-drnz/netmap:latest   # or :0.1 to stay on 0.1.x, or :0.1.0 for exactly that release
    container_name: netmap
    restart: always
    network_mode: service:zerotier
    depends_on:
      - zerotier
      - ztnet
    volumes:
      - zerotier:/var/lib/zerotier-one:ro   # latency, client version, path type
      - netmap_data:/data                   # history: uptime and charts survive restarts
    environment:
      - ZTNET_URL=http://ztnet:3000
      - ZTNET_API_TOKEN=your-ztnet-api-token
      - ZTNET_NETWORK_ID=your-16-char-network-id
      - HUB_NODE_NAME=nas                   # the member drawn at the centre of the map

volumes:
  netmap_data:
```

Il token di ZeroTier viene letto in automatico dal volume montato. ZeroTier lo rende leggibile solo da root, quindi Netmap parte come root solo per leggerlo, poi passa a uid 1000 prima di servire qualsiasi cosa. Se ZeroTier gira altrove, passa il token con `ZT_AUTHTOKEN`:

```sh
docker exec zerotier cat /var/lib/zerotier-one/authtoken.secret
```

Poi apri `http://<zerotier-ip-of-the-host>:8082` da un qualsiasi dispositivo della rete.

Il token API di ZTNET si crea in ZTNET da *Account → API*. L'id della rete è la stringa esadecimale di 16 caratteri nella pagina della rete.

## Requisiti

| | Minimo | Note |
| :--- | :--- | :--- |
| **ZTNET** | qualsiasi versione con la REST API | l'elenco dei membri e la configurazione della rete arrivano da qui |
| **ZeroTier** | 1.12 | il servizio locale fornisce latenza, percorsi e versioni del client; facoltativo ma consigliato |
| **Docker** | amd64 o arm64 | oppure Node.js 22+ per eseguire direttamente il bundle |
| **Browser** | qualsiasi browser aggiornato con WebGL 2 | WebAssembly dove è supportato (Chrome, Edge), JavaScript altrove, scelto in automatico. Non serve internet: motore, font e icone sono inclusi |

---

## Indice

* [Immagini](#immagini)
* [Funzionalità](#funzionalità)
* [Avvio rapido](#avvio-rapido)
* [Guida](#guida)
  <details>
  <summary><a href="#1-configurazione"><b>1. Configurazione</b></a></summary>

  * [1.1 Variabili d'ambiente](#11-variabili-dambiente)
  * [1.2 Servizi](#12-servizi)
  * [1.3 Nomi dei dispositivi](#13-nomi-dei-dispositivi)

  </details>

  <details>
  <summary><a href="#2-cosa-legge"><b>2. Cosa legge</b></a></summary>

  * [2.1 Da ZTNET](#21-da-ztnet)
  * [2.2 Dal servizio ZeroTier locale](#22-dal-servizio-zerotier-locale)
  * [2.3 Metriche del traffico](#23-metriche-del-traffico)

  </details>

  <details>
  <summary><a href="#3-storico-ed-eventi"><b>3. Storico ed eventi</b></a></summary>
  </details>

  <details>
  <summary><a href="#4-privacy"><b>4. Privacy</b></a></summary>
  </details>

  <details>
  <summary><a href="#5-sviluppo"><b>5. Sviluppo</b></a></summary>
  </details>

* [Licenza](#licenza)

---

## Immagini

#### La mappa: tu, l'hub e una corsia per ogni stato

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/overview.png" width="100%">
</p>

#### Un dispositivo, in parole semplici

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/map.png" width="100%">
</p>

#### Tutti i dispositivi e i loro dettagli tecnici

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/devices.png" width="100%">
</p>

#### Latenza, traffico e disponibilità nel tempo

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/stats.png" width="100%">
</p>

#### Tema scuro

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/dark.png" width="100%">
</p>

#### Su un telefono

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/phone.png" width="320">
</p>

#### Una rete grande, vista da lontano: ogni dispositivo nella corsia del suo stato, quelli di ogni persona insieme

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/netmap/main/imgs/big.png" width="100%">
</p>

---

## Funzionalità

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/globe.png" width="32"></td>
<td valign="middle" width="45%"><b>Una mappa della rete</b><br>l'hub e una corsia per stato (diretto, online, relay, nessuna risposta, offline, inattivo), con i dispositivi di ogni persona insieme sotto il suo nome.</td>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/zap.png" width="32"></td>
<td valign="middle" width="45%"><b>In tempo reale</b><br>dopo ogni controllo una nuova istantanea viene inviata a tutte le pagine aperte, tramite Server-Sent Events.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/activity.png" width="32"></td>
<td valign="middle"><b>Una latenza che dice qualcosa</b><br>mediana, 95° percentile e jitter, e ogni dispositivo confrontato con sé stesso la settimana prima.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/triangle-alert.png" width="32"></td>
<td valign="middle"><b>Prima le parole semplici</b><br>"Online", "tramite un relay": prima lo stato, poi latenza, IP e versioni subito sotto, senza nascondere niente.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/layers.png" width="32"></td>
<td valign="middle"><b>Configurato, ricevuto, applicato</b><br>DNS, rotte e indirizzi seguiti dal controller fino all'hub, così vedi dove si interrompe la catena.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/list-plus.png" width="32"></td>
<td valign="middle"><b>Cosa è cambiato</b><br>disconnessioni, cambi di percorso e picchi di latenza; tre dispositivi che cadono insieme sono un solo incidente, non tre.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/hard-drive.png" width="32"></td>
<td valign="middle"><b>Elenco dei servizi</b><br>cosa puoi raggiungere all'interno della rete, come collegarti e se in questo momento risponde.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/key-round.png" width="32"></td>
<td valign="middle"><b>In sola lettura per scelta</b><br>chiunque sia nella rete può aprirla; l'autorizzazione dei membri resta in ZTNET.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/shield-check.png" width="32"></td>
<td valign="middle"><b>Privata dove conta</b><br>gli IP pubblici servono al server per distinguere la LAN da internet, e non vengono mai inviati al browser.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/package.png" width="32"></td>
<td valign="middle"><b>Un solo file da eseguire</b><br>il server è un unico bundle senza <code>node_modules</code>; l'immagine è amd64 e arm64.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/sliders-horizontal.png" width="32"></td>
<td valign="middle"><b>Leggibile da tutti</b><br>ogni stato ha un colore, un'icona e una parola, mai il solo colore; contrasto AA in entrambi i temi, utilizzabile da tastiera e con screen reader, e niente che si muove.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/tag.png" width="32"></td>
<td valign="middle"><b>Inglese e italiano</b><br>una parola per ogni concetto in entrambe le lingue, tema chiaro, scuro o di sistema, e un layout pensato sia per il desktop sia per i telefoni.</td>
</tr>
</table>

---

## Avvio rapido

Provala senza una rete ZeroTier: il mock avvia un finto ZTNET e un finto servizio ZeroTier con dati di prova. Per compilare l'app web serve [Flutter](https://docs.flutter.dev/get-started) 3.47 o successivo.

```bash
git clone https://github.com/ales-drnz/netmap.git
cd netmap
npm install
npm run build:web
npm run dev
```

Apri `http://localhost:8082`. `npx tsx mock/dev.ts 50` aggiunge altri cinquanta dispositivi.

---

## Guida

### 1. Configurazione

#### 1.1 Variabili d'ambiente

| Variabile | Predefinito | Descrizione |
| :--- | :--- | :--- |
| `ZTNET_URL` | `http://ztnet:3000` | indirizzo di ZTNET, dall'interno della rete Docker |
| `ZTNET_API_TOKEN` | — | **obbligatoria**. Resta sul server |
| `ZTNET_NETWORK_ID` | — | **obbligatoria**. L'id della rete di 16 caratteri |
| `HUB_NODE_NAME` | — | nome o indirizzo del membro disegnato al centro, di solito l'host. Se manca, al centro c'è la rete stessa |
| `ZT_SERVICE_URL` | `http://127.0.0.1:9993` | servizio ZeroTier locale. Legge il token dal volume `zerotier` montato |
| `ZT_AUTHTOKEN` | — | token del servizio ZeroTier, se il volume non è montato. Ha la precedenza sul file |
| `ZT_AUTHTOKEN_FILE` | `/var/lib/zerotier-one/authtoken.secret` | da dove viene letto il token |
| `NETMAP_UID` / `NETMAP_GID` | `1000` | utente e gruppo a cui passa Netmap dopo aver letto il token come root. Con `NETMAP_KEEP_ROOT=1` resta root |
| `SERVICES_FILE` | `services.json` accanto al server | servizi mostrati nel pannello della home, apribili con un tocco, vedi [1.2](#12-servizi) |
| `QUICK_LINKS` | — | alternativa rapida a `services.json`: `Name=URL,Name=URL` |
| `SHOW_OFFLINE` | `true` | con `false` i dispositivi offline sono nascosti; non vengono nemmeno inviati al browser |
| `POLL_SECONDS` | `20` | ogni quanto viene interrogato ZTNET (minimo 5) |
| `SPIKE_MS` | `150` | una latenza sopra questo valore, e almeno tre volte la mediana recente, è un picco |
| `ONLINE_WINDOW_MINUTES` | `5` | "visto negli ultimi N minuti" significa online, quando ZTNET non fornisce uno stato |
| `HISTORY_FILE` | `/data/history.json` | dove viene salvato lo storico. Se la cartella non è scrivibile, lo storico resta in memoria |
| `SAVE_SECONDS` | `120` | ogni quanto viene salvato lo storico (minimo 30); viene salvato anche allo spegnimento |
| `PORT` | `8082` | porta di ascolto, nella rete del container di ZeroTier |
| `BIND_HOST` | `0.0.0.0` | indirizzo di ascolto |

#### 1.2 Servizi

Monta un `services.json` (vedi [`services.example.json`](https://github.com/ales-drnz/netmap/blob/HEAD/services.example.json)) in `/app/services.json`:

```json
[
  {
    "name": "Jellyfin",
    "url": "http://10.147.17.10:8096",
    "description": "Movies and shows",
    "app": "Jellyfin for iOS, Android and TV",
    "host": "nas",
    "color": "#aa5cc3"
  }
]
```

Solo `name` e `url` sono obbligatori. `host` è il membro su cui gira il servizio, così la pagina può dire che un servizio non risponde perché il suo host è offline. A ogni controllo il server apre una connessione TCP verso ogni indirizzo configurato, e verso nient'altro: la pagina dice se il servizio **risponde**, non se funziona per te.

**Icone.** Netmap mostra ogni servizio con la sua icona, che il server cerca da solo: legge l'icona dichiarata dalla pagina del servizio (`<link rel="icon">`, `apple-touch-icon`), oppure `/favicon.ico`, e la serve da Netmap stesso, così il browser non contatta mai il servizio per ottenerla. La ricerca resta sull'indirizzo configurato (stesso schema, host e porta; redirect solo al suo interno), accetta solo PNG, ICO, JPEG, GIF o WebP fino a 256 KB (niente SVG), e viene eseguita al massimo una volta al giorno per servizio. Senza un'icona la pagina mostra l'iniziale del servizio in `color`. Per scegliere l'icona da te, aggiungi `"icon"`: un URL `http(s)`, oppure un file immagine accanto a `services.json` (per esempio `"icon": "icons/jellyfin.png"`).

#### 1.3 Nomi dei dispositivi

Proprietario e tipo di dispositivo si ricavano dal nome del membro. La convenzione consigliata è `persona-tipo[-qualificatore]`, tutto in minuscolo: `alice-pc`, `alice-phone-work`, `bob-tablet`, `home-tv`, `carol-pc-2`.

Il tipo viene riconosciuto in qualsiasi punto del nome, quindi funzionano anche `PC-Dave` e `LAPTOP-Erin`. Il proprietario è la prima parte che non è un tipo, e le cifre finali vengono ignorate nel raggruppamento (`carol2-pc` finisce con `carol`). Tipi e sinonimi riconosciuti:

| Tipo | Parole |
| :--- | :--- |
| PC | pc, desktop, computer, workstation, imac |
| Portatile | laptop, notebook, macbook |
| Telefono | phone, iphone, android, smartphone, pixel, galaxy |
| Tablet | tablet, ipad |
| TV | tv, chromecast, firestick, appletv, shield |
| Server | server, nas, controller, pi, raspberry, vm, proxmox |
| Console | console, ps5, xbox, switch, steamdeck |
| Altro | iot, cam, printer, sensor |

Sulla mappa, nella corsia di ogni stato, i dispositivi di una persona stanno insieme; quando sono due o più, sopra di loro compare il nome del proprietario.

### 2. Cosa legge

#### 2.1 Da ZTNET

L'elenco dei membri (nome, indirizzi, autorizzazione, ultimo accesso), la configurazione della rete (rotte, DNS, pool di indirizzi, MTU, privacy) e le note e le etichette che hai scritto sui membri. I membri in attesa di autorizzazione sono elencati come **richieste di accesso**, separati dai dispositivi: Netmap non autorizza mai nessuno, quello resta in ZTNET.

#### 2.2 Dal servizio ZeroTier locale

Con il volume `zerotier` montato, `GET /peer`, `/status` e `/network` forniscono:

- **latenza** e **tipo di percorso**: `lan` (stessa rete fisica), `wan` (diretto via internet) o `relay` (nessun percorso diretto). La REST API di ZTNET non ha uno stato della connessione, quindi senza il servizio locale relay e diretto non si possono distinguere;
- **versione del client**, confrontata in tutta la rete: Netmap non dice mai che una versione è "obsoleta", dice "qualcuno nella rete usa la 1.14.2";
- **percorsi half-open**: noi continuiamo a inviare, il dispositivo ha smesso di rispondere;
- **percorsi attivi** e la famiglia di indirizzi;
- **stato del servizio**: fallback su TCP in corso, relay TCP forzato, port mapping disattivato;
- **cosa è arrivato all'hub**: la rete come l'ha ricevuta l'hub, da confrontare con quella configurata dal controller.

Le radici di ZeroTier (`PLANET`, `MOON`) non sono dispositivi e vengono ignorate.

#### 2.3 Metriche del traffico

ZeroTier conta i **pacchetti** per dispositivo, non i byte, e Netmap li chiama pacchetti. I byte esistono per il nodo intero, divisi tra UDP e TCP: il traffico su TCP ha rinunciato al percorso diretto, quindi la sua quota è un indice di salute.

Da ZeroTier 1.16.1 le metriche sono disattivate per impostazione predefinita. Attivale in `/var/lib/zerotier-one/local.conf` del container di ZeroTier e riavvialo:

```json
{ "settings": { "enableMetrics": true } }
```

I contatori di ZeroTier stanno in memoria e si azzerano al riavvio; Netmap salva le differenze giornaliere, quindi i grafici a 30 giorni si riempiono a partire dal giorno in cui le attivi.

### 3. Storico ed eventi

Lo storico è tenuto in memoria e salvato in `HISTORY_FILE` in modo atomico (file temporaneo, poi rinomina), e anche allo spegnimento. Contiene:

- gli ultimi 90 campioni di latenza per dispositivo, per le sparkline;
- 24 ore di disponibilità in 60 intervalli da 24 minuti;
- un istogramma della latenza a 30 giorni per dispositivo, così mediana e 95° percentile si possono confrontare con la settimana precedente;
- gli ultimi eventi.

Gli eventi nascono dal confronto di ogni controllo con il precedente: disconnessioni, riconnessioni, passaggi diretto ↔ relay, picchi di latenza (solo sul fronte di salita) e richieste di accesso. Tre o più dispositivi che cadono nello stesso controllo diventano un solo incidente, perché il problema è uno, di solito la connessione dell'hub.

Finché lo storico non si riempie, gli spazi vuoti restano vuoti: la pagina non mostra mai dati che non ha.

### 4. Privacy

Chiunque sia nella rete può aprire la pagina, quindi:

- il **token ZTNET** resta sul server; il browser parla solo con Netmap;
- gli **indirizzi IP pubblici** dei dispositivi (`paths[].address`, `surfaceAddresses`) servono al server per distinguere la LAN da internet e non vengono mai inviati al browser: rivelano da dove si connette una persona;
- la pagina è **in sola lettura**: nessuna azione al suo interno modifica la rete.

Ogni membro vede comunque i nomi e gli indirizzi ZeroTier degli altri membri autorizzati.

### 5. Sviluppo

```text
server/src   TypeScript server: sources/ (ZTNET, ZeroTier), history/, snapshot.ts, http.ts
app/         Flutter web app (Material 3 Expressive), English and Italian
  lib/data     the API contract in Dart (mirrors shared/api.ts), live updates, the logic
  lib/map      the map: the hub, a lane per state, layout and drawing
  lib/pages    home, devices, activity, network
  lib/l10n     translations and the glossary (GLOSSARY.md)
shared/      the API contract (TypeScript), the server's source of truth
mock/        fake ZTNET and ZeroTier service for development and tests
```

```bash
npm run dev          # mock network + server on :8082 (serves app/build/web)
npm run dev:web      # the app with hot reload on :8083, API proxied to :8082
npm test             # server: unit and end-to-end tests
npm run test:app     # app: unit, widget, accessibility and golden tests
npm run check        # types (server) and flutter analyze (app)
npm run lint
npm run build        # dist/server.mjs + dist/web
```

L'app si compila con `flutter build web --wasm --no-web-resources-cdn` (vedi `scripts/build-web.mjs`): il browser riceve WebAssembly dove può e JavaScript altrimenti, e niente viene caricato da una CDN. I dati in tempo reale arrivano da `/api/stream` (Server-Sent Events), con il polling di `/api/nodes` come fallback.

Gli screenshot qui sopra sono disegnati dall'app stessa in `app/test/readme`: dopo una modifica visiva, `cd app && flutter test --update-goldens test/readme test/goldens` li aggiorna insieme ai golden test.

`node dist/server.mjs` esegue la build ovunque ci sia Node.js 22+. L'immagine Docker viene compilata da GitHub Actions a ogni push su `main` (`:latest`).

Le **release** seguono il [Semantic Versioning](https://semver.org) e sono elencate nel [changelog](https://github.com/ales-drnz/netmap/blob/HEAD/CHANGELOG.md). Per pubblicarne una: imposta la versione in `package.json` (`npm version X.Y.Z --no-git-tag-version`), aggiungi una sezione in cima al changelog, fai il commit, poi pusha un tag `vX.Y.Z`: la CI compila le immagini `X.Y.Z` e `X.Y`. La versione in esecuzione è mostrata nel menu `⋮` dell'app.

---

## Licenza

Il progetto è **BSD 3-Clause**, in [LICENSE](https://github.com/ales-drnz/netmap/blob/HEAD/LICENSE). Font inclusi: Roboto Flex e Roboto Mono, sotto **SIL Open Font License 1.1** (`app/assets/fonts`), e Material Symbols, sotto **Apache License 2.0**. Flutter e i suoi pacchetti mantengono le proprie licenze, elencate in `assets/NOTICES` dell'app.

---

*Sviluppato da Alessandro Di Ronza*
