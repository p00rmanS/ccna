import type { DiagramId, Flashcard, Lab, Lesson, Question, Section } from '../../types';
import type { TaglishExtra, TaglishOverlay } from '../taglish';

/**
 * Compact authoring format for the v2.0 lessons: English and Taglish sit side by side, and `build` produces the same
 * lesson, quiz, flashcard, lab and Taglish-overlay shapes as the hand-written lessons. Objective codes are v2.0.
 */
export type Pair = [en: string, tl: string];

export interface Spec {
  id: string;
  moduleId: string;
  objectives2: string[];
  title: string;
  description: string;
  why: string;
  goals: string[];
  minutes: number;
  keywords: string[];
  simple: string[];
  taglish: string[];
  technical: string[];
  analogy: { title: string; en: string; tl: string };
  hook: { title: string; trick: string; points: string[]; q: string; a: string };
  dives: Array<{ title: string; paragraphs: string[]; steps?: string[]; tricks?: string[] }>;
  remember: string[];
  diagram: { id: DiagramId; caption: string };
  terms: Array<[term: string, en: string, tl: string]>;
  flow: string[];
  cli?: { title: string; transcript: string; explain: Array<[line: string, en: string, tl: string]> };
  trap: string[];
  mistakes: string[];
  troubleshoot: { title: string; scenario: string; evidence: string; question: string; answer: string; fix: string };
  challenge: { prompt: string; answer: string };
  tips: string[];
  summary: string[];
  /** `c` lists four choices for a single-answer question; `w` maps a wrong choice index to its note. */
  quiz: Array<{ o?: string; q: string; c: string[]; a: number; e: Pair; w: Record<number, Pair> }>;
  cards: Array<[front: string, en: string, tl: string]>;
  lab: { title: string; tool: Lab['tool']; minutes: number; objective: Pair; steps: Pair[]; checklist: Pair[]; hints: Pair[]; solution: Pair[]; breakIt: Pair };
}

export function build(s: Spec) {
  const domain = `D${s.objectives2[0]![0]}` as Lesson['domain'];
  const sections: Section[] = [
    { type: 'explain', simple: s.simple, taglish: s.taglish, technical: s.technical },
    { type: 'analogy', title: s.analogy.title, body: [s.analogy.en], taglish: [s.analogy.tl] },
    { type: 'hook', title: s.hook.title, trick: s.hook.trick, taglish: s.hook.points, test: { question: s.hook.q, answer: s.hook.a } },
    ...s.dives.map((d): Section => ({ type: 'deepdive', ...d })),
    { type: 'remember', title: 'Lumalabas sa exam', items: s.remember },
    { type: 'diagram', id: s.diagram.id, caption: s.diagram.caption },
    { type: 'terms', items: s.terms.map(([term, definition]) => ({ term, definition })) },
    { type: 'flow', title: 'Pagkakasunod-sunod', steps: s.flow },
    ...(s.cli
      ? [{ type: 'cli', title: s.cli.title, transcript: s.cli.transcript, copyable: s.cli.explain.map(([line]) => line).join('\n'), explain: s.cli.explain.map(([line, why]) => ({ line, why })) } as Section]
      : []),
    ...s.trap.map((text): Section => ({ type: 'callout', kind: 'trap', text })),
    { type: 'list', variant: 'mistakes', title: 'Karaniwang pagkakamali', items: s.mistakes },
    { type: 'troubleshoot', ...s.troubleshoot },
    { type: 'challenge', title: 'Mini challenge', ...s.challenge },
    { type: 'list', variant: 'tips', title: 'Exam tips', items: s.tips },
    { type: 'summary', points: s.summary },
  ];
  const lesson: Lesson = {
    id: s.id, moduleId: s.moduleId, domain, title: s.title, description: s.description, whyMatters: s.why, objectives: s.goals,
    estimatedMinutes: s.minutes, difficulty: 'exam', keywords: s.keywords, examObjectives: s.objectives2, sections,
  };
  const questions: Question[] = s.quiz.map((q, i) => ({
    id: `${s.id}-q${i + 1}`, lessonIds: [s.id], domain: `D${(q.o ?? s.objectives2[0]!)[0]}` as Lesson['domain'], objective: q.o ?? s.objectives2[0]!, difficulty: 'medium', type: 'single',
    prompt: q.q, choices: q.c, correct: [q.a], explanation: q.e[0],
    wrong: Object.fromEntries(Object.entries(q.w).map(([k, v]) => [k, v[0]])),
  }));
  const flashcards: Flashcard[] = [
    { id: `${s.id}-hook`, lessonId: s.id, domain, category: 'concept', front: `Pro tip: ${s.hook.title}?`, back: s.hook.trick },
    ...s.cards.map(([front, back], i): Flashcard => ({ id: `${s.id}-f${i + 1}`, lessonId: s.id, domain, category: 'concept', front, back })),
  ];
  const en = (l: Pair[]) => l.map((p) => p[0]);
  const tl = (l: Pair[]) => l.map((p) => p[1]);
  const L = s.lab;
  const lab: Lab = {
    id: `${s.id}-lab`, lessonId: s.id, title: L.title, tool: L.tool, minutes: L.minutes, objective: L.objective[0],
    steps: en(L.steps), checklist: en(L.checklist), hints: en(L.hints), solution: en(L.solution), breakIt: L.breakIt[0],
  };
  const overlay: TaglishOverlay = {
    terms: s.terms.map((t) => t[2]), cli: s.cli ? s.cli.explain.map((e) => e[2]) : [], verify: [], questions: s.quiz.map((q) => q.e[1]),
  };
  const extra: TaglishExtra = {
    cards: s.cards.map((c) => c[2]),
    lab: { objective: L.objective[1], steps: tl(L.steps), checklist: tl(L.checklist), hints: tl(L.hints), solution: tl(L.solution), breakIt: L.breakIt[1] },
    wrong: s.quiz.map((q) => Object.fromEntries(Object.entries(q.w).map(([k, v]) => [k, v[1]]))),
  };
  return { lesson, questions, flashcards, lab, overlay, extra };
}
