---
source: 341fa8902924
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/banner.svg" width="100%" alt="MineSync. Un server Minecraft, condiviso tra amici."></picture>

Un gruppo di amici può condividere un server Minecraft senza che nessuno debba tenere acceso un PC da gioco. Un piccolo hub, per esempio su un NAS, conserva il mondo e la sua storia. Chi vuole giocare preme Gioca: l'app scarica cosa è cambiato, avvia il server su quel PC e salva di nuovo sull'hub. Gli altri entrano dalla vostra rete privata [ZeroTier](https://www.zerotier.com), senza account e senza password.

<p><a href="https://github.com/ales-drnz/minesync/releases/latest"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/link_download.svg" width="136" alt="Scarica"></picture></a><a href="https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/hub.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/link_hub.svg" width="166" alt="Prepara l'hub"></picture></a><a href="https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/app.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/link_guide.svg" width="107" alt="Guida"></picture></a><a href="https://github.com/ales-drnz/minesync/blob/HEAD/CHANGELOG.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

<a href="https://github.com/ales-drnz/minesync/releases/latest"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/home.webp" width="100%" alt="La home dell'app desktop: ogni server con il suo stato, chi sta giocando e cosa è successo di recente"></picture></a>

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Un host alla volta</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/feature_1.svg" width="100%" alt="Il lock di un server in 4 minuti, con tempi di esempio. alice ospita, e il suo PC manda un segno di vita ogni 20 secondi finché non si spegne. Dopo 90 secondi di silenzio il server risulta Non risponde. Prima bob veniva rifiutato, ora può prendere il server"></picture></p>
<p>Due persone non ospitano mai lo stesso server. Dopo 90 secondi di silenzio, può subentrare qualcun altro.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> Salvato mentre giochi</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/feature_2.svg" width="100%" alt="Una linea del tempo di 16 minuti. Il gioco va avanti sempre, e ogni 5 minuti parte un caricamento. Un salvataggio ha quattro passaggi: save-off, save-all flush, una copia di cosa è cambiato, save-on. Le modifiche vengono poi caricate al 70 percento della velocità misurata"></picture></p>
<p>Ogni 5 minuti l'app carica cosa è cambiato, con un limite che lascia banda al gioco.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Una cronologia completa</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/feature_3.svg" width="100%" alt="Otto serate da due ore, con un salvataggio ogni 5 minuti. L'hub tiene 24 versioni di oggi, 6 di ieri e 1 per ciascuno dei cinque giorni prima. Sotto, ripristinare la versione 56 aggiunge la 58 con gli stessi file, e la 57 resta"></picture></p>
<p>Ogni salvataggio è una versione da confrontare, ripristinare o scaricare. Tornare indietro non cancella mai quelle più recenti.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> Niente perso a sorpresa</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/feature_4.svg" width="100%" alt="Quattro casi e la risposta. La tua copia ha modifiche mai arrivate all'hub: l'app te lo chiede. Un caricamento da una versione vecchia viene rifiutato, e anche uno che toglie più di metà dei file. Se l'hub è spento quando chiudi, l'app riprova"></picture></p>
<p>Le modifiche mai arrivate all'hub vengono conservate e mostrate. I caricamenti che annullerebbero il lavoro di altri vengono rifiutati.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> Mod da Modrinth</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/feature_5.svg" width="100%" alt="Cinque mod di un server di esempio, con il loro lato. Fabric API, Create e Jade sono per il server e per i giocatori, Chunky solo per il server, Iris Shaders solo per i giocatori. L'hub crea il pacchetto per i giocatori dalla versione 57"></picture></p>
<p>Aggiungi, aggiorna e togli le mod con le loro dipendenze. L'hub crea il pacchetto che serve ai tuoi amici, per Prism Launcher.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Un indirizzo per server</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/feature_6.svg" width="100%" alt="L'indirizzo zerotier.survival.internal porta a 10.147.17.21 il venerdì, quando ospita alice, e a 10.147.17.34 il sabato, quando ospita bob. Minecraft chiede il nome all'hub, e il gioco va diretto al PC di chi ospita sulla porta 25565"></picture></p>
<p>Un DNS facoltativo nell'hub fa puntare un solo nome a chi ospita stasera.</p>
</td>
</tr>
</table>

L'hub può anche annunciare su [Telegram](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/hub.md#telegram) quando un server apre e chiude. Le app sono in inglese e in italiano.

---

## Installazione

Servono un hub per il gruppo e l'app su ogni PC che ospita. Tutti entrano nella stessa rete ZeroTier, gestita con [ZTNET](https://ztnet.network), che dice all'hub chi è chi.

| Parte&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Minimo&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Cosa ottieni |
| :--- | :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/os_hub.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;L'hub | Linux con Docker | Un'immagine per `amd64` o `arm64`, o un binario da usare senza Docker |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/os_windows.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Windows | 10 22H2 | Un installer per `x64` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/os_apple.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;macOS | 13 | Un `.dmg` per Apple silicon o per Intel |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/os_linux.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Linux | glibc 2.31 | Una `.AppImage` per `x64` o `arm64` |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/os_web.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Browser | Uno attuale | Niente: le pagine dell'hub sono su `http://<hub-ip>:8084` |

**L'hub.** Copia [`docker-compose.example.yml`](https://github.com/ales-drnz/minesync/blob/HEAD/deploy/docker-compose.example.yml) su una macchina sempre accesa, come `docker-compose.yml`, e compila i valori `<...>`. Poi avvialo, fallo entrare nella tua rete e autorizzalo in ZTNET:

```bash
docker compose up -d
docker compose exec zerotier zerotier-cli join <network-id>
```

Si raggiunge solo da dentro la tua rete ZeroTier. La [guida dell'hub](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/hub.md) ha tutti i passaggi e tutte le variabili.

**L'app.** Apri `http://<hub-ip>:8084/dl` e scaricala, o prendila dalla [pagina delle release](https://github.com/ales-drnz/minesync/releases/latest). Al primo avvio, inserisci l'indirizzo dell'hub. I pacchetti per Windows e macOS non sono firmati, quindi la prima volta il sistema può avvisarti.

Da lì in poi l'app si aggiorna dal tuo hub. Controlla la firma di ogni aggiornamento, e torna alla versione precedente se la nuova non parte.

Funzionano i server Vanilla, Fabric, Quilt, Forge, NeoForge e Paper. L'app trova un Java adatto sul PC, o ti dice quale installare.

---

## Uno sguardo dentro

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/title_stadia_controller.svg" width="28" align="absmiddle" alt=""></picture> La tua sessione

<picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/session.webp" width="100%" alt="La pagina di una sessione: i passaggi da Aggiorna a Stop, la console del server e i giocatori online"></picture>

Mentre ospiti vedi i passaggi, la console con filtri e comandi, e chi è online. Dopo un crash il server riparte, al massimo due volte. Dopo 30 minuti senza nessuno online si ferma da solo. Sono valori predefiniti che puoi cambiare.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/title_extension.svg" width="28" align="absmiddle" alt=""></picture> Mod

<picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/mods.webp" width="100%" alt="La scheda Mod di un server: le mod installate con le icone, il loro lato e gli aggiornamenti compatibili"></picture>

Gli aggiornamenti sono compatibili con la versione di Minecraft e il loader del server. Le tue modifiche aspettano in una lista e si applicano insieme. Un nuovo server nasce da zero, da un modpack o da una cartella che hai già.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/title_history.svg" width="28" align="absmiddle" alt=""></picture> Cronologia

<picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/history.webp" width="100%" alt="La scheda Storia: ogni versione con l'autore, l'ora e i file aggiunti, modificati e rimossi"></picture>

Di base l'hub tiene le ultime 30 versioni, tutte quelle delle ultime 24 ore e una al giorno per 7 giorni.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/title_dns.svg" width="28" align="absmiddle" alt=""></picture> L'hub nel browser

<picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/hub.webp" width="100%" alt="Le pagine web dell'hub: i server, chi sta giocando e le ultime attività"></picture>

Ogni membro vede i server, la loro cronologia e i download. Gli admin cambiano le regole da qui, e niente richiede un riavvio.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/title_mobile.svg" width="28" align="absmiddle" alt=""></picture> Su un telefono

<table>
<tr>
<td width="33%"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/phone-home.webp" width="100%" alt="I server nel browser di un telefono"></picture></td>
<td width="33%"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/phone-server.webp" width="100%" alt="La pagina di un server su un telefono, con l'indirizzo per entrare"></picture></td>
<td width="33%"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/phone-download.webp" width="100%" alt="I download dell'app su un telefono"></picture></td>
</tr>
</table>

Le stesse pagine si adattano al telefono, così vedi chi sta giocando da qualsiasi punto della rete.

---

## Come funziona

<picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/architecture.svg" width="100%" alt="Da Play a Stop. Play: l'app prende il lock, riceve i file cambiati e avvia il server, e l'hub prova la sua porta. Mentre giochi: gli amici entrano direttamente da chi ospita, con un segno di vita ogni 20 secondi e una versione ogni 5 minuti. Stop: la versione finale, poi il lock è libero"></picture>

Il gioco non passa mai dall'hub: gli amici si collegano al PC di chi ospita. Prima del passaggio 1 l'app confronta la tua cartella con l'hub. Se rischi di perdere tue modifiche, si ferma lì e ti chiede cosa fare.

---

## Documentazione

- [Gestire l'hub](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/hub.md): Docker, variabili, DNS, Telegram, backup e l'area Admin
- [L'app e la riga di comando](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/app.md): installazione, gioco, cronologia, impostazioni e problemi comuni
- [Modpack](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/modpacks.md): mod, nuovi server e il pacchetto per i giocatori
- [Privacy](https://github.com/ales-drnz/minesync/blob/HEAD/docs/guide/hub.md#privacy): cosa resta da te e a cosa si collega MineSync
- [Compilare dai sorgenti](https://github.com/ales-drnz/minesync/blob/HEAD/docs/building.md): provarla su un solo PC, i pacchetti e i controlli
- [CHANGELOG](https://github.com/ales-drnz/minesync/blob/HEAD/CHANGELOG.md)

---

## Licenza

BSD-3-Clause ([LICENSE](https://github.com/ales-drnz/minesync/blob/HEAD/LICENSE)). L'app include i font Atkinson Hyperlegible e JetBrains Mono, con licenza SIL Open Font License 1.1. Flutter e i suoi pacchetti mantengono le loro licenze.

MineSync non è un prodotto ufficiale di Minecraft, e non è affiliata a Mojang o Microsoft.

Se l'app ti piace, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/minesync/HEAD/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
