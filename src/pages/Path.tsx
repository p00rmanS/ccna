import { Link } from 'react-router-dom';
import { CURRICULUM } from '../data/curriculum';
import { LABS, LESSONS } from '../data';
import { PageHead, ProgressBar } from '../components/common/Common';
import { useAppState } from '../store/store';
import { buildStudyDays } from '../utils/path';

const phaseOfModule = new Map(CURRICULUM.flatMap((p) => p.modules.map((m) => [m.id, p] as const)));
const DAYS = buildStudyDays(LESSONS, (l) => phaseOfModule.get(l.moduleId)!.id);

export default function Path() {
  const state = useAppState();
  const doneDay = (i: number) => DAYS[i]!.lessons.every((l) => state.completedLessons[l.id]);
  const doneCount = DAYS.filter((_, i) => doneDay(i)).length;
  const current = DAYS.findIndex((_, i) => !doneDay(i));

  return (
    <div>
      <PageHead title="Zero to Hero" eyebrow="Day-by-day path">
        Isang araw, isang hakbang: mula zero hanggang handa sa CCNA. {DAYS.length} araw, sunod-sunod, walang hulaan kung ano ang susunod.
      </PageHead>
      <section className="card" aria-label="Paraan bawat araw" style={{ marginBottom: 18 }}>
        <h2 style={{ marginTop: 0 }}>Ang routine bawat araw</h2>
        <ol>
          <li><strong>Lesson:</strong> basahin ang lesson at ang “Tandaan sa exam”.</li>
          <li><strong>Quiz:</strong> sagutin agad; balikan ang bawat mali.</li>
          <li><strong>Lab:</strong> gawin sa Packet Tracer, saka sadyang sirain at ayusin.</li>
          <li><strong>Flashcards:</strong> i-review ang cards ng araw, at ang mga due mula sa nakaraang araw.</li>
        </ol>
        <p className="muted small" style={{ marginBottom: 0 }}>Kulang sa oras? Hatiin ang isang araw sa dalawa. Mas mahalaga ang tuloy-tuloy kaysa mabilis. Matatapos ang isang araw kapag na-mark mong complete ang lahat ng lesson nito.</p>
      </section>
      <ProgressBar value={(doneCount / DAYS.length) * 100} label="Zero to Hero progress" />
      <p className="muted small">{doneCount} of {DAYS.length} days completed{current >= 0 ? ` · next: Day ${DAYS[current]!.day}` : ' · tapos na ang lahat, hero ka na!'}</p>
      <div className="stack">
        {DAYS.map((d, i) => {
          const phase = phaseOfModule.get(d.lessons[0]!.moduleId)!;
          const newPhase = i === 0 || phaseOfModule.get(DAYS[i - 1]!.lessons[0]!.moduleId)!.id !== phase.id;
          return (
            <div key={d.day}>
              {newPhase && <h2>{phase.title}</h2>}
              <article className="card" aria-current={i === current ? 'step' : undefined} style={i === current ? { borderColor: 'var(--primary)', borderWidth: 2 } : undefined}>
                <div className="row row-between">
                  <h3 style={{ margin: 0 }}>Day {d.day}</h3>
                  <span className={`badge ${doneDay(i) ? 'badge-success' : i === current ? 'badge-primary' : ''}`}>{doneDay(i) ? 'Tapos na' : i === current ? 'Ngayon' : `${d.minutes} min lesson`}</span>
                </div>
                <ul className="module-lessons">
                  {d.lessons.map((l) => (
                    <li key={l.id}>
                      <Link to={`/learn/${l.id}`}>
                        <span className="check" data-done={Boolean(state.completedLessons[l.id])} aria-hidden="true">✓</span>
                        <span>{l.title}<span className="sr-only">{state.completedLessons[l.id] ? ' (completed)' : ''}</span></span>
                      </Link>
                      <p className="small muted" style={{ margin: '2px 0 8px 28px' }}>
                        <Link to={`/quizzes?lesson=${l.id}`}>Quiz</Link>
                        {LABS.filter((lab) => lab.lessonId === l.id).map((lab) => <span key={lab.id}> · <Link to={`/labs/${lab.id}`}>Lab</Link></span>)}
                        {' · '}<Link to={`/flashcards?lesson=${l.id}`}>Flashcards</Link>
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
