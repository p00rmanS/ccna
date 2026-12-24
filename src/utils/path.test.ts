import { describe, it, expect } from 'vitest';
import { LESSONS } from '../data';
import { buildStudyDays } from './path';

describe('zero-to-hero study days', () => {
  const days = buildStudyDays(LESSONS, (l) => l.domain);
  it('keeps every lesson once, in course order', () => {
    expect(days.flatMap((d) => d.lessons.map((l) => l.id))).toEqual(LESSONS.map((l) => l.id));
  });
  it('numbers days consecutively and only exceeds the target for a single long lesson', () => {
    expect(days.map((d) => d.day)).toEqual(days.map((_, i) => i + 1));
    expect(days.filter((d) => d.minutes > 75 && d.lessons.length > 1)).toEqual([]);
  });
});
