import type { DomainId, Flashcard, Lesson, Question } from '../types';

/**
 * The first 95 lessons were tagged against the v1.1 blueprint. This maps those tags to v2.0 when the data loads.
 * A missing entry means v2.0 no longer lists the topic: it stays as background and is left out of practice exams.
 */
export const BACKGROUND = 'BG';

const V1_TO_V2: Record<string, string> = {
  '1.3': '1.1', '1.4': '1.1', '1.6': '1.3', '1.7': '1.3', '1.8': '1.4', '1.9': '1.4', '1.10': '1.6', '1.11': '1.5', '1.12': '1.2', '1.13': '2.4',
  '2.1': '2.2', '2.2': '2.1', '2.3': '2.3', '2.4': '2.1', '2.5': '2.5', '2.6': '2.2', '2.7': '2.2', '2.8': '4.1', '2.9': '1.6',
  '3.1': '3.1', '3.2': '3.1', '3.3': '3.2', '3.4': '3.3', '3.5': '3.4',
  '4.1': '4.3', '4.3': '4.4', '4.4': '5.4', '4.5': '5.6', '4.6': '1.7', '4.8': '4.1', '4.9': '4.2',
  '5.3': '4.1', '5.5': '4.5', '5.6': '4.6', '5.7': '4.7', '5.8': '4.1', '5.9': '1.5', '5.10': '1.6',
  '6.1': '5.3', '6.2': '5.3', '6.3': '5.3', '6.4': '5.1', '6.6': '5.5',
};

/** Lessons whose v2.0 home is not what their old tags suggest. */
const OVERRIDE: Record<string, string[]> = {
  'network-devices': ['2.2'],
  'network-components-deep-dive': ['2.2'],
  'dhcp-fundamentals': ['1.7'],
  'dhcp-server-relay': ['1.7'],
  'dhcp-dns-deep-dive': ['1.7', '4.4'],
  'troubleshooting-method': ['2.4', '1.6'],
  'exam-readiness': [],
};

const BACKGROUND_DOMAIN: Record<DomainId, DomainId> = { D1: 'D1', D2: 'D2', D3: 'D3', D4: 'D4', D5: 'D4', D6: 'D5' };

const domainOf = (code: string) => `D${code[0]}` as DomainId;

export function applyV2(lesson: Lesson, questions: Question[], flashcards: Flashcard[]): void {
  const codes = OVERRIDE[lesson.id] ?? [...new Set(lesson.examObjectives.flatMap((c) => V1_TO_V2[c] ?? []))];
  const oldDomain = lesson.domain;
  lesson.examObjectives = codes;
  lesson.domain = codes[0] ? domainOf(codes[0]) : BACKGROUND_DOMAIN[oldDomain];
  for (const q of questions) {
    const mapped = V1_TO_V2[q.objective];
    const code = mapped && codes.includes(mapped) ? mapped : codes[0];
    q.objective = code ?? BACKGROUND;
    q.domain = code ? domainOf(code) : lesson.domain;
  }
  for (const f of flashcards) f.domain = lesson.domain;
}
