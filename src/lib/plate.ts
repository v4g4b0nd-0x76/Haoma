/** Card scaffold helpers — kinds, seals, window sigils. */
import type { Lang, Page } from './types';
import { gradeKey } from './grade';

export type PlateKind = 'character' | 'story' | 'tradition' | 'history' | 'episode';

const CULTURE_LABEL: Record<Lang, Record<string, string>> = {
  en: {
    iranian: 'Iranian',
    mesopotamian: 'Mesopotamian',
    egyptian: 'Egyptian',
    greek: 'Greek',
    indian: 'Indian',
    chinese: 'Chinese',
    japanese: 'Japanese',
    norse: 'Norse',
    base: 'Haoma',
  },
  fa: {
    iranian: 'ایرانی',
    mesopotamian: 'میان‌رودان',
    egyptian: 'مصری',
    greek: 'یونانی',
    indian: 'هندی',
    chinese: 'چینی',
    japanese: 'ژاپنی',
    norse: 'نوردیک',
    base: 'هوم',
  },
};

/** One-stroke sigils by window kind (viewBox 0 0 100 100). */
const SIGILS: Record<PlateKind, string> = {
  character: 'M50 18c-10 0-18 9-18 20 0 8 4 14 10 18L32 82h36L58 56c6-4 10-10 10-18 0-11-8-20-18-20z',
  story: 'M22 50c0-16 12-28 28-28s28 12 28 28-12 28-28 28c-6 0-12-2-16-5M38 42h24M38 50h18M38 58h20',
  tradition: 'M50 14L86 50 50 86 14 50Z M50 32L68 50 50 68 32 50Z',
  history: 'M22 28h56M22 50h56M22 72h56M28 22v56M72 22v56',
  episode: 'M32 22v56l42-28z M78 28v44',
};

export function cultureLabel(lang: Lang, culture: string): string {
  return CULTURE_LABEL[lang]?.[culture] ?? culture;
}

export function plateKind(page: Page): PlateKind {
  if (page.kind === 'episode' || page.section === 'episodes') return 'episode';
  const sec = page.sec ?? page.frontmatter.sec ?? '';
  if (sec === 'characters') return 'character';
  if (sec === 'stories' || sec === 'sagas' || page.kind === 'saga' || page.frontmatter.saga) return 'story';
  if (sec === 'traditions') return 'tradition';
  if (sec === 'history') return 'history';
  if (page.kind === 'section') {
    if (sec === 'characters') return 'character';
    if (sec === 'stories' || sec === 'sagas') return 'story';
    if (sec === 'traditions') return 'tradition';
    if (sec === 'history') return 'history';
  }
  if (page.kind === 'culture-hub') return 'tradition';
  return 'character';
}

export function sealClass(grade?: string): string {
  if (!grade) return 'seal--draft';
  const key = gradeKey(grade);
  if (key === 'gradePrimary') return 'seal--primary';
  if (key === 'gradeLater' || key === 'gradeArchaeology') return 'seal--later';
  if (key === 'gradeScholarship' || key === 'gradeGuide') return 'seal--modern';
  return 'seal--draft';
}

export function sigilPath(kind: PlateKind): string {
  return SIGILS[kind];
}
