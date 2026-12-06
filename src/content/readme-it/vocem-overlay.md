---
source: 2a2160ef9919
subtitle: "Overlay vocale di Discord disegnato dentro il gioco, per Linux."
---

<table>
<tr>
<td valign="middle" width="90"><img src="https://raw.githubusercontent.com/ales-drnz/vocem-overlay/master/imgs/vocem-overlay.png" width="70" alt="logo"></td>
<td valign="middle"><code>vocem-overlay</code> mostra chi è nel tuo canale vocale di Discord, chi sta parlando e i messaggi diretti che ricevi, <b>dentro l'immagine stessa del gioco</b> invece che in una finestra sopra di essa. A metterlo lì sono un layer Vulkan e un interposer OpenGL, e un piccolo daemon tiene la connessione con Discord. Non è un client Discord e non è affiliato a Discord Inc.</td>
</tr>
</table>

---

## Installazione

### Arch Linux e derivate

```bash
git clone --recurse-submodules https://github.com/ales-drnz/vocem-overlay.git
cd vocem-overlay/packaging
makepkg -si
```

Poi **esci dalla sessione e rientra**. La parte OpenGL raggiunge i giochi tramite una
variabile che la sessione imposta al login, quindi tutto ciò che è già in esecuzione,
Steam compreso, non la ha ancora.

`PKGBUILD` compila dalla release con tag. Per compilare il tuo clone così com'è, usa
`makepkg -p PKGBUILD.local -si`.

### Altrove, senza root

Il prefisso si indica in fase di configurazione, non di installazione: due percorsi --
quello della raccolta di emoji a colori e il fallback per i container della libreria
dell'overlay -- vengono compilati a partire da esso, e `cmake --install --prefix`
sposta i file senza spostare quei percorsi.

```bash
git clone --recurse-submodules https://github.com/ales-drnz/vocem-overlay.git
cd vocem-overlay
cmake -S . -B build -G Ninja -DCMAKE_INSTALL_PREFIX=$HOME/.local -DVOCEM_ENABLE_BY_DEFAULT=ON
cmake --build build
cmake --install build
install -Dm644 build/packaging/vocemd.service ~/.config/systemd/user/vocemd.service
install -Dm644 build/packaging/50-vocem.conf ~/.config/environment.d/50-vocem.conf
systemctl --user enable --now vocemd
```

Entrambi i file installati vengono generati con il prefisso al loro interno. `~/.local/lib`
non è nel percorso di ricerca di nessun loader, quindi anche il file d'ambiente deve
indicarlo perché il layer Vulkan trovi la sua libreria: aggiungi `LD_LIBRARY_PATH=${LD_LIBRARY_PATH}:$HOME/.local/lib`
a `~/.config/environment.d/50-vocem.conf`, poi esci dalla sessione e rientra.

