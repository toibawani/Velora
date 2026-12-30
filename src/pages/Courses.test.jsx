import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CoursesPage from './CoursesPage';
import CourseOverviewPage from './CourseOverviewPage';
import CourseLessonPage from './CourseLessonPage';
import { AI_ML_M1_LESSONS } from '../data/courses/ai-ml/m1';
import { resolveCourseTerm } from '../components/CourseText';
import { getCourseProgress } from '../utils/courseProgress';

const renderCourseRoute = (initialEntry) =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseOverviewPage />} />
        <Route path="/courses/:courseId/:moduleId/:lessonId" element={<CourseLessonPage />} />
      </Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = jest.fn();
});

describe('AI/ML Module 1 data integrity', () => {
  const lessons = Object.values(AI_ML_M1_LESSONS);

  test('has all 5 complete lessons with substantive content', () => {
    expect(lessons).toHaveLength(5);
    lessons.forEach((lesson) => {
      expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.workedExamples.length).toBeGreaterThanOrEqual(1);
      expect(lesson.codeLab.code.length).toBeGreaterThan(80);
      expect(lesson.codeLab.output.length).toBeGreaterThan(10);
      expect(lesson.commonMistakes.length).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(4);
      lesson.quiz.forEach((q) => {
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(20);
      });
    });
  });

  test('every [[inline term]] and keyword resolves to a real glossary definition', () => {
    const missing = [];
    const inlinePattern = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;

    lessons.forEach((lesson) => {
      lesson.keywords.forEach((kw) => {
        if (!resolveCourseTerm(kw)) missing.push(`${lesson.id}: keyword "${kw}"`);
      });

      const blobs = [
        lesson.overview,
        ...lesson.sections.flatMap((s) => [...s.paragraphs, s.callout?.body || '']),
        ...lesson.workedExamples.flatMap((ex) => [ex.prompt, ex.takeaway, ...ex.steps.map((st) => st.explanation)]),
        ...lesson.exercises.flatMap((ex) => [ex.prompt, ex.hint, ex.solution]),
      ];

      blobs.forEach((text) => {
        let match = inlinePattern.exec(text || '');
        while (match !== null) {
          const key = (match[2] || match[1]).trim().toLowerCase();
          if (!resolveCourseTerm(key)) {
            missing.push(`${lesson.id}: inline term "${key}"`);
          }
          match = inlinePattern.exec(text || '');
        }
        inlinePattern.lastIndex = 0;
      });
    });

    expect(missing).toEqual([]);
  });
});

describe('Courses UI and saved progress', () => {
  test('catalog renders the AI/ML course and planned tracks', () => {
    renderCourseRoute('/courses');
    expect(screen.getByRole('heading', { name: 'Courses' })).toBeInTheDocument();
    expect(screen.getByText(/Artificial Intelligence and Machine Learning/i)).toBeInTheDocument();
    expect(screen.getByText(/5 written of 64 lessons/i)).toBeInTheDocument();
    expect(screen.getByText(/Robotics & Embodied Engineering/i)).toBeInTheDocument();
  });

  test('course overview renders module list and navigates into Lesson 1', () => {
    renderCourseRoute('/courses/ai-ml');
    expect(screen.getByText(/Module 1: Computers and Python/i)).toBeInTheDocument();
    expect(screen.getByText(/Module 15: Capstone Projects/i)).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /What a computer is/i });
    expect(links.length).toBeGreaterThanOrEqual(2);
    links.forEach((link) => expect(link).toHaveAttribute('href', '/courses/ai-ml/m1/m1-l1'));
  });

  test('lesson page opens inline tap-to-define glossary popover and closes on Escape', () => {
    renderCourseRoute('/courses/ai-ml/m1/m1-l1');
    expect(screen.getByRole('heading', { name: 'What a computer is' })).toBeInTheDocument();

    const trigger = screen.getAllByRole('button', { name: /Define Hardware/i })[0];
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('note', { name: /Hardware/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('marking a lesson complete and taking the quiz saves progress locally', () => {
    renderCourseRoute('/courses/ai-ml/m1/m1-l2');
    const markBtn = screen.getAllByRole('button', { name: /Mark complete/i })[0];
    fireEvent.click(markBtn);
    expect(getCourseProgress('ai-ml').completedLessons).toContain('m1-l2');

    // Answer all 4 quiz questions in m1-l2 correctly
    const quiz = AI_ML_M1_LESSONS['m1-l2'].quiz;
    quiz.forEach((q) => {
      const correctOptionText = q.options[q.answerIndex];
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correctOptionText.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    });
    fireEvent.click(screen.getByRole('button', { name: /Check answers/i }));
    expect(screen.getByText(/Score: 4 \/ 4 \(100%\)/i)).toBeInTheDocument();
    expect(getCourseProgress('ai-ml').quizResults['m1-l2'].bestScore).toBe(4);
  });

  test('navigating Next crosses from Module 1 Lesson 5 to Module 2 syllabus preview', () => {
    renderCourseRoute('/courses/ai-ml/m1/m1-l5');
    fireEvent.click(screen.getByRole('link', { name: /Next/i }));
    expect(screen.getByRole('heading', { name: 'Vectors and matrices' })).toBeInTheDocument();
    expect(screen.getByText(/Syllabus preview — not written yet/i)).toBeInTheDocument();
  });
});
