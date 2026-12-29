import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { COURSES } from '../data/aiMLCurriculum';

export default function CoursesPage() {
  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader title="Courses" description="Structured paths from zero to advanced. Each course is a set of modules, each module a set of lessons." />
      {COURSES.map((course) => (
        <section key={course.id} className="ui-card" style={{ marginBottom: 24 }}>
          <h2>{course.title}</h2>
          <p>{course.subtitle}</p>
          {course.modules.map((module) => (
            <div key={module.id} style={{ marginTop: 16 }}>
              <h3>{module.title}</h3>
              <p>{module.summary}</p>
              <ul>
                {module.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <strong>{lesson.title}</strong> — {lesson.summary}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
      <p><Link to="/learn" className="ui-btn ui-btn-secondary">Back to Learn</Link></p>
    </div>
  );
}