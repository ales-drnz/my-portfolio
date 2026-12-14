import type { Lang } from './i18n';

export const SITE = {
  name: 'Alessandro Di Ronza',
  handle: 'ales-drnz',
  url: 'https://ales-drnz.com',
  title: 'Alessandro Di Ronza',
  description:
    'Open source libraries for every platform. M.Sc. Telecommunications Engineering student at Sapienza University of Rome.',
  avatar: '/avatar.png', // the al_ mark on its disc (~/Scrivania/Brand/logo)
  ogImage: '/og.png',
  publisher: 'ales-drnz.com',
  // assembled at runtime to keep it away from naive scrapers
  emailParts: ['ales', 'drnz', 'gmail.com'] as const,
};

export const SOCIALS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/ales-drnz' },
  { id: 'pubdev', label: 'pub.dev', url: 'https://pub.dev/publishers/ales-drnz.com/packages' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/alessandro-di-ronza-911587241' },
  { id: 'x', label: 'X', url: 'https://x.com/ales_drnz' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/ales.drnz' },
  { id: 'patreon', label: 'Patreon', url: 'https://www.patreon.com/cw/ales_drnz' },
  { id: 'discord', label: 'Discord', url: 'https://discord.gg/g2Qf4Mq9MP' },
] as const;

export interface EducationEntry {
  start: string;
  end: string | null; // null = in progress
  degree: string;
  school: string;
  place: string;
  thesis?: { title: string; supervisor: string; summary: string };
}

// newest first
export const EDUCATION: EducationEntry[] = [
  {
    start: 'Sep 2025',
    end: null,
    degree: 'M.Sc. Telecommunications Engineering',
    school: 'Sapienza University of Rome',
    place: 'Rome',
  },
  {
    start: '2022',
    end: 'Dec 2025',
    degree: 'B.Sc. Electronic Engineering',
    school: 'Sapienza University of Rome',
    place: 'Rome',
    thesis: {
      title: 'Wi-Fi 7 (IEEE 802.11be): Innovations, Performance and Comparison with Wi-Fi 6',
      supervisor: 'Prof. Luca De Nardis',
      summary:
        'Reviewed 4096-QAM, 320 MHz channels and Multi-Link Operation, and compared Wi-Fi 7 with Wi-Fi 6 using analytical models and published results.',
    },
  },
  {
    start: '2017',
    end: '2022',
    degree: 'Scientific High School Diploma',
    school: 'Liceo Innocenzo XII',
    place: 'Anzio',
  },
];

const EDUCATION_IT: EducationEntry[] = [
  {
    start: 'set 2025',
    end: null,
    degree: 'Laurea Magistrale in Ingegneria delle Telecomunicazioni',
    school: 'Sapienza Università di Roma',
    place: 'Roma',
  },
  {
    start: '2022',
    end: 'dic 2025',
    degree: 'Laurea Triennale in Ingegneria Elettronica',
    school: 'Sapienza Università di Roma',
    place: 'Roma',
    thesis: {
      title: 'Wi-Fi 7 (IEEE 802.11be): innovazioni, prestazioni e confronto con Wi-Fi 6',
      supervisor: 'Prof. Luca De Nardis',
      summary:
        'Analisi di 4096-QAM, canali a 320 MHz e Multi-Link Operation, e confronto con Wi-Fi 6 tramite modelli analitici e dati di letteratura.',
    },
  },
  {
    start: '2017',
    end: '2022',
    degree: 'Diploma di Liceo Scientifico',
    school: 'Liceo Innocenzo XII',
    place: 'Anzio',
  },
];

export const education = (lang: Lang) => (lang === 'it' ? EDUCATION_IT : EDUCATION);

export const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

export interface Language {
  name: string;
  flag: 'it' | 'gb';
  /** a CEFR level, or 'native' */
  level: (typeof CEFR)[number] | 'native';
  certificate?: { name: string; score?: string };
}

export const LANGUAGES: Language[] = [
  { name: 'Italian', flag: 'it', level: 'native' },
  {
    name: 'English',
    flag: 'gb',
    level: 'B2',
    certificate: { name: 'Cambridge B2 First', score: '179' },
  },
];

const LANGUAGES_IT: Language[] = [
  { name: 'Italiano', flag: 'it', level: 'native' },
  { ...LANGUAGES[1], name: 'Inglese' },
];

export const languages = (lang: Lang) => (lang === 'it' ? LANGUAGES_IT : LANGUAGES);
