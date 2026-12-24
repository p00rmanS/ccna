import type { Lesson } from '../types';

export interface StudyDay {
  day: number;
  lessons: Lesson[];
  minutes: number;
}

/**
 * Splits the course, in order, into study days of roughly `target` lesson minutes.
 * A lesson is never split, and a new curriculum phase always starts a new day.
 */
export function buildStudyDays(lessons: Lesson[], phaseOf: (lesson: Lesson) => string, target = 75): StudyDay[] {
  const days: StudyDay[] = [];
  for (const lesson of lessons) {
    const last = days[days.length - 1];
    if (last && phaseOf(last.lessons[0]!) === phaseOf(lesson) && last.minutes + lesson.estimatedMinutes <= target) {
      last.lessons.push(lesson);
      last.minutes += lesson.estimatedMinutes;
    } else {
      days.push({ day: days.length + 1, lessons: [lesson], minutes: lesson.estimatedMinutes });
    }
  }
  return days;
}
