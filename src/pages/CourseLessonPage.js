import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  Circle,
  Clock,
  Info,
  ListChecks,
} from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import CourseText, { resolveCourseTerm } from '../components/CourseText';
import CourseCodeBlock from '../components/CourseCodeBlock';
import {
  countLessonWords,
  findLesson,
  getAdjacentLessons,
  getLessonContent,
} from '../data/courses';
import {
  getQuizResult,
  isLessonComplete,
  markLessonComplete,
  recordLastCourseLesson,
  saveQuizResult,
} from '../utils/courseProgress';
import '../styles/Courses.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function CourseQuiz({ courseId, moduleId, lessonId, quiz, onPassed }) {
  const saved = useMemo(() => getQuizResult(courseId, lessonId), [courseId, lessonId]);
  const [selected, setSelected] = useState(() => (saved && saved.answers ? saved.answers : {}));
  const [submitted, setSubmitted] = useState(() => Boolean(saved));
  const [lastResult, setLastResult] = useState(() => saved);

  useEffect(() => {
    const nextSaved = getQuizResult(courseId, lessonId);
    setSelected(nextSaved && nextSaved.answers ? nextSaved.answers : {});
    setSubmitted(Boolean(nextSaved));
    setLastResult(nextSaved);
  }, [courseId, lessonId]);

  const answeredCount = Object.keys(selected).length;
  const allAnswered = answeredCount === quiz.length;

  const choose = (questionId, optionIndex) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    let score = 0;
    quiz.forEach((q) => {
      if (selected[q.id] === q.answerIndex) score += 1;
    });
    saveQuizResult(courseId, lessonId, { score, total: quiz.length, answers: selected });
    const updated = getQuizResult(courseId, lessonId);
    setLastResult(updated);
    setSubmitted(true);
    if (score / quiz.length >= 0.7) {
      markLessonComplete(courseId, moduleId, lessonId, true);
      if (typeof onPassed === 'function') onPassed();
    }
  };

  const handleRetry = () => {
    setSelected({});
    setSubmitted(false);
  };

  const displayScore = submitted
    ? quiz.reduce((sum, q) => sum + (selected[q.id] === q.answerIndex ? 1 : 0), 0)
    : null;

  return (
    <div className="crs-quiz">
      {lastResult ? (
        <div className="crs-quiz-summary" role="status">
          <span>
            {submitted
              ? `Score: ${displayScore} / ${quiz.length} (${Math.round((displayScore / quiz.length) * 100)}%)`
              : `Previous best: ${lastResult.bestScore} / ${lastResult.total}`}
          </span>
          <span>
            Best: {lastResult.bestScore} / {lastResult.total} · Attempts: {lastResult.attempts}
          </span>
        </div>
      ) : null}

      {quiz.map((q, qIndex) => {
        const picked = selected[q.id];
        const isCorrect = submitted && picked === q.answerIndex;
        return (
          <div key={q.id} className="crs-quiz-item">
            <fieldset>
              <legend>
                {qIndex + 1}. {q.question}
              </legend>
              <div className="crs-quiz-options">
                {q.options.map((option, optIndex) => {
                  let stateClass = '';
                  if (submitted) {
                    if (optIndex === q.answerIndex) stateClass = 'is-correct';
                    else if (optIndex === picked) stateClass = 'is-wrong';
                  } else if (optIndex === picked) {
                    stateClass = 'is-selected';
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`crs-quiz-option ${stateClass}`}
                      aria-pressed={picked === optIndex}
                      disabled={submitted}
                      onClick={() => choose(q.id, optIndex)}
                    >
                      <span className="crs-quiz-letter" aria-hidden="true">
                        {LETTERS[optIndex]}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {submitted ? (
              <p className={`crs-quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                <strong>{isCorrect ? 'Correct. ' : 'Not quite. '}</strong>
                {q.explanation}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className="crs-quiz-actions">
        {!submitted ? (
          <button
            type="button"
            className="ui-btn ui-btn-primary"
            disabled={!allAnswered}
            onClick={handleSubmit}
          >
            <ListChecks size={16} aria-hidden="true" />
            Check answers ({answeredCount}/{quiz.length})
          </button>
        ) : (
          <button type="button" className="ui-btn ui-btn-secondary" onClick={handleRetry}>
            Retake quiz
          </button>
        )}
      </div>
    </div>
  );
}

export default function CourseLessonPage() {
  const { courseId, moduleId, lessonId } = useParams();
  const found = findLesson(courseId, moduleId, lessonId);
  const content = found ? getLessonContent(courseId, moduleId, lessonId) : null;
  const [completed, setCompleted] = useState(() => isLessonComplete(courseId, lessonId));

  useEffect(() => {
    setCompleted(isLessonComplete(courseId, lessonId));
    if (found && content) {
      recordLastCourseLesson(courseId, moduleId, lessonId);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [courseId, moduleId, lessonId, found, content]);

  if (!found) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader
          trail={[{ label: 'Courses', to: '/courses' }, { label: 'Lesson not found' }]}
          title="That lesson is not here"
          description="Return to the course catalog to open an available lesson."
        />
        <p>
          <Link to="/courses" className="ui-btn ui-btn-secondary">
            Back to Courses
          </Link>
        </p>
      </div>
    );
  }

  const { course, module: mod, lesson: meta } = found;
  const { previous, next, index, total } = getAdjacentLessons(course, lessonId);
  const trail = [
    { label: 'Courses', to: '/courses' },
    { label: course.title, to: `/courses/${course.id}` },
    { label: mod.title, to: `/courses/${course.id}` },
    { label: meta.title },
  ];

  const toggleComplete = () => {
    const nextState = !completed;
    markLessonComplete(courseId, moduleId, lessonId, nextState);
    setCompleted(nextState);
  };

  const prevNextNav = (
    <nav className="crs-prevnext" aria-label="Lesson navigation">
      {previous ? (
        <Link
          to={`/courses/${course.id}/${previous.moduleId}/${previous.lessonId}`}
          className="crs-prevnext-link"
        >
          <span className="crs-prevnext-dir">
            <ArrowLeft size={14} aria-hidden="true" />
            Previous
          </span>
          <span className="crs-prevnext-title">{previous.title}</span>
          <span className="crs-prevnext-mod">{previous.moduleTitle}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          to={`/courses/${course.id}/${next.moduleId}/${next.lessonId}`}
          className="crs-prevnext-link is-next"
        >
          <span className="crs-prevnext-dir">
            Next
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <span className="crs-prevnext-title">{next.title}</span>
          <span className="crs-prevnext-mod">{next.moduleTitle}</span>
        </Link>
      ) : null}
    </nav>
  );

  // Honest syllabus view for unwritten Module 2–15 lessons
  if (!content) {
    const keywordEntries = (meta.keywords || [])
      .map((kw) => ({ key: kw, entry: resolveCourseTerm(kw) }))
      .filter((item) => Boolean(item.entry));

    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader trail={trail} title={meta.title} description={meta.summary} />

        <div className="crs-lead-box">
          <p className="crs-lead-label">Syllabus preview — not written yet</p>
          <p>
            This lesson is part of <strong>{mod.title}</strong> ({index + 1} of {total} in the full syllabus). It is queued to be written after earlier modules are reviewed — no generated filler is shown here.
          </p>
        </div>

        {keywordEntries.length > 0 ? (
          <section className="crs-section">
            <h2>Terms preview</h2>
            <dl className="crs-glossary-grid">
              {keywordEntries.map(({ key, entry }) => (
                <div key={key} className="crs-glossary-item">
                  <dt>{entry.term}</dt>
                  <dd>{entry.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <p>
          <Link to={`/courses/${course.id}`} className="ui-btn ui-btn-secondary">
            Back to syllabus
          </Link>
        </p>
        {prevNextNav}
      </div>
    );
  }

  const wordCount = countLessonWords(content);
  const resolvedTerms = (content.keywords || [])
    .map((kw) => ({ key: kw, entry: resolveCourseTerm(kw) }))
    .filter((item) => Boolean(item.entry));

  const tocItems = [
    ...content.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(content.workedExamples?.length ? [{ id: 'worked-examples', label: 'Worked examples' }] : []),
    ...(content.codeLab ? [{ id: 'code-lab', label: 'Runnable code lab' }] : []),
    ...(content.commonMistakes?.length ? [{ id: 'common-mistakes', label: 'Common mistakes' }] : []),
    ...(content.exercises?.length ? [{ id: 'exercises', label: 'Exercises & solutions' }] : []),
    ...(content.quiz?.length ? [{ id: 'quiz', label: 'Lesson quiz' }] : []),
    ...(resolvedTerms.length ? [{ id: 'glossary', label: 'Key terms glossary' }] : []),
  ];

  return (
    <div className="ui-page">
      <PageHeader trail={trail} title={content.title} description={content.summary}>
        <div className="crs-lesson-top-meta">
          <span>
            <BookOpen size={14} aria-hidden="true" />
            Lesson {index + 1} of {total}
          </span>
          <span>
            <Clock size={14} aria-hidden="true" />
            {content.readMinutes} min read
          </span>
          <span>{wordCount.toLocaleString()} words</span>
          <span>{resolvedTerms.length} tappable terms</span>
        </div>

        <div className="crs-lesson-actions">
          <button
            type="button"
            className={`crs-complete-btn${completed ? ' is-done' : ''}`}
            onClick={toggleComplete}
            aria-pressed={completed}
          >
            {completed ? (
              <CheckCircle size={18} weight="fill" aria-hidden="true" />
            ) : (
              <Circle size={18} aria-hidden="true" />
            )}
            <span>{completed ? 'Completed' : 'Mark complete'}</span>
          </button>
          <Link to={`/courses/${course.id}`} className="ui-btn ui-btn-secondary">
            Course overview
          </Link>
        </div>
      </PageHeader>

      <div className="crs-lesson-shell">
        <article className="crs-lesson-main">
          <details className="crs-toc-mobile">
            <summary>On this page ({tocItems.length} sections)</summary>
            <ol>
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ol>
          </details>

          <div className="crs-lead-box">
            <p className="crs-lead-label">What you will be able to do</p>
            <p>{content.overview}</p>
          </div>

          <div className="crs-tip-strip">
            <Info size={16} aria-hidden="true" />
            <span>Tap any dotted word to read its plain-English meaning right where you are.</span>
          </div>

          {content.sections.map((section) => {
            const seen = new Set();
            return (
              <section key={section.id} id={section.id} className="crs-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>
                    <CourseText text={para} seen={seen} />
                  </p>
                ))}

                {section.table ? (
                  <div className="crs-table-wrap" role="region" aria-label={section.table.caption} tabIndex={0}>
                    <table className="crs-table">
                      <caption>{section.table.caption}</caption>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {section.callout ? (
                  <aside className={`crs-callout is-${section.callout.kind || 'key-idea'}`}>
                    <p className="crs-callout-title">{section.callout.title}</p>
                    <p>
                      <CourseText text={section.callout.body} seen={seen} />
                    </p>
                  </aside>
                ) : null}

                {section.code ? (
                  <CourseCodeBlock
                    title={section.code.title}
                    filename={section.code.filename}
                    language={section.code.language}
                    code={section.code.code}
                    output={section.code.output}
                    explanation={section.code.explanation}
                  />
                ) : null}
              </section>
            );
          })}

          {content.workedExamples?.length ? (
            <section id="worked-examples" className="crs-section">
              <h2>Worked examples</h2>
              {content.workedExamples.map((example) => (
                <article key={example.title} className="crs-example">
                  <div className="crs-example-head">
                    <h3>{example.title}</h3>
                    <p>
                      <CourseText text={example.prompt} />
                    </p>
                  </div>
                  <ol className="crs-example-steps">
                    {example.steps.map((step) => (
                      <li key={step.label} className="crs-example-step">
                        <span className="crs-example-step-label">{step.label}</span>
                        <p>
                          <CourseText text={step.explanation} />
                        </p>
                        {step.code ? (
                          <CourseCodeBlock
                            language="python"
                            code={step.code}
                            output={step.output}
                          />
                        ) : null}
                      </li>
                    ))}
                  </ol>
                  <p className="crs-example-takeaway">
                    <strong>Takeaway: </strong>
                    {example.takeaway}
                  </p>
                </article>
              ))}
            </section>
          ) : null}

          {content.codeLab ? (
            <section id="code-lab" className="crs-section">
              <h2>Runnable code lab: {content.codeLab.title}</h2>
              <p>{content.codeLab.description}</p>
              <CourseCodeBlock
                title={content.codeLab.title}
                filename={content.codeLab.filename}
                language={content.codeLab.language}
                code={content.codeLab.code}
                output={content.codeLab.output}
              />
              {content.codeLab.experiments?.length ? (
                <div className="crs-lab-experiments">
                  <h3>Try changing these yourself</h3>
                  <ol>
                    {content.codeLab.experiments.map((exp, idx) => (
                      <li key={idx}>
                        <CourseText text={exp} />
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </section>
          ) : null}

          {content.commonMistakes?.length ? (
            <section id="common-mistakes" className="crs-section">
              <h2>Common mistakes</h2>
              {content.commonMistakes.map((mistake) => (
                <article key={mistake.title} className="crs-mistake">
                  <h3>{mistake.title}</h3>
                  <div className="crs-mistake-grid">
                    <div className="crs-mistake-box is-wrong">
                      <span className="crs-mistake-tag">Avoid</span>
                      <pre>{mistake.wrong}</pre>
                    </div>
                    <div className="crs-mistake-box is-right">
                      <span className="crs-mistake-tag">Instead</span>
                      <pre>{mistake.right}</pre>
                    </div>
                  </div>
                  <p>
                    <strong>Why it fails: </strong>
                    {mistake.why}
                  </p>
                  <p>
                    <strong>Fix: </strong>
                    {mistake.fix}
                  </p>
                </article>
              ))}
            </section>
          ) : null}

          {content.exercises?.length ? (
            <section id="exercises" className="crs-section">
              <h2>Exercises with solutions</h2>
              {content.exercises.map((ex, idx) => (
                <article key={ex.id} className="crs-exercise">
                  <div className="crs-exercise-head">
                    <h3>Exercise {idx + 1}</h3>
                    <span className="crs-badge">{ex.difficulty}</span>
                  </div>
                  <p>
                    <CourseText text={ex.prompt} />
                  </p>

                  <details className="crs-disclosure">
                    <summary>Hint</summary>
                    <div className="crs-disclosure-body">
                      <p>
                        <CourseText text={ex.hint} />
                      </p>
                    </div>
                  </details>

                  <details className="crs-disclosure">
                    <summary>Show solution</summary>
                    <div className="crs-disclosure-body">
                      <p>
                        <CourseText text={ex.solution} />
                      </p>
                      {ex.solutionCode ? (
                        <CourseCodeBlock language="python" code={ex.solutionCode} />
                      ) : null}
                    </div>
                  </details>
                </article>
              ))}
            </section>
          ) : null}

          {content.quiz?.length ? (
            <section id="quiz" className="crs-section">
              <h2>Lesson quiz</h2>
              <p>Score 70% or higher to mark this lesson complete automatically.</p>
              <CourseQuiz
                courseId={course.id}
                moduleId={mod.id}
                lessonId={lessonId}
                quiz={content.quiz}
                onPassed={() => setCompleted(true)}
              />
            </section>
          ) : null}

          {resolvedTerms.length ? (
            <section id="glossary" className="crs-section">
              <h2>Key terms glossary</h2>
              <dl className="crs-glossary-grid">
                {resolvedTerms.map(({ key, entry }) => (
                  <div key={key} className="crs-glossary-item">
                    <dt>{entry.term}</dt>
                    <dd>{entry.definition}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <div className="crs-lesson-finish">
            <p>
              {completed
                ? 'This lesson is marked complete. Continue whenever you are ready.'
                : 'Finished reading and running the code? Mark it complete to save your progress.'}
            </p>
            <button
              type="button"
              className={`crs-complete-btn${completed ? ' is-done' : ''}`}
              onClick={toggleComplete}
              aria-pressed={completed}
            >
              {completed ? (
                <CheckCircle size={18} weight="fill" aria-hidden="true" />
              ) : (
                <Circle size={18} aria-hidden="true" />
              )}
              <span>{completed ? 'Completed' : 'Mark complete'}</span>
            </button>
          </div>

          {prevNextNav}
        </article>

        <aside className="crs-toc" aria-label="On this page">
          <h2>On this page</h2>
          <ol>
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
