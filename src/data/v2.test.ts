import { describe, it, expect } from 'vitest';
import { LESSONS, QUESTIONS } from './index';
import { OBJECTIVES, DOMAINS } from './domains';

describe('v2.0 blueprint coverage', () => {
  const codes = Object.keys(OBJECTIVES).filter((c) => c !== 'BG');
  it('has a lesson and a quiz question for every v2.0 objective', () => {
    expect(codes.filter((c) => !LESSONS.some((l) => l.examObjectives.includes(c)))).toEqual([]);
    expect(codes.filter((c) => !QUESTIONS.some((q) => q.objective === c))).toEqual([]);
  });
  it('keeps every question in the section of its objective', () => {
    expect(QUESTIONS.filter((q) => q.objective !== 'BG' && q.domain !== `D${q.objective[0]}`).map((q) => q.id)).toEqual([]);
    expect(QUESTIONS.filter((q) => !DOMAINS.some((d) => d.id === q.domain)).map((q) => q.id)).toEqual([]);
  });
});
