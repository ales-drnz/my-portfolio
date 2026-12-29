---
source: 274d46108658
---

<picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/banner.svg" width="100%" alt="Netmap. Una mappa e una dashboard in tempo reale per la tua rete ZeroTier."></picture>

Una pagina web per i membri di una rete ZeroTier privata gestita con [ZTNET](https://ztnet.network). Mostra chi è connesso, come e quanto bene, e i servizi raggiungibili dentro la rete. È in sola lettura: niente nella pagina modifica la rete.

<p><a href="#installazione"><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/link_install.svg" width="107" alt="Installa"></picture></a><a href="https://github.com/ales-drnz/netmap/blob/HEAD/doc/guide.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/link_guide.svg" width="107" alt="Guida"></picture></a><a href="https://github.com/ales-drnz/netmap/blob/HEAD/CHANGELOG.md"><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/link_changelog.svg" width="140" alt="Changelog"></picture></a></p>

<picture class="dark:hidden"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/overview.webp" width="100%" alt="La mappa: l'hub, collegato a una corsia per ogni stato, con il numero e i suoi dispositivi. A sinistra come sei connesso, il tuo indirizzo e i servizi"></picture><picture class="hidden dark:block"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/dark.webp" width="100%" alt="La mappa: l'hub, collegato a una corsia per ogni stato, con il numero e i suoi dispositivi. A sinistra come sei connesso, il tuo indirizzo e i servizi"></picture>

---

## Funzionalità

<table>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/icon_1.svg" width="28" align="absmiddle" alt=""></picture> Una mappa della rete</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/feature_1.svg" width="100%" alt="La mappa di una piccola rete, con dispositivi di esempio: l'hub a sinistra, collegato a una corsia per ogni stato. Quattro dispositivi sono diretti, due passano da un relay e uno di questi sei tu, uno non risponde, quattro sono offline e uno è inattivo da più di 7 giorni"></picture></p>
<p>Una corsia per ogni stato, con i dispositivi di una persona fianco a fianco e un anello attorno al tuo.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/icon_2.svg" width="28" align="absmiddle" alt=""></picture> Diretto o tramite relay</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/feature_2.svg" width="100%" alt="Quattro percorsi dall'hub, con valori di esempio: uno sulla rete locale a 3 ms, uno su internet a 64 ms, uno tramite relay, che non ha una latenza da mostrare, e uno in cui l'hub invia ma non riceve nulla da 2 minuti, quindi il dispositivo non risponde"></picture></p>
<p>Vedi per quale strada si raggiunge ogni dispositivo, quanto è veloce e quale ha smesso di rispondere.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/icon_3.svg" width="28" align="absmiddle" alt=""></picture> Prima le parole semplici</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/feature_3.svg" width="100%" alt="La pagina di un dispositivo, con valori di esempio: alice-pc, diretto, il computer di Alice. La velocità tipica è 46 ms, è stato visto adesso ed è stato disponibile per il 96,4% delle ultime 24 ore. Seguono i dettagli tecnici: indirizzo, versione, da dove passa e percorsi"></picture></p>
<p>Prima lo stato, la velocità e l'ultimo contatto, poi indirizzi, versioni e percorsi.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/icon_4.svg" width="28" align="absmiddle" alt=""></picture> 24 ore a colpo d'occhio</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/feature_4.svg" width="100%" alt="Le ultime 24 ore di quattro dispositivi di esempio, come strisce di 60 intervalli da 24 minuti: più scuro vuol dire più tempo online, home-tv è rimasta spenta per quattro intervalli, new-laptop non ha dati prima del suo ingresso. Sotto, gli ultimi 90 campioni di latenza di alice-pc: mediana 46 ms, contro i 49 della settimana prima"></picture></p>
<p>Ogni dispositivo ha l'ultimo giorno in una striscia, e la latenza accanto a quella della settimana prima.</p>
</td>
</tr>
<tr></tr>
<tr>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/icon_5.svg" width="28" align="absmiddle" alt=""></picture> Cosa è cambiato</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/feature_5.svg" width="100%" alt="Cinque eventi di esempio, dal più recente. Tre dispositivi caduti insieme sono un solo evento. Poi una latenza di 283 ms dove la mediana è 36, una console che ora passa da un relay, un portatile tornato online e un nuovo dispositivo che chiede di entrare, da autorizzare in ZTNET"></picture></p>
<p>Cadute, ritorni, cambi di percorso, picchi di latenza e richieste di ingresso. I dispositivi che cadono insieme sono un solo evento.</p>
</td>
<td width="50%" valign="top">
<h3><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/icon_6.svg" width="28" align="absmiddle" alt=""></picture> Privata dove conta</h3>
<p><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/feature_6.svg" width="100%" alt="Cosa legge il server e cosa ne arriva al browser. Dei token e dell'indirizzo pubblico dell'hub, niente. Dell'indirizzo pubblico di un dispositivo, solo che è diretto e su IPv4. Nomi, indirizzi ZeroTier, latenza e versioni passano così come sono"></picture></p>
<p>Ogni membro può aprire la pagina, quindi token e indirizzi pubblici restano sul server.</p>
</td>
</tr>
</table>

---

## Installazione

Netmap gira in Docker, accanto a ZeroTier e ZTNET. Condivide la rete del container di ZeroTier, quindi la raggiungi da dentro la tua rete ZeroTier e nessuna porta viene pubblicata sull'host. Aggiungila al file compose degli altri due:

```yaml
services:
  netmap:
    image: ghcr.io/ales-drnz/netmap:latest   # or :0.2 for 0.2.x, or :0.2.0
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

Crea il token API in ZTNET, in *Account → API*. L'ID della rete è il codice di 16 caratteri nella pagina della rete. Poi apri `http://<zerotier-ip-of-the-host>:8082` da qualsiasi dispositivo della rete.

| Parte&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Cosa serve |
| :--- | :--- |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/os_ztnet.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;ZTNET | La sua API REST e un token. I membri e la configurazione arrivano da qui |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/os_zerotier.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;ZeroTier | Il suo volume dati, montato in sola lettura. Latenza, percorsi e versioni arrivano da qui. Senza, la mappa funziona lo stesso ma non distingue i dispositivi diretti da quelli via relay |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/os_docker.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Docker | `amd64` o `arm64`. Oppure Node.js 22 o successivo, [senza Docker](https://github.com/ales-drnz/netmap/blob/HEAD/doc/building.md#run-without-docker) |
| <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/os_web.svg" width="20" align="absmiddle" alt=""></picture>&nbsp;Browser | WebAssembly dove il browser lo supporta, JavaScript altrove. Niente viene caricato da internet |

La [guida](https://github.com/ales-drnz/netmap/blob/HEAD/doc/guide.md#settings) ha tutte le impostazioni, e spiega cosa fare quando [ZeroTier gira altrove](https://github.com/ales-drnz/netmap/blob/HEAD/doc/guide.md#the-zerotier-token). Per provare Netmap senza una rete, [avviala con i dati dimostrativi](https://github.com/ales-drnz/netmap/blob/HEAD/doc/building.md#try-it-with-demo-data).

---

## Uno sguardo dentro

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/title_hub.svg" width="28" align="absmiddle" alt=""></picture> Un dispositivo sulla mappa

<picture class="dark:hidden"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/map.webp" width="100%" alt="La mappa con un dispositivo aperto a sinistra: nessuna risposta, 50 ms tipici, visto adesso, disponibile al 96,3%, poi le ultime 24 ore e la latenza nel tempo"></picture><picture class="hidden dark:block"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/map_dark.webp" width="100%" alt="La mappa con un dispositivo aperto a sinistra: nessuna risposta, 50 ms tipici, visto adesso, disponibile al 96,3%, poi le ultime 24 ore e la latenza nel tempo"></picture>

Tocca un dispositivo e i suoi dettagli si aprono accanto alla mappa. Questo è online in ZTNET, ma ha smesso di rispondere all'hub.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/title_devices.svg" width="28" align="absmiddle" alt=""></picture> Dispositivi

<picture class="dark:hidden"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/devices.webp" width="100%" alt="La pagina Dispositivi: un campo di ricerca, un filtro con il suo numero per ogni stato, i dispositivi raggruppati per persona e i dettagli di quello scelto"></picture><picture class="hidden dark:block"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/devices_dark.webp" width="100%" alt="La pagina Dispositivi: un campo di ricerca, un filtro con il suo numero per ogni stato, i dispositivi raggruppati per persona e i dettagli di quello scelto"></picture>

Tutti i dispositivi, raggruppati per persona. Cerca per nome, persona o indirizzo, o tieni un solo stato.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/title_lan.svg" width="28" align="absmiddle" alt=""></picture> Rete

<picture class="dark:hidden"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/network.webp" width="100%" alt="La pagina Rete: a sinistra i dispositivi online, la latenza tipica, la disponibilità e le cadute. A destra cosa è configurato, ricevuto e applicato, il servizio ZeroTier dell'hub, i tipi di dispositivo e le loro versioni"></picture><picture class="hidden dark:block"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/network_dark.webp" width="100%" alt="La pagina Rete: a sinistra i dispositivi online, la latenza tipica, la disponibilità e le cadute. A destra cosa è configurato, ricevuto e applicato, il servizio ZeroTier dell'hub, i tipi di dispositivo e le loro versioni"></picture>

I numeri di tutta la rete, e DNS, route e indirizzi seguiti da ZTNET fino all'hub, così vedi dove si fermano.

### <picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/title_mobile.svg" width="28" align="absmiddle" alt=""></picture> Su un telefono, e al buio

<table>
<tr>
<td width="25%"><picture class="dark:hidden"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/phone.webp" width="100%" alt="La mappa su un telefono: come sei connesso e i servizi, poi l'hub con le sue corsie che scendono"></picture><picture class="hidden dark:block"><img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/phone_dark.webp" width="100%" alt="La mappa su un telefono: come sei connesso e i servizi, poi l'hub con le sue corsie che scendono"></picture></td>
<td width="75%"><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/dark.webp" width="100%" alt="La mappa nel tema scuro"></picture></td>
</tr>
</table>

Su un telefono le corsie scendono dall'hub. Il tema è chiaro, scuro o quello del sistema, e la pagina è in inglese e in italiano.

---

## Come funziona

<picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/architecture.svg" width="100%" alt="Ogni 20 secondi Netmap legge ZTNET, il servizio ZeroTier locale e i tuoi servizi, registra cosa è cambiato e invia un solo snapshot a ogni pagina aperta tramite Server-Sent Events. La cronologia viene salvata ogni 120 secondi. Nessuna porta è pubblicata sull'host, e nessun token o indirizzo pubblico lascia il server"></picture>

Una sola lettura serve tutte le pagine aperte, quante che siano. La pagina parla solo con Netmap.

---

## Documentazione

- [Guida](https://github.com/ales-drnz/netmap/blob/HEAD/doc/guide.md): impostazioni, servizi, nomi dei dispositivi, cosa legge Netmap, cosa conserva e cosa non invia mai
- [Compilare dai sorgenti](https://github.com/ales-drnz/netmap/blob/HEAD/doc/building.md): dati dimostrativi, comandi, struttura del codice e release
- [CHANGELOG](https://github.com/ales-drnz/netmap/blob/HEAD/CHANGELOG.md)

---

## Licenza

BSD-3-Clause ([LICENSE](https://github.com/ales-drnz/netmap/blob/HEAD/LICENSE)). L'app include font e pacchetti con le loro licenze. La [guida](https://github.com/ales-drnz/netmap/blob/HEAD/doc/guide.md#licenses) le elenca.

ZeroTier e ZTNET appartengono ai rispettivi proprietari. Netmap non è affiliata a loro.

Se l'app ti piace, puoi sostenere il lavoro su [Patreon](https://www.patreon.com/cw/ales_drnz) o [Buy Me a Coffee](https://www.buymeacoffee.com/ales.drnz).

<p><a href="https://ales-drnz.com"><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/foot_author.svg" width="50%" alt="Alessandro Di Ronza"></picture></a><a href="https://claude.com/claude-code"><picture><img src="https://raw.githubusercontent.com/ales-drnz/netmap/HEAD/imgs/figures/foot_claude.svg" width="50%" alt="Fatto con Claude"></picture></a></p>
