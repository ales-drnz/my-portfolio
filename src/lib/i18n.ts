/* English lives at the root, Italian under /it/. Every page is built once per language. */

export const LANGS = ['en', 'it'] as const;
export type Lang = (typeof LANGS)[number];

export const langFromUrl = (url: URL): Lang => (/^\/it(\/|$)/.test(url.pathname) ? 'it' : 'en');

/** a root-relative path ('/', '/#work', '/projects/x') in the given language */
export const localePath = (lang: Lang, path: string) => (lang === 'en' ? path : `/it${path}`);

/** the same page in the other language */
export const switchPath = (url: URL, to: Lang) => {
  const base = url.pathname.replace(/^\/it(?=\/|$)/, '') || '/';
  return localePath(to, base);
};

export const UI = {
  en: {
    locale: 'en-GB',
    description:
      'Open source libraries for every platform. M.Sc. Telecommunications Engineering student at Sapienza University of Rome.',
    skip: 'Skip to content',
    nav: {
      work: 'Work',
      tools: 'Tools',
      builtWith: 'Built with',
      education: 'Education',
      activity: 'Activity',
      openSource: 'Contributions',
      contact: 'Contact',
      menu: 'Menu',
    },
    themeToggle: 'Toggle color theme',
    switchLang: 'Leggi in italiano',
    footer: { built: 'Built with Astro', refreshed: 'Data refreshed', source: 'Source' },
    copyEmail: 'Copy email',
    copied: 'Copied!',

    apps: {
      theme: { music: 'Music', video: 'Video and photos', reading: 'Comics and books', files: 'Files and NAS', other: 'Other' },
      more: 'And more…',
      page: (n: number) => `Page ${n}`,
      play: 'Start automatic scrolling',
      pause: 'Pause automatic scrolling',
      back: 'Previous apps',
      forward: 'Next apps',
      github: 'Full list on GitHub',
    },
    home: {
      who: 'ales-drnz',
      // the words in <em> take the accent colour
      headline: '<em>Open source</em> libraries for every platform.',
      sub: 'Electronics and Telecommunication Engineering at Sapienza University of Rome.',
      stats: {
        downloads: 'pub.dev downloads',
        per30: '/30d',
        stars: 'GitHub stars',
        forks: 'GitHub forks',
        likes: 'pub.dev likes',
        prs: 'upstream PRs merged',
        issues: 'issues resolved',
      },
      library: 'Library',
      downloads30: 'downloads / 30 days',
      stars: 'stars',
      forks: 'forks',
      likes: 'likes',
      latest: 'latest',
      native: 'Native build',
      caseStudy: 'Learn more',
      viewScreens: (n: number) => `View ${n} screens`,
      more: 'More tools',
      alsoOnGitHub: 'Also on GitHub',
      chart: {
        weekly: 'Weekly downloads',
        weeksAgo: (n: number) => (n === 0 ? 'This week' : n === 1 ? 'Last week' : `${n} weeks ago`),
        downloadsIn: (label: string, n: string) => `${n} downloads ${label[0].toLowerCase()}${label.slice(1)}`,
      },
      showcase: {
        title: 'Built with my libraries',
        lede: 'Open source apps by other developers',
        depend: 'apps depend on my libraries',
        on: (pkg: string) => `on ${pkg}`,
        starsBetween: 'stars between them',
      },
      lightbox: {
        gallery: 'Screenshots',
        close: 'Close',
        prev: 'Previous screenshot',
        next: 'Next screenshot',
      },
    },
    education: { title: 'Studies & languages' },
    activity: { title: 'Last 12 months', lead: 'Contributions on GitHub, one square per day.' },
    code: {
      title: 'Languages on my GitHub',
      other: 'Other',
      row: (name: string, pct: string) => `${name}: ${pct} of the code`,
      size: (size: string) => `${size} of code`,
    },
    upstream: {
      title: 'Open source contributions',
      lead: 'Pull and merge requests merged into other projects, on GitHub and GitLab.',
      merged: (n: number) => `${n} merged`,
      under: (library: string) => `The library under ${library}`,
    },
    contact: { title: 'Get in touch.', lead: 'Email is the quickest way to reach me.' },

    kind: { library: 'library', app: 'app', tool: 'tool', system: 'system' },

    timeline: { present: 'present', thesis: 'Thesis', supervisor: 'Supervisor' },
    languages: { title: 'Languages', native: 'Native' },
    graph: {
      contributions: 'contributions',
      activeDays: 'active days',
      busiest: 'on the busiest day',
      less: 'less',
      more: 'more',
      day: (n: number, date: string) => `${n} contribution${n === 1 ? '' : 's'} on ${date}`,
      year: (n: number) => `${n} contributions in the last year`,
      unavailable: 'Contribution data unavailable —',
      seeOnGitHub: 'see it on GitHub',
    },
    project: {
      allWork: 'All work',
      onThisPage: 'On this page',
      topics: 'Topics',
      readOnGitHub: 'Read the README on GitHub',
      stars: 'GitHub stars',
      forks: 'GitHub forks',
      likes: 'pub.dev likes',
      points: 'pub points',
      downloads: 'Downloads /30d',
      weekly: 'Weekly downloads',
      type: 'Type',
      platforms: 'Platforms',
      latest: 'Latest',
      lastPush: 'Last push',
      stack: 'Stack',
      links: 'Links',
      next: 'Next project',
    },
    ago: { today: 'today', d: (n: number) => `${n}d ago`, mo: (n: number) => `${n}mo ago`, y: (n: number) => `${n}y ago` },
  },

  it: {
    locale: 'it-IT',
    description:
      'Librerie open source per ogni piattaforma. Studente magistrale in Ingegneria delle Telecomunicazioni alla Sapienza Università di Roma.',
    skip: 'Vai al contenuto',
    nav: {
      work: 'Progetti',
      tools: 'Strumenti',
      builtWith: 'Sviluppate con',
      education: 'Formazione',
      activity: 'Attività',
      openSource: 'Contributi',
      contact: 'Contatti',
      menu: 'Menu',
    },
    themeToggle: 'Cambia tema',
    switchLang: 'Read in English',
    footer: { built: 'Realizzato con Astro', refreshed: 'Dati aggiornati al', source: 'Sorgente' },
    copyEmail: 'Copia email',
    copied: 'Copiata!',

    apps: {
      theme: { music: 'Musica', video: 'Video e foto', reading: 'Fumetti e libri', files: 'File e NAS', other: 'Altro' },
      more: 'E altri…',
      page: (n: number) => `Pagina ${n}`,
      play: 'Avvia lo scorrimento automatico',
      pause: 'Metti in pausa lo scorrimento automatico',
      back: 'App precedenti',
      forward: 'App successive',
      github: 'Lista completa su GitHub',
    },
    home: {
      who: 'ales-drnz',
      headline: 'Librerie <em>open source</em> per ogni piattaforma.',
      sub: 'Ingegneria Elettronica e delle Telecomunicazioni alla Sapienza Università di Roma.',
      stats: {
        downloads: 'download su pub.dev',
        per30: '/30g',
        stars: 'stelle GitHub',
        forks: 'fork GitHub',
        likes: 'like su pub.dev',
        prs: 'PR upstream accettate',
        issues: 'issue risolte',
      },
      library: 'Libreria',
      downloads30: 'download / 30 giorni',
      stars: 'stelle',
      forks: 'fork',
      likes: 'like',
      latest: 'ultima',
      native: 'Build nativa',
      caseStudy: 'Scopri di più',
      viewScreens: (n: number) => `Guarda ${n} schermate`,
      more: 'Altri strumenti',
      alsoOnGitHub: 'Anche su GitHub',
      chart: {
        weekly: 'Download a settimana',
        weeksAgo: (n: number) => (n === 0 ? 'Questa settimana' : n === 1 ? 'La settimana scorsa' : `${n} settimane fa`),
        downloadsIn: (label: string, n: string) => `${n} download ${label[0].toLowerCase()}${label.slice(1)}`,
      },
      showcase: {
        title: 'Sviluppate con le mie librerie',
        lede: 'App open source di altri sviluppatori',
        depend: 'app usano le mie librerie',
        on: (pkg: string) => `su ${pkg}`,
        starsBetween: 'stelle in tutto',
      },
      lightbox: {
        gallery: 'Screenshot',
        close: 'Chiudi',
        prev: 'Screenshot precedente',
        next: 'Screenshot successivo',
      },
    },
    education: { title: 'Studi e lingue' },
    activity: { title: 'Ultimi 12 mesi', lead: 'Contributi su GitHub, un quadrato per giorno.' },
    code: {
      title: 'Linguaggi sul mio GitHub',
      other: 'Altro',
      row: (name: string, pct: string) => `${name}: ${pct} del codice`,
      size: (size: string) => `${size} di codice`,
    },
    upstream: {
      title: 'Contributi open source',
      lead: 'Pull e merge request accettate in altri progetti, su GitHub e GitLab.',
      merged: (n: number) => `${n} ${n === 1 ? 'accettata' : 'accettate'}`,
      under: (library: string) => `La libreria su cui poggia ${library}`,
    },
    contact: { title: 'Scrivimi.', lead: "L'email è il modo più rapido per raggiungermi." },

    kind: { library: 'libreria', app: 'app', tool: 'strumento', system: 'sistema' },

    timeline: { present: 'oggi', thesis: 'Tesi', supervisor: 'Relatore' },
    languages: { title: 'Lingue', native: 'Madrelingua' },
    graph: {
      contributions: 'contributi',
      activeDays: 'giorni attivi',
      busiest: 'nel giorno più attivo',
      less: 'meno',
      more: 'più',
      day: (n: number, date: string) => `${n} ${n === 1 ? 'contributo' : 'contributi'} il ${date}`,
      year: (n: number) => `${n} contributi nell'ultimo anno`,
      unavailable: 'Dati sui contributi non disponibili —',
      seeOnGitHub: 'guardali su GitHub',
    },
    project: {
      allWork: 'Tutti i progetti',
      onThisPage: 'In questa pagina',
      topics: 'Argomenti',
      readOnGitHub: 'Leggi il README su GitHub',
      stars: 'Stelle GitHub',
      forks: 'Fork su GitHub',
      likes: 'Like su pub.dev',
      points: 'Punti pub',
      downloads: 'Download /30g',
      weekly: 'Download settimanali',
      type: 'Tipo',
      platforms: 'Piattaforme',
      latest: 'Ultima versione',
      lastPush: 'Ultimo push',
      stack: 'Stack',
      links: 'Link',
      next: 'Progetto successivo',
    },
    ago: { today: 'oggi', d: (n: number) => `${n} g fa`, mo: (n: number) => `${n} mesi fa`, y: (n: number) => `${n} anni fa` },
  },
} as const;

export type UIStrings = (typeof UI)[Lang];
export const t = (lang: Lang): UIStrings => UI[lang] as UIStrings;