Per i giochi a 32 bit, vedi [Giochi a 32 bit](#7-giochi-a-32-bit).

## Requisiti

| | Minimo | Note |
| :--- | :--- | :--- |
| **Desktop** | qualsiasi Linux con X11 o Wayland | l'overlay è dentro il gioco, quindi il compositor non è coinvolto |
| **Grafica** | Vulkan 1.0, oppure OpenGL 3.0 e OpenGL ES 2.0 | `vulkan-icd-loader`. Entrambi i percorsi possono essere attivi insieme |
| **Discord** | il client desktop, in esecuzione | il client da browser non espone un socket RPC locale |
| **Compilazione** | CMake 3.20, C++17, Ninja | più `vulkan-headers`, `qt6-base`, `qt6-declarative`, `qt6-svg`, `fontconfig` e `curl`; i test richiedono anche `libx11`, `zlib`, `bwrap` e `python3` |
| **Giochi a 32 bit** | una toolchain `-m32` e Vulkan a 32 bit | `lib32-gcc-libs` e `lib32-vulkan-icd-loader` su Arch |

---

## Indice

* [Immagini](#immagini)
* [Funzionalità](#funzionalità)
* [Avvio rapido](#avvio-rapido)
* [Guida](#guida)
  <details>
  <summary><a href="#1-come-portarlo-in-un-gioco"><b>1. Come portarlo in un gioco</b></a></summary>

  * [1.1 Vulkan](#11-vulkan)
  * [1.2 OpenGL](#12-opengl)
  * [1.3 In quali applicazioni compare](#13-in-quali-applicazioni-compare)
  * [1.4 Giochi che sono a loro volta Flatpak](#14-giochi-che-sono-a-loro-volta-flatpak)
  * [1.5 Giochi con anti-cheat](#15-giochi-con-anti-cheat)

  </details>

  <details>
  <summary><a href="#2-la-finestra-delle-impostazioni"><b>2. La finestra delle impostazioni</b></a></summary>

  * [2.1 Posizione e dimensione](#21-posizione-e-dimensione)
  * [2.2 Aspetto](#22-aspetto)
  * [2.3 Il file di configurazione](#23-il-file-di-configurazione)

  </details>

  <details>
  <summary><a href="#3-il-daemon"><b>3. Il daemon</b></a></summary>

  * [3.1 Autorizzazione](#31-autorizzazione)
  * [3.2 Immagini del profilo](#32-immagini-del-profilo)
  * [3.3 Leggerlo da un terminale](#33-leggerlo-da-un-terminale)

  </details>

  <details>
  <summary><a href="#4-variabili-dambiente"><b>4. Variabili d'ambiente</b></a></summary>
  </details>

  <details>
  <summary><a href="#5-quanto-costa-a-un-gioco"><b>5. Quanto costa a un gioco</b></a></summary>
  </details>

  <details>
  <summary><a href="#6-giochi-opengl"><b>6. Giochi OpenGL</b></a></summary>
  </details>

  <details>
  <summary><a href="#7-giochi-a-32-bit"><b>7. Giochi a 32 bit</b></a></summary>
  </details>
* [Risoluzione dei problemi](#risoluzione-dei-problemi)
* [Disinstallazione](#disinstallazione)
* [Compilare dai sorgenti](#compilare-dai-sorgenti)
* [Nome e licenza](#nome-e-licenza)

---

## Immagini

#### Dentro un gioco

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/vocem-overlay/master/imgs/in-game.png" width="100%">
</p>

#### Il pannello, su una mappa del tuo schermo

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/vocem-overlay/master/imgs/settings-panel.png" width="100%">
</p>

#### L'aspetto, in anteprima prima di applicarlo

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/vocem-overlay/master/imgs/settings-appearance.png" width="100%">
</p>

#### Tutte le applicazioni in cui è stato caricato, e cosa ha deciso

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/vocem-overlay/master/imgs/settings-applications.png" width="100%">
</p>

#### L'icona nel vassoio mostra il tuo stato vocale

<p align="center">
  <img src="https://raw.githubusercontent.com/ales-drnz/vocem-overlay/master/imgs/settings-tray.png" width="100%">
</p>

---

## Funzionalità

<table>
<tr>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/layers.png" width="32"></td>
<td valign="middle" width="45%"><b>Parte del frame</b><br>disegnato nel framebuffer stesso del gioco, quindi lo schermo intero esclusivo non può coprirlo e nessun compositor decide dove va.</td>
<td valign="middle" width="48"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/zap.png" width="32"></td>
<td valign="middle" width="45%"><b>Si attiva una volta</b><br>niente opzioni di avvio per ogni gioco e nessun compositor annidato.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/activity.png" width="32"></td>
<td valign="middle"><b>Stato vocale in tempo reale</b><br>chi è nel canale, chi sta parlando, chi ha il microfono o l'audio disattivato.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/music.png" width="32"></td>
<td valign="middle"><b>Messaggi diretti</b><br>il mittente, la sua immagine del profilo e il testo, per quanti secondi scegli tu.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/sliders-horizontal.png" width="32"></td>
<td valign="middle"><b>Impostazioni in tempo reale</b><br>posizione, dimensione, opacità, colori e spaziatura arrivano a un gioco in esecuzione un paio di secondi dopo averle applicate.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/scale.png" width="32"></td>
<td valign="middle"><b>Dimensionato sul tuo schermo</b><br>una frazione fissa dell'altezza dello schermo, così resta uguale quando un gioco cambia risoluzione.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/cpu.png" width="32"></td>
<td valign="middle"><b>Compatibile con HDR</b><br>su una swapchain HDR10 o scRGB i colori vengono codificati per quella invece di risultare sovraesposti.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/audio-lines.png" width="32"></td>
<td valign="middle"><b>Nomi completi</b><br>emoji a colori, simboli, greco, cirillico e punteggiatura CJK, da font inclusi nel binario.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/shield-check.png" width="32"></td>
<td valign="middle"><b>Un solo daemon, fuori dai giochi</b><br>tiene lui la connessione con Discord. Il codice iniettato in un gioco non apre socket e non decodifica immagini.</td>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/terminal.png" width="32"></td>
<td valign="middle"><b>Ti dice il perché</b><br>ogni applicazione in cui è stato caricato ha una riga che dice su cosa si è basato il rilevamento.</td>
</tr>
<tr>
<td valign="middle"><img src="https://raw.githubusercontent.com/ales-drnz/svg-icons/main/png/package.png" width="32"></td>
<td valign="middle" colspan="3"><b>Anche i giochi Flatpak</b><br>un'estensione Vulkan layer raggiunge i giochi installati come Flatpak, che né il preload della sessione né il manifest del layer sull'host possono raggiungere.</td>
</tr>
</table>

---

## Avvio rapido

1. Installa, poi esci dalla sessione e rientra.
2. Apri la finestra delle impostazioni con `vocem-config`.
3. Premi il pulsante che ti propone.
4. Accetta la richiesta di autorizzazione nel client Discord.
5. Entra in un canale vocale e avvia un gioco.

La finestra dice sempre in che stato sono le cose, e propone un'azione:

* **Avvia**, quando il daemon non è in esecuzione.
* **Connetti a Discord**, quando il permesso è stato negato.
* **Riconnetti a Discord**, in Informazioni, quando il permesso va sostituito.

---

## Guida

### 1. Come portarlo in un gioco

#### 1.1 Vulkan

Non c'è niente da fare. Il loader Vulkan trova il manifest del layer in
`/usr/share/vulkan/implicit_layer.d` e lo carica in ogni applicazione Vulkan.

Per disattivarlo per un solo processo:

```bash
VOCEM_DISABLE=1 the-game
```

#### 1.2 OpenGL

OpenGL non ha un meccanismo di layer, quindi la libreria viene caricata in preload. Il
pacchetto installa uno shim da 18 KB e un file `environment.d` che lo carica in preload
in tutto ciò che avvii dopo il login successivo.

Per avviare un solo programma con l'overlay, senza il preload a livello di sessione:

```bash
vocem-run minecraft-launcher
```

Nelle opzioni di avvio di un gioco Steam, usa `vocem-run %command%`. In un launcher con
un campo per il comando wrapper, come Prism Launcher, metti lì `vocem-run`.

Caricare in preload un launcher va bene. Il gioco che avvia eredita il preload, e
l'overlay non disegna sul launcher stesso.

#### 1.3 In quali applicazioni compare

L'overlay compare nei giochi e lascia stare tutto il resto. Decide in base a,
nell'ordine:

* l'identificativo del launcher: Lutris, Heroic o Prism, ognuno dei quali indica
  il gioco stesso
* un app id di Steam, quando è fatto di cifre e non tutte zero
* gli identificativi che dicono solo che è in esecuzione un gioco: umu, itch, gamescope
* gli argomenti del gioco stesso, ed è così che viene trovato Minecraft sotto il
  launcher di Mojang
* la voce desktop da cui è stato avviato, e in mancanza di quella l'unica voce
  installata che nomina questo programma

La pagina **Applicazioni** elenca tutto ciò in cui è stato caricato e cosa ha trovato
per ognuno. L'interruttore accanto a una riga ribalta il verdetto in entrambi i sensi,
e arriva a un gioco in esecuzione entro un paio di secondi.

Un gioco che non riconosce non disegna niente finché non spunti la sua casella.

#### 1.4 Giochi che sono a loro volta Flatpak

Un gioco Flatpak non eredita né il preload della sessione né il manifest del layer
sull'host. Installa l'estensione Vulkan layer, che aggiunge il repository di questo
progetto come remote `vocem-overlay`:

```bash
flatpak install --user https://ales-drnz.github.io/vocem-overlay/vocem-overlay-layer.flatpakref
```

Questo è il ramo 25.08, per i giochi sui runtime freedesktop 25.08, GNOME 49 e 50,
e KDE 6.10 e 6.11. I giochi su freedesktop 26.08 o GNOME 51 -- tra cui Steam da
Flathub -- montano invece il ramo 26.08, e un runtime il cui ramo manca resta
semplicemente senza il layer:

```bash
flatpak install --user vocem-overlay org.freedesktop.Platform.VulkanLayer.VocemOverlay//26.08
```

`vocem-why --system` elenca i runtime installati e se il ramo di ognuno lo è.
`flatpak update` poi li tiene entrambi aggiornati. `vocemd` resta sull'host, e
l'overlay dentro la sandbox lo legge tramite una directory che Flatpak condivide con
l'host.

Il daemon fornisce il canale vocale solo a un Flatpak la cui voce desktop dice che è
un gioco (`Categories=Game`, come quella di Steam e della maggior parte dei giochi), e
solo mentre è in esecuzione un processo di quell'applicazione. Qualsiasi altro
application id riceve un pannello vuoto, e il log del daemon lo nomina; per
consentirlo, aggiungi l'id a `flatpak_apps` in `~/.config/vocem/config.ini`,
separato da virgole:

```ini
flatpak_apps = com.example.SomeGame
```

OpenGL non ha un meccanismo equivalente, quindi un gioco Flatpak che disegna con
OpenGL ha bisogno anche dell'interposer in preload:

```bash
flatpak override --user --env=LD_PRELOAD=libvocem_gl_shim.so --env=LD_LIBRARY_PATH=/usr/lib/extensions/vulkan/VocemOverlay/lib/x86_64-linux-gnu:/usr/lib/extensions/vulkan/VocemOverlay/lib/i386-linux-gnu
```

Questo copre tutte le applicazioni Flatpak, compresi i titoli a 32 bit sotto Proton.
Indicane una alla fine del comando per limitarlo a quell'applicazione.

Vocem Overlay non è a sua volta un Flatpak. Il daemon deve pubblicare i dati dove i
giochi sull'host possono leggerli, e niente dentro una sandbox può farlo.

#### 1.5 Giochi con anti-cheat

Il progetto si inietta nel processo di un gioco e aggancia il suo rendering, cioè
proprio quello che i sistemi anti-cheat sono fatti per notare. Non è stato provato
con EAC, BattlEye o simili, e non si nasconde.

Per tenerlo del tutto fuori da un titolo:

```bash
VOCEM_DISABLE=1 the-game      # Vulkan
env LD_PRELOAD= the-game      # OpenGL
```

Disattivare il gioco nella pagina **Applicazioni** ferma il disegno ma carica comunque
la libreria. I comandi qui sopra no.

### 2. La finestra delle impostazioni

```bash
vocem-config
```

Chiudendola resta dietro l'icona nel vassoio, che mostra il tuo stato vocale. **Esci**
dal vassoio ferma il daemon. Aprire la finestra lo avvia di nuovo.

#### 2.1 Posizione e dimensione

La pagina **Pannello** disegna una mappa del tuo schermo. Trascina il pannello, oppure
fai clic su uno dei sei punti di ancoraggio; un trascinamento rilasciato vicino a un
ancoraggio si aggancia a esso.

**Dimensione del pannello** scala insieme testo, immagini e spaziatura, perché il
pannello è dimensionato in base all'altezza dello schermo e non alla finestra del gioco.

#### 2.2 Aspetto

Cinque preset: Pillole, Trasparente, Scuro, Chiaro e Viola. Colore e opacità si
possono poi regolare per entrambi i riquadri in modo indipendente, con l'anteprima
mentre modifichi; il controllo Riquadro dice se lo sfondo circonda l'intero pannello o
sta dietro ogni nome.

Il predefinito è **Pillole**: un riquadro arrotondato sotto ogni nome, e le immagini,
l'anello e il badge direttamente sul gioco.

L'immagine di chi non sta parlando è più tenue, come il suo nome è in grigio;
**Avatar attenuati** imposta di quanto, e al 100% tutte le immagini restano accese.

#### 2.3 Il file di configurazione

Le impostazioni vengono scritte in `~/.config/vocem/config.ini`, e un gioco in
esecuzione le recepisce entro due secondi. Puoi modificare il file a mano; le chiavi
sconosciute vengono ignorate.

### 3. Il daemon

`vocemd` è l'unico componente che parla con Discord. Pubblica lo stato vocale in
memoria condivisa, e l'overlay lo legge da lì.

#### 3.1 Autorizzazione

La prima volta che raggiunge Discord, accetta la richiesta nel client Discord. Il
token viene salvato in `~/.local/state/vocem/token` con permessi 0600 e riutilizzato
da quel momento in poi.

Due cose da sapere prima di concederla:

* Gli scope includono `messages.read`, che serve al riquadro dei messaggi.
* La richiesta nomina **Streamkit**, non questo progetto. Il daemon usa l'application
  id di Streamkit di Discord stesso, ed è così che un client locale funziona senza un
  client secret.

#### 3.2 Immagini del profilo

Le immagini sono in cache in `~/.cache/vocem/avatars`. Cancellare quella directory non
fa danni; vengono scaricate di nuovo al prossimo aggiornamento. Chi non ha ancora
l'immagine, o non ne ha una, riceve un segnaposto.

#### 3.3 Leggerlo da un terminale

```bash
vocem --watch
```

Stampa quello che il daemon sta pubblicando, attraverso lo stesso codice usato
dall'overlay. È il modo più rapido per distinguere un problema del daemon da un
problema di disegno. Senza `--watch` stampa una volta ed esce.

### 4. Variabili d'ambiente

| Variabile | Effetto |
| :--- | :--- |
| `VOCEM_DISABLE=1` | disattiva l'overlay per un solo processo. |
| `VOCEM_DEBUG=1` | log di debug su stderr, da tutti i componenti. |
| `VOCEM_LOG_FILE=path` | l'overlay aggiunge il suo log anche a un file, sia OpenGL sia Vulkan. Per i launcher che inghiottono lo stderr di un gioco. |
| `VOCEM_HDR_NITS=n` | dove cade il bianco dell'overlay su una swapchain HDR. Predefinito 203, valori accettati da 40 a 1000. |
| `VOCEM_FORCE_AUTHORISE=1` | chiede di nuovo l'autorizzazione a Discord. |
| `VOCEM_EMOJI_BANK=path` | legge una raccolta di emoji a colori diversa da quella installata. |

Ne esistono altre per lo sviluppo e per i test: `VOCEM_CAPTURE_FRAME`,
`VOCEM_GL_LIBRARY`, `VOCEM_NO_DLSYM`, `VOCEM`, `VOCEM_DRM_ROOT`, e il gruppo
`VOCEM_CONFIG_*` letto dall'harness della finestra delle impostazioni. Sono
documentate nel codice sorgente.

### 5. Quanto costa a un gioco

* Un programma che non disegna mai un frame paga una sola mappatura di un file da
  18 KB: da 16 a 24 kB residenti, di cui da 0 a 8 kB come quota propria, misurati
  sui 134 processi di una sessione reale che lo avevano mappato.
* Un programma che disegna ma non è un gioco carica la libreria dell'overlay, da 150 a
  420 kB residenti e da 78 a 182 kB come quota propria nei quattro processi misurati,
  decide una volta e non disegna niente. In una sessione desktop questo vale per la
  maggior parte delle applicazioni grafiche.
* Un gioco che riceve l'overlay tiene anche il suo atlas dei font, ed è questo il
  numero grande: 64 MB di RGBA alla dimensione del testo di uno schermo 4K, una volta
  liberata l'immagine di copertura da 16 MB da cui viene allargato. Viene costruito al
  primo frame che disegna qualcosa e tenuto finché l'overlay non viene disattivato, il
  daemon non si ferma o il gioco non esce.
  Sei font vengono uniti in ciascuno dei due pesi, ed è questo che garantisce la copertura.
* Il primo atlas dei font viene rasterizzato su un thread proprio accanto al gioco, su
  entrambi i percorsi, e il pannello compare un frame o due dopo che è pronto. Il layer
  Vulkan fa il resto del lavoro costoso dopo che il frame è stato presentato: upload e
  ricostruzioni successive. L'interposer OpenGL non ha un dopo-il-present in cui
  lavorare, perché è la chiamata di swap stessa, quindi i suoi upload e le ricostruzioni
  successive avvengono dentro quella chiamata, un upload di avatar per frame.

### 6. Giochi OpenGL

Uno script di avvio che **assegna** `LD_PRELOAD` invece di aggiungervi qualcosa toglie
l'overlay da quel gioco, senza lasciare traccia in nessun log. Le opzioni di avvio di
Steam circolano spesso nella forma `LD_PRELOAD="" %command%`. Il percorso Vulkan non è
toccato, perché il loader non ha bisogno di nessuna variabile d'ambiente.

Accanto a un altro overlay OpenGL nello stesso gioco, come MangoHud, disegnano entrambi
quando questo viene caricato **per primo**. Il preload della sessione viene prima di
qualsiasi cosa aggiunta da un wrapper come `mangohud`, e `vocem-run` lo mette per primo.
Se viene dopo un overlay che presenta da sé ogni frame, come fa MangoHud, non ne vede
mai uno, e niente da questa parte può cambiarlo. Il percorso Vulkan non è toccato,
perché il loader concatena i suoi layer.

Il launcher di Minecraft inghiotte lo stderr del gioco. Usa `VOCEM_LOG_FILE` per vedere
cosa sta facendo l'overlay lì dentro.

### 7. Giochi a 32 bit

I giochi Windows sotto Proton sono spesso a 32 bit, e DXVK li traduce in Vulkan a 32
bit. Il pacchetto installa le librerie a 32 bit accanto a quelle a 64 bit, e un solo
valore nel preload della sessione copre entrambe le architetture.

Il daemon e lo strumento da riga di comando restano a 64 bit. Non entrano mai nel
processo di un gioco.

---

## Risoluzione dei problemi

#### Un programma non si avvia più

```bash
env LD_PRELOAD= the-program
```

Per Steam, `env LD_PRELOAD= steam`. Per un'applicazione Vulkan, `VOCEM_DISABLE=1
the-program`. Se così parte e altrimenti no, la causa è l'overlay.
Apri una issue con il nome del programma e quello che ha stampato `VOCEM_DEBUG=1`.

#### La finestra dice "In attesa di Discord"

Deve essere in esecuzione il client Discord **desktop**; il client da browser non
espone un socket RPC locale. Se è in esecuzione, `VOCEM_DEBUG=1 vocemd` dice quali
porte ha provato e cosa ha risposto su ognuna.

#### L'overlay non c'è in un gioco in particolare

Controlla la pagina **Applicazioni**. Una riga per quel gioco dice su cosa si è basato
il rilevamento, e il suo interruttore ribalta il verdetto. Se la riga non c'è proprio,
l'overlay non è mai stato caricato nel gioco: vedi il caso di `LD_PRELOAD` in
[6](#6-giochi-opengl), oppure una sandbox Flatpak.

#### Il pannello non ha sfondo

È il preset **Pillole**, quello predefinito. Cambialo in **Aspetto**, oppure alza
**Opacità**.

---

## Disinstallazione

```bash
sudo pacman -Rns vocem-overlay
```

Poi esci dalla sessione e rientra. Finché non lo fai, ogni programma che avvii stampa
`ld.so: ... cannot be preloaded: ignored` sul suo stderr. La riga finisce con
`ignored`, quindi non si rompe niente.

I tuoi file restano dove sono. Per rimuovere anche quelli:

```bash
rm -rf ~/.config/vocem ~/.cache/vocem ~/.local/state/vocem
```

---

## Compilare dai sorgenti

Dear ImGui è un submodule, quindi clona con `--recurse-submodules`, oppure esegui
`git submodule update --init` in un clone esistente.

```bash
cmake -S . -B build -G Ninja
cmake --build build
cd build && ctest
```

Per le librerie a 32 bit:

```bash
cmake -S . -B build32 -G Ninja -DVOCEM_BUILD_HOST_TOOLS=OFF \
    -DCMAKE_CXX_FLAGS="$CXXFLAGS -m32" -DCMAKE_SHARED_LINKER_FLAGS="$LDFLAGS -m32" \
    -DCMAKE_INSTALL_LIBDIR=lib32 -DVOCEM_LIBDIR_OVERRIDDEN=ON
cmake --build build32
```

I flag vengono aggiunti a quelli dell'ambiente, non assegnati al loro posto, e la
directory viene indicata invece che dedotta: entrambe le cose sono quello che fanno i
PKGBUILD, e il motivo è nella voce 94 di DESIGN.

Un test che ha bisogno di un display, di `bwrap`, di una GPU o di una toolchain a 32 bit
si segnala come saltato.

---

## Nome e licenza

*Vocem* in latino significa "voce".

Il progetto è **BSD 3-Clause**, in [LICENSE](https://github.com/ales-drnz/vocem-overlay/blob/HEAD/LICENSE). Tre cose nell'albero dei sorgenti
non lo sono, e viaggiano con i propri testi, che il pacchetto installa accanto a esso in
`/usr/share/licenses/vocem-overlay/`:

| | |
| :--- | :--- |
| la raccolta di emoji a colori in `common/emoji/`, e i sottoinsiemi di font incorporati | **OFL 1.1**, come Modified Versions di Noto Color Emoji, Noto Emoji, Noto Sans JP, Noto Sans Math, Noto Sans Symbols, Noto Sans Symbols 2 e Inter. Estrarre i glifi di un font in un altro formato è una modifica secondo la definizione stessa della OFL, quindi la raccolta ha la stessa licenza della sua fonte. Noto Sans JP riserva il nome "Source", che il sottoinsieme non usa. |
| Dear ImGui, in entrambe le librerie iniettate, e nlohmann/json, nel daemon | **MIT**, con le loro note installate accanto alle altre. |
| Wuffs in `third_party/wuffs/`, il decoder di immagini dentro il daemon | doppia licenza **Apache-2.0 o MIT**, adottata qui come MIT. |

`stb` è nell'albero dei sorgenti ma non finisce in nessun pacchetto; un test lo usa come
riferimento per il decoder di immagini del daemon.

---

*Sviluppato da Alessandro Di Ronza*
