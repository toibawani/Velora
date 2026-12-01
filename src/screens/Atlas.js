import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Compass,
  Flame,
  Layers,
  LogOut,
  Menu,
  NotebookPen,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { KNOWLEDGE_FIELDS, KNOWLEDGE_STATS } from '../data/knowledgeFields';
import { resolveAtlasTopic } from '../data/atlasResolution';
import { domainForDiscipline } from '../data/domains';
import { PRIMARY_SCREENS, SCREENS } from '../navigation';
import { trackEvent } from '../utils/analytics';
import { trackTopicOpened } from '../utils/siteAnalytics';
import { getLastLesson, saveLastLesson } from '../utils/resumePath';
import { getAnalyticsData } from '../utils/analyticsStorage';
import {
  getDailyRabbitHole,
  readNotebook,
  saveAnswer,
  removeAnswer,
  notebookMarkdown,
  NOTEBOOK_FILENAME,
} from '../utils/dailyRabbitHole';
import DailyDiagram from '../components/DailyDiagram';
import ThemeToggle from '../components/ThemeToggle';
import '../styles/Atlas.css';
import '../styles/pillars.css';

const SUBJECT_BY_FIELD = { philosophy: 'philosophy', history: 'history', science: 'physics' };

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

const greetingFor = (hour) => {
  if (hour < 5) return 'Still reading';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const isToday = (timestamp) => {
  if (!Number.isFinite(timestamp)) return false;
  const then = new Date(timestamp);
  const now = new Date();
  return (
    then.getFullYear() === now.getFullYear() &&
    then.getMonth() === now.getMonth() &&
    then.getDate() === now.getDate()
  );
};

const fieldTotals = (field) => {
  let total = 0;
  let written = 0;
  field.disciplines.forEach((discipline) => {
    discipline.modules.forEach((moduleItem) => {
      moduleItem.topics.forEach((topic) => {
        total += 1;
        const kind = resolveAtlasTopic({
          fieldId: field.id,
          disciplineId: discipline.id,
          moduleName: moduleItem.name,
          topic,
        }).kind;
        if (kind === 'lesson' || kind === 'deep-read') written += 1;
      });
    });
  });
  return { total, written };
};

/** Every topic in the atlas that actually has something to read behind it. */
const writtenEntries = () => {
  const entries = [];
  KNOWLEDGE_FIELDS.forEach((field) => {
    field.disciplines.forEach((discipline) => {
      discipline.modules.forEach((moduleItem) => {
        moduleItem.topics.forEach((topic) => {
          const resolution = resolveAtlasTopic({
            fieldId: field.id,
            disciplineId: discipline.id,
            moduleName: moduleItem.name,
            topic,
          });
          if (resolution.kind === 'lesson' || resolution.kind === 'deep-read') {
            entries.push({ field, discipline, module: moduleItem, resolution });
          }
        });
      });
    });
  });
  return entries;
};

/** A ring that shows one real percentage. */
function ProgressRing({ percent = 0, label }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const filled = circumference * (Math.max(0, Math.min(100, percent)) / 100);
  return (
    <div className="dash-ring" role="img" aria-label={label}>
      <svg viewBox="0 0 88 88" aria-hidden="true">
        <circle className="dash-ring-track" cx="44" cy="44" r={radius} />
        <circle
          className="dash-ring-fill"
          cx="44"
          cy="44"
          r={radius}
          strokeDasharray={`${filled} ${circumference - filled}`}
        />
      </svg>
      <span className="dash-ring-value">{percent}%</span>
    </div>
  );
}

/**
 * The atlas: every field, its disciplines, and all 572 topics with the ones that
 * have something to read marked as readable.
 *
 * This screen was the whole of Home until Home became a first screen. The topic
 * ledger and its search are the only place the app shows a topic that is listed
 * but not written yet, so the browser moved here rather than being deleted. It
 * is a drawer destination, not a door, because browsing 572 titles is what you
 * do after you have decided to read, not what a stranger needs first.
 *
 * The dashboard this file was cut from is still inside it, unreachable, and it
 * goes when the domain pages replace it. Nothing routes to it, and the "view"
 * state starts on the ledger.
 */
function Atlas({
  user,
  setScreen,
  onOpenDomain,
  setSelectedSubject,
  onOpenLesson,
  onOpenDeepRead,
  onForgetProfile,
  showToast,
}) {
  const [view, setView] = useState('subject');
  const [activeFieldId, setActiveFieldId] = useState(KNOWLEDGE_FIELDS[0].id);
  const [activeDisciplineId, setActiveDisciplineId] = useState(KNOWLEDGE_FIELDS[0].disciplines[0].id);
  const [query, setQuery] = useState('');
  const [notebook, setNotebook] = useState(() => readNotebook());
  const searchRef = useRef(null);

  const daily = useMemo(() => getDailyRabbitHole(), []);
  const analytics = useMemo(() => getAnalyticsData(), []);
  const coverage = useMemo(
    () => KNOWLEDGE_FIELDS.map((field) => ({ field, ...fieldTotals(field) })),
    []
  );
  const shelf = useMemo(() => writtenEntries(), []);

  const totalWritten = coverage.reduce((sum, item) => sum + item.written, 0);
  const totalListed = coverage.reduce((sum, item) => sum + item.total, 0);

  const savedToday = useMemo(
    () => notebook.find((item) => item.date === daily?.date) || null,
    [notebook, daily]
  );
  const [draft, setDraft] = useState(() => savedToday?.text || '');
  const [saveNote, setSaveNote] = useState('');
  const lastLesson = getLastLesson();

  const firstName = (user?.name || 'scholar').split(' ')[0];
  const greeting = greetingFor(new Date().getHours());

  const week = useMemo(() => {
    const byDay = new Map();
    (analytics.weeklyActivity || []).forEach((day) => {
      byDay.set(day.day, (byDay.get(day.day) || 0) + (Number(day.minutes) || 0));
    });
    return WEEKDAYS.map((day) => ({ day, minutes: byDay.get(day) || 0 }));
  }, [analytics]);

  const weekMinutes = week.reduce((sum, day) => sum + day.minutes, 0);
  const weekPeak = Math.max(60, ...week.map((day) => day.minutes));
  const sessions = (analytics.weeklyActivity || []).reduce(
    (sum, day) => sum + (Number(day.sessions) || 0),
    0
  );

  // The three honest goals the dashboard can show: they are derived from what
  // the device recorded, not from a target invented on the learner's behalf.
  const goals = [
    {
      id: 'today',
      label: 'Open something today',
      detail: lastLesson ? lastLesson.topicTitle : 'No lesson opened yet',
      done: Boolean(lastLesson && isToday(lastLesson.openedAt)),
      value: lastLesson && isToday(lastLesson.openedAt) ? 100 : 0,
    },
    {
      id: 'note',
      label: 'Write it back',
      detail: `${notebook.length} of 3 notebook answers`,
      done: notebook.length >= 3,
      value: Math.min(100, Math.round((notebook.length / 3) * 100)),
    },
    {
      id: 'read',
      label: 'Read for two hours',
      detail: `${analytics.totalHoursStudied || 0} of 2 hours recorded`,
      done: (analytics.totalHoursStudied || 0) >= 2,
      value: Math.min(100, Math.round(((analytics.totalHoursStudied || 0) / 2) * 100)),
    },
  ];

  // Real recommendations: written topics from the atlas, skipping whatever is
  // already open, spread across fields so the suggestion is not one subject.
  const recommendations = useMemo(() => {
    const picked = [];
    const seenFields = new Set();
    const passes = [true, false];
    passes.forEach((onlyNewFields) => {
      shelf.forEach((entry) => {
        if (picked.length >= 3) return;
        if (lastLesson && entry.resolution.topicId === lastLesson.topicId) return;
        if (picked.some((item) => item.resolution.topicId === entry.resolution.topicId)) return;
        if (onlyNewFields && seenFields.has(entry.field.id)) return;
        picked.push(entry);
        seenFields.add(entry.field.id);
      });
    });
    return picked.slice(0, 3);
  }, [shelf, lastLesson]);

  const resumeTarget = lastLesson
    ? { kind: 'resume', subject: lastLesson.subject, topicId: lastLesson.topicId, title: lastLesson.topicTitle }
    : recommendations[0]
      ? {
          kind: 'recommend',
          subject:
            recommendations[0].resolution.kind === 'deep-read'
              ? SUBJECT_BY_FIELD[recommendations[0].resolution.fieldId] || 'physics'
              : recommendations[0].resolution.subject,
          readId: recommendations[0].resolution.readId,
          levelId: recommendations[0].resolution.levelId,
          topicId: recommendations[0].resolution.topicId,
          title: recommendations[0].resolution.title,
          field: recommendations[0].field.label,
        }
      : null;

  const resumePercent = lastLesson && Number.isFinite(lastLesson.percent) ? lastLesson.percent : null;

  useEffect(() => {
    trackEvent('screen_view', { screen: 'universe', design: 'workspace-v2' });
  }, []);

  const activeField = KNOWLEDGE_FIELDS.find((field) => field.id === activeFieldId) || KNOWLEDGE_FIELDS[0];
  const activeDiscipline =
    activeField.disciplines.find((discipline) => discipline.id === activeDisciplineId) ||
    activeField.disciplines[0];

  const totals = useMemo(() => fieldTotals(activeField), [activeField]);

  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (normalized.length < 2) return [];
    return KNOWLEDGE_FIELDS.flatMap((field) =>
      field.disciplines.flatMap((discipline) =>
        discipline.modules.flatMap((moduleItem) =>
          moduleItem.topics
            .filter((topic) => topic.toLowerCase().includes(normalized))
            .map((topic) => ({ field, discipline, module: moduleItem, topic }))
        )
      )
    ).slice(0, 8);
  }, [query]);

  const openResolution = (resolution, fieldLabel, fieldCoverage) => {
    trackTopicOpened(resolution.title, resolution.subject || fieldLabel);

    if (resolution.kind === 'lesson') {
      setSelectedSubject(resolution.subject);
      saveLastLesson(resolution.subject, resolution.topicId, resolution.title);
      onOpenLesson?.(resolution.subject, resolution.topicId);
      return;
    }
    if (resolution.kind === 'deep-read') {
      setSelectedSubject(SUBJECT_BY_FIELD[resolution.fieldId] || 'physics');
      onOpenDeepRead?.(resolution.readId, resolution.levelId);
      return;
    }
    showToast?.(
      `${resolution.title} is listed in the atlas but not written yet. ${fieldCoverage.written} of ${fieldCoverage.total} topics in ${fieldLabel} have content today.`,
      'info'
    );
  };

  const openTopic = (field, discipline, moduleItem, topic) => {
    const resolution = resolveAtlasTopic({
      fieldId: field.id,
      disciplineId: discipline.id,
      moduleName: moduleItem.name,
      topic,
    });
    openResolution(resolution, field.label, fieldTotals(field));
    trackEvent('atlas_topic_opened', {
      fieldId: field.id,
      disciplineId: discipline.id,
      topic,
      outcome: resolution.kind,
    });
  };

  const openRecommendation = (entry) => {
    openResolution(entry.resolution, entry.field.label, fieldTotals(entry.field));
  };

  const openField = (field) => {
    setActiveFieldId(field.id);
    setActiveDisciplineId(field.disciplines[0].id);
    setView('subject');
    trackEvent('curriculum_field_selected', { fieldId: field.id });
    window.scrollTo?.({ top: 0, behavior: 'auto' });
  };

  const readTheFullIdea = () => {
    if (!daily?.read) return;
    if (daily.read.kind === 'lesson') {
      setSelectedSubject(daily.read.subject);
      onOpenLesson?.(daily.read.subject, daily.read.topicId);
      return;
    }
    setSelectedSubject(SUBJECT_BY_FIELD[daily.term.subject] || 'physics');
    onOpenDeepRead?.(daily.read.readId);
  };

  const handleSave = () => {
    const result = saveAnswer({
      date: daily.date,
      entryId: daily.id,
      prompt: daily.prompt,
      termId: daily.termId,
      text: draft,
    });
    if (result === 'none') {
      setNotebook(readNotebook());
      setSaveNote(`Saved for ${formatDate(daily.date)}.`);
      showToast?.('Saved to your notebook.', 'success');
    } else {
      setSaveNote('This browser refused the write, so nothing was saved.');
      showToast?.('This browser refused to store the answer.', 'info');
    }
  };

  const handleDelete = (date) => {
    setNotebook(readNotebook().filter((item) => item.date !== date));
    removeAnswer(date);
    if (date === daily.date) setDraft('');
    showToast?.('Removed from your notebook.', 'info');
  };

  const exportNotebook = () => {
    try {
      const blob = new Blob([notebookMarkdown(notebook)], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = NOTEBOOK_FILENAME;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      showToast?.('Notebook exported as Markdown.', 'success');
    } catch {
      showToast?.('This browser would not download the file.', 'info');
    }
  };

  const focusSearch = () => {
    searchRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    searchRef.current?.querySelector('input')?.focus();
  };

  const searchBox = (
    <div className="rh-search" ref={searchRef}>
      <Search size={18} aria-hidden="true" />
      <label className="sr-only" htmlFor="curriculum-search">Search the knowledge atlas</label>
      <input
        id="curriculum-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search entanglement, monsoons, virtue ethics…"
        autoComplete="off"
      />
      {query && (
        <button type="button" className="rh-search-clear" onClick={() => setQuery('')} aria-label="Clear curriculum search">
          <X size={16} />
        </button>
      )}
      {query.trim().length >= 2 && (
        <div className="rh-search-results" role="region" aria-label="Curriculum search results">
          <p>
            {searchResults.length
              ? `${searchResults.length} matches across the atlas`
              : 'No matching ideas yet'}
          </p>
          {searchResults.map((result) => (
            <button
              type="button"
              key={`${result.field.id}-${result.discipline.id}-${result.module.name}-${result.topic}`}
              aria-label={`${result.topic}, ${result.field.label}`}
              onClick={() => {
                openTopic(result.field, result.discipline, result.module, result.topic);
                setQuery('');
              }}
            >
              <span>{result.topic}</span>
              <small>{result.field.label} / {result.discipline.name}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  // The layout audit opens a lesson through this control rather than by reaching
  // into React state, so it needs a hook that survives a restyle. It used to
  // look for `.rh-resume`, a class the home rebuild renamed to `dash-resume`;
  // the check then reported "resume card not found" for two subjects at both
  // widths while the card was on screen the whole time.
  const resumeCard = resumeTarget && (
    <section
      className="dash-resume"
      data-testid="home-resume"
      aria-label={resumeTarget.title}
    >
      <div className="dash-resume-body">
        <div className="dash-resume-copy">
        <p className="dash-resume-kicker">
          {resumeTarget.kind === 'resume' ? 'Continue where you left off' : 'A good place to begin'}
        </p>
        <h2 className="dash-resume-title">{resumeTarget.title}</h2>
        <p className="dash-resume-meta">
          {resumeTarget.kind === 'resume'
            ? `${resumeTarget.subject} · pick up your reading`
            : `${resumeTarget.field || 'The atlas'} · written and ready`}
        </p>

        {resumeTarget.kind === 'resume' && resumePercent !== null && (
          <div className="dash-resume-progress">
            <div
              className="dash-resume-bar"
              role="progressbar"
              aria-label={`${resumeTarget.title} read`}
              aria-valuenow={resumePercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span className="dash-resume-fill" style={{ width: `${resumePercent}%` }} />
            </div>
            <p className="dash-resume-percent">{resumePercent}% read</p>
          </div>
        )}
        </div>

        <div className="dash-resume-action">
        <button
          type="button"
          className="dash-btn dash-btn--light"
          onClick={() => {
            if (resumeTarget.kind === 'resume') {
              setSelectedSubject(resumeTarget.subject);
              onOpenLesson?.(resumeTarget.subject, resumeTarget.topicId);
              return;
            }
            if (resumeTarget.readId) {
              setSelectedSubject(resumeTarget.subject);
              onOpenDeepRead?.(resumeTarget.readId, resumeTarget.levelId);
              return;
            }
            setSelectedSubject(resumeTarget.subject);
            onOpenLesson?.(resumeTarget.subject, resumeTarget.topicId);
          }}
        >
          {resumeTarget.kind === 'resume' ? 'Resume lesson' : 'Begin lesson'}
          <ArrowRight size={15} aria-hidden="true" />
        </button>
        </div>
      </div>

      {resumePercent !== null && <ProgressRing percent={resumePercent} label={`${resumeTarget.title}, ${resumePercent} percent read`} />}
    </section>
  );

  const goalsCard = (
    <section className="dash-card dash-goals" aria-labelledby="dash-goals-title">
      <header className="dash-card-head">
        <div>
          <p className="dash-kicker">Momentum</p>
          <h2 id="dash-goals-title">Your goals</h2>
        </div>
        <Target size={18} aria-hidden="true" className="dash-head-icon" />
      </header>
      <div className="dash-goal-list">
        {goals.map((goal) => (
          <div key={goal.id} className={`dash-goal ${goal.done ? 'is-done' : ''}`}>
            <span className="dash-goal-check" aria-hidden="true">
              {goal.done ? <Check size={13} /> : <span className="dash-goal-dot" />}
            </span>
            <div className="dash-goal-body">
              <div className="dash-goal-top">
                <span className="dash-goal-label">{goal.label}</span>
                <span className="dash-goal-value">{goal.value}%</span>
              </div>
              <p className="dash-goal-detail">{goal.detail}</p>
              <span className="dash-goal-track">
                <span style={{ width: `${goal.value}%` }} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const weekCard = (
    <section className="dash-card dash-week" aria-labelledby="dash-week-title">
      <header className="dash-card-head">
        <div>
          <p className="dash-kicker">Recorded time</p>
          <h2 id="dash-week-title">This week</h2>
        </div>
        <span className="dash-pill">
          <Clock3 size={13} aria-hidden="true" />
          {analytics.totalHoursStudied || 0} hrs
        </span>
      </header>

      {weekMinutes === 0 ? (
        <p className="dash-week-empty">
          No sessions recorded yet this week. Close a lesson and its minutes appear here.
        </p>
      ) : (
        <div className="dash-week-chart" role="group" aria-label={`Minutes recorded by weekday: ${week.map((day) => `${day.day} ${day.minutes}`).join(', ')}`}>
          {week.map((day) => (
            <div key={day.day} className="dash-week-col">
              <span className="dash-week-bar-track">
                <span
                  className="dash-week-bar"
                  style={{ height: `${Math.max(3, Math.round((day.minutes / weekPeak) * 100))}%` }}
                />
              </span>
              <span className="dash-week-day">{day.day}</span>
            </div>
          ))}
        </div>
      )}

      <div className="dash-week-foot">
        <span><strong>{sessions}</strong> sessions closed</span>
        <span><strong>{Math.round(weekMinutes / 60 * 10) / 10}</strong> hrs this device</span>
      </div>
    </section>
  );

  return (
    <div className="universe-home uh-app-shell">
      {/* ── Workspace navigation ─────────────────────────────── */}
      <aside className="uh-sidebar" aria-label="Velora sidebar navigation">
        <div className="uh-sidebar-top">
          <button className="uh-brand" type="button" onClick={() => setScreen('universe')} aria-label="VELORA home">
            <span className="uh-brand-mark">V</span>
            <span className="uh-brand-text">
              <strong>VELORA</strong>
              <small>The knowledge atlas</small>
            </span>
          </button>
        </div>

        <nav className="uh-sidebar-nav" aria-label="Primary navigation">
          {PRIMARY_SCREENS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                className="uh-nav-item"
                onClick={() => setScreen(item.id)}
              >
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                <span className="uh-nav-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* One level below the doors: the long-form library, which has no tab of
            its own. Minds and Simulate were listed here too, so once they became
            doors the sidebar showed each of them twice - once in the bar order
            above and once in this group. A shortcut that duplicates a door is
            not a shortcut. */}
        <nav className="uh-sidebar-nav uh-sidebar-more" aria-label="The library">
          <p className="uh-nav-group">The library</p>
          {SCREENS.filter((item) => ['dossiers', 'account'].includes(item.id)).map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                className="uh-nav-item"
                onClick={() => setScreen(item.id)}
              >
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                <span className="uh-nav-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="uh-sidebar-note">
          <Sparkles size={15} aria-hidden="true" />
          <p>Learning is exploration, not memorisation.</p>
        </div>

        <div className="uh-sidebar-footer">
          <div className="uh-sidebar-user">
            <span className="uh-user-avatar" aria-hidden="true">{firstName.slice(0, 1).toUpperCase()}</span>
            <span className="uh-user-meta">
              <strong>{user?.name || 'Scholar'}</strong>
              <small>On this device</small>
            </span>
          </div>
          <div className="uh-sidebar-controls">
            <ThemeToggle />
            <button
              type="button"
              className="uh-icon-button"
              onClick={onForgetProfile}
              aria-label="Forget this device profile"
              title="Removes the name stored in this browser. It is not a sign out."
            >
              <LogOut size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main workspace ───────────────────────────────────── */}
      <div className="uh-content-area">
        <header className="uh-mobile-header">
          <button className="uh-brand" type="button" onClick={() => setScreen('universe')} aria-label="VELORA home">
            <span className="uh-brand-mark">V</span>
            <span className="uh-brand-text"><strong>VELORA</strong><small>The knowledge atlas</small></span>
          </button>
          <div className="uh-mobile-header-actions">
            <button
              type="button"
              className="uh-icon-button"
              onClick={() => window.dispatchEvent(new Event('velora:open-nav'))}
              aria-label="Open navigation"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="uh-icon-button"
              onClick={onForgetProfile}
              aria-label="Forget this device profile"
            >
              <LogOut size={16} aria-hidden="true" />
            </button>
          </div>
        </header>

        {view === 'today' ? (
          <main className="uh-main uh-dashboard">
            <header className="dash-hero">
              <div className="dash-hero-copy">
                <p className="dash-dateline">
                  <CalendarDays size={14} aria-hidden="true" />
                  <time dateTime={daily?.date}>{formatDate(new Date())}</time>
                  <span className="dash-dateline-sep" aria-hidden="true" />
                  Your learning workspace
                </p>
                <h1 className="dash-title">
                  {greeting}, <em>{firstName}.</em>
                </h1>
                <p className="dash-intro">
                  {lastLesson
                    ? `You left off in ${lastLesson.topicTitle}. There is a question waiting, and ${totalWritten} written ideas to wander through.`
                    : `There are ${totalWritten} written ideas across ${KNOWLEDGE_STATS.fields} fields. Start anywhere — the atlas keeps track of where you have been.`}
                </p>
                <div className="dash-hero-actions">
                  <button type="button" className="dash-btn dash-btn--ink" onClick={() => setScreen('learn')}>
                    <BookOpen size={16} aria-hidden="true" />
                    Go to Learn
                  </button>
                  <button type="button" className="dash-btn dash-btn--quiet" onClick={focusSearch}>
                    <Search size={15} aria-hidden="true" />
                    Search the atlas
                  </button>
                </div>
              </div>

              <div className="dash-hero-stats" aria-label="At a glance">
                <div className="dash-stat">
                  <span className="dash-stat-value">{totalWritten}</span>
                  <span className="dash-stat-label">written topics</span>
                  <span className="dash-stat-bar"><span style={{ width: `${Math.round((totalWritten / totalListed) * 100)}%` }} /></span>
                </div>
                <div className="dash-stat">
                  <span className="dash-stat-value">{analytics.totalHoursStudied || 0}<small>h</small></span>
                  <span className="dash-stat-label">reading recorded</span>
                  <span className="dash-stat-note">Measured, never estimated</span>
                </div>
                <div className="dash-stat">
                  <span className="dash-stat-value">{notebook.length}</span>
                  <span className="dash-stat-label">notebook answers</span>
                  <span className="dash-stat-note">Stored in this browser</span>
                </div>
              </div>
            </header>

            <div className="dash-grid">
              <div className="dash-main-col">
                {resumeCard}

                <section className="dash-next" aria-labelledby="dash-next-title">
                  <header className="dash-card-head dash-card-head--plain">
                    <div>
                      <p className="dash-kicker">Recommended</p>
                      <h2 id="dash-next-title">What to learn next</h2>
                    </div>
                    <button type="button" className="dash-textlink" onClick={() => setScreen('learn')}>
                      All subjects <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </header>

                  <div className="dash-next-list">
                    {recommendations.length === 0 && (
                      <p className="dash-empty">Nothing to recommend yet. The atlas is still being written.</p>
                    )}
                    {recommendations.map((entry, index) => (
                      <button
                        type="button"
                        key={`${entry.field.id}-${entry.resolution.topicId}`}
                        className="dash-next-item"
                        onClick={() => openRecommendation(entry)}
                      >
                        <span className="dash-next-index">{String(index + 1).padStart(2, '0')}</span>
                        <span className="dash-next-body">
                          <span className="dash-next-topic">{entry.resolution.title}</span>
                          <span className="dash-next-meta">
                            {entry.field.label} · {entry.discipline.name} · {entry.resolution.kind === 'deep-read' ? 'deep read' : 'lesson'}
                          </span>
                        </span>
                        <span className="dash-next-go" aria-hidden="true">
                          <ArrowRight size={16} />
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="dash-daily" aria-labelledby="dash-daily-title">
                  <header className="dash-daily-head">
                    <div>
                      <p className="dash-kicker">The daily rabbit hole</p>
                      <h2 id="dash-daily-title">One question a day.<em>Answer it in your own words.</em></h2>
                    </div>
                    <span className="dash-pill dash-pill--teal">
                      <Flame size={13} aria-hidden="true" />
                      {daily?.term.subject || 'Curious Dictionary'}
                    </span>
                  </header>

                  {daily && (
                    <>
                      <div className="dash-daily-question">
                        <h3 id="rh-question">{daily.prompt}</h3>
                        <p className="dash-daily-lead">{daily.lead}</p>
                      </div>

                      <div className="dash-daily-grid">
                        <div className="dash-daily-figure">
                          <DailyDiagram kind={daily.diagram} />
                          <p className="dash-notice">
                            <strong>What to notice.</strong> {daily.notice}
                          </p>
                        </div>

                        <div className="dash-write">
                          <label htmlFor="rh-answer">Explain it back, in your own words</label>
                          <textarea
                            id="rh-answer"
                            rows={4}
                            value={draft}
                            onChange={(event) => {
                              setDraft(event.target.value);
                              setSaveNote('');
                            }}
                            placeholder="Start anywhere. One sentence is enough."
                          />
                          <div className="dash-write-row">
                            <button
                              type="button"
                              className="dash-btn dash-btn--ink"
                              onClick={handleSave}
                              disabled={!draft.trim()}
                            >
                              {savedToday ? 'Update today’s answer' : 'Save to notebook'}
                            </button>
                            <button type="button" className="dash-textlink" onClick={exportNotebook}>
                              Export notebook as Markdown
                            </button>
                          </div>
                          <p className="dash-save-note" role="status">
                            {saveNote || (savedToday ? 'An answer for today is already in your notebook.' : '')}
                          </p>
                        </div>
                      </div>

                      <details className="rh-compare">
                        <summary>Compare with the dictionary</summary>
                        <p className="rh-term">
                          <strong>{daily.term.term}</strong> {daily.term.tagline}
                        </p>
                        <p>{daily.term.explanation}</p>
                        <p className="rh-example">Example. {daily.term.example}</p>
                      </details>

                      <div className="dash-daily-foot">
                        {daily.read && (
                          <button type="button" className="dash-btn dash-btn--quiet" onClick={readTheFullIdea}>
                            Read the full idea <ArrowRight size={15} aria-hidden="true" />
                          </button>
                        )}
                        <span>{daily.term.term} · {daily.term.subject}</span>
                      </div>
                    </>
                  )}
                </section>
              </div>

              <aside className="dash-rail" aria-label="Your progress">
                {weekCard}
                {goalsCard}

                <section className="dash-card dash-notebook" aria-labelledby="rh-notebook-title">
                  <header className="dash-card-head">
                    <div>
                      <p className="dash-kicker">In your words</p>
                      <h2 id="rh-notebook-title">Your notebook</h2>
                    </div>
                    <NotebookPen size={18} aria-hidden="true" className="dash-head-icon" />
                  </header>
                  <p className="dash-notebook-count">
                    {notebook.length === 0
                      ? 'Nothing saved yet. Today’s answer will be the first entry.'
                      : `${notebook.length} ${notebook.length === 1 ? 'answer' : 'answers'} kept in this browser.`}
                  </p>

                  {notebook.length === 0 ? (
                    <p className="dash-empty">
                      The notebook is a local file, not an account. It is here until you clear this
                      browser’s storage, and the export is the copy that survives that.
                    </p>
                  ) : (
                    <div className="dash-entries">
                      {notebook.map((entry) => (
                        <article key={entry.date} className="dash-entry">
                          <div className="dash-entry-head">
                            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                            <button
                              type="button"
                              className="dash-entry-remove"
                              onClick={() => handleDelete(entry.date)}
                              aria-label={`Delete the answer for ${formatDate(entry.date)}`}
                            >
                              <X size={15} />
                            </button>
                          </div>
                          <p className="dash-entry-question">{entry.prompt}</p>
                          <p className="dash-entry-answer">{entry.text}</p>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </aside>
            </div>

            {/* ── The atlas ─────────────────────────────────── */}
            <section className="rh-shelf dash-atlas" aria-labelledby="rh-shelf-title">
              <div className="dash-atlas-head">
                <div>
                  <p className="dash-kicker">The atlas · {KNOWLEDGE_STATS.disciplines} disciplines</p>
                  <h2 id="rh-shelf-title">Every field is a way in.</h2>
                  <p>
                    Open a field and its disciplines unfold: modules on the left of the ledger,
                    their topics on the right, and anything written opens on the spot.
                  </p>
                </div>
                <div className="dash-atlas-totals">
                  <span><strong>{KNOWLEDGE_STATS.fields}</strong> fields</span>
                  <span><strong>{KNOWLEDGE_STATS.topics}</strong> topics</span>
                  <span><strong>{totalWritten}</strong> written</span>
                </div>
              </div>

              {searchBox}

              <div className="rh-fields">
                {coverage.map(({ field, written, total }, index) => {
                  const percent = total ? Math.round((written / total) * 100) : 0;
                  return (
                    <button
                      type="button"
                      key={field.id}
                      className="rh-field"
                      aria-label={`${field.label}, ${written} of ${total} topics written`}
                      onClick={() => openField(field)}
                    >
                      <span className="rh-field-top">
                        <span className="rh-field-number">{String(index + 1).padStart(2, '0')}</span>
                        <span className="rh-field-arrow" aria-hidden="true"><ArrowUpRight size={15} /></span>
                      </span>
                      <span className="rh-field-name">{field.label}</span>
                      <span className="rh-field-eyebrow">{field.eyebrow}</span>
                      <span className="rh-field-meter" aria-hidden="true">
                        <span style={{ width: `${percent}%` }} />
                      </span>
                      <span className="rh-field-meta">{written}/{total} written</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rh-pillars" aria-labelledby="rh-pillars-title">
              <div className="rh-shelf-head">
                <p className="dash-kicker">Three ways in</p>
                <h2 id="rh-pillars-title">Go deeper than a topic.</h2>
                <p>
                  A written library of strange results, a laboratory whose numbers come from real
                  equations, and eleven thinkers you can argue with.
                </p>
              </div>
              <div className="rh-pillar-grid">
                <button type="button" className="rh-pillar" onClick={() => setScreen('dossiers')}>
                  <span className="rh-pillar-number">01</span>
                  <strong>Dossiers</strong>
                  <span>
                    Forty essays, from the Unruh effect to the Voynich manuscript. Terms defined, equations
                    unpacked, evidence and disputes labelled.
                  </span>
                  <span className="rh-pillar-open">
                    Enter the library <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </button>
                <button type="button" className="rh-pillar" onClick={() => setScreen('lab')}>
                  <span className="rh-pillar-number">02</span>
                  <strong>The Lab</strong>
                  <span>
                    Tunnelling, the Lorenz attractor, the Oregonator, the logistic map, the Zeno effect and
                    the Drake estimate. Change a parameter and the model is recomputed, with its limits
                    stated.
                  </span>
                  <span className="rh-pillar-open">
                    Run an experiment <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </button>
                <button type="button" className="rh-pillar" onClick={() => setScreen('dialogues')}>
                  <span className="rh-pillar-number">03</span>
                  <strong>Velora Minds</strong>
                  <span>
                    Einstein on time, Nietzsche on morality, Sontag on images. Researched profiles,
                    sourced positions, and debates that are actually disagreements.
                  </span>
                  <span className="rh-pillar-open">
                    Start a conversation <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </section>

            <footer className="rh-footer">
              <span>VELORA</span>
              <p>Learning is exploration, not memorization.</p>
            </footer>
          </main>
        ) : (
          <main className="uh-main shelf-main">
            <button type="button" className="shelf-back" onClick={() => setScreen('universe')} aria-label="Home">
              <ArrowLeft size={16} aria-hidden="true" /> Home
            </button>

            <header className="shelf-hero">
              <div className="shelf-hero-copy">
                <p className="dash-kicker">
                  <Compass size={13} aria-hidden="true" /> The atlas · {activeField.eyebrow}
                </p>
                <h1>{activeField.label}</h1>
                <p className="shelf-description">{activeField.description}</p>
                <p className="shelf-count">
                  <strong>{totals.written}</strong> of {totals.total} topics written
                </p>
              </div>
              <div className="shelf-hero-panel">
                <ProgressRing
                  percent={totals.total ? Math.round((totals.written / totals.total) * 100) : 0}
                  label={`${activeField.label}: ${totals.written} of ${totals.total} topics written`}
                />
                <div className="shelf-hero-panel-copy">
                  <Layers size={16} aria-hidden="true" />
                  <span>{activeField.disciplines.length} disciplines</span>
                  <span className="shelf-hero-panel-note">Written topics open in one click.</span>
                </div>
              </div>
            </header>

            <div className="atlas-field-bar">
              <span className="atlas-field-bar-label">Fields</span>
              <div className="atlas-field-pills" role="tablist" aria-label="Knowledge fields">
                {KNOWLEDGE_FIELDS.map((field, idx) => {
                  const { written, total } = fieldTotals(field);
                  const isCurrent = activeField.id === field.id;
                  return (
                    <button
                      type="button"
                      key={field.id}
                      role="tab"
                      aria-selected={isCurrent}
                      className={`atlas-field-pill ${isCurrent ? 'active' : ''}`}
                      onClick={() => openField(field)}
                    >
                      <span className="atlas-pill-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="atlas-pill-name">{field.label}</span>
                      <span className="atlas-pill-ratio">{written}/{total}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {searchBox}

            <div className="shelf-split atlas-ledger">
              <nav className="shelf-disciplines" aria-label={`Disciplines in ${activeField.label}`}>
                <div className="shelf-disciplines-header">
                  <span>Disciplines</span>
                  <span>Topics</span>
                </div>
                {activeField.disciplines.map((discipline) => {
                  const count = discipline.modules.reduce((sum, item) => sum + item.topics.length, 0);
                  const isActive = discipline.id === activeDiscipline.id;
                  return (
                    <button
                      type="button"
                      key={discipline.id}
                      className="shelf-discipline"
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => setActiveDisciplineId(discipline.id)}
                    >
                      <span>{discipline.name}</span>
                      <span className="shelf-discipline-count">{count}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="shelf-topics">
                <header className="shelf-topics-head">
                  <div className="shelf-topics-tag">DISCIPLINE</div>
                  <h2>{activeDiscipline.name}</h2>
                  <p>{activeDiscipline.description}</p>
                  {domainForDiscipline(activeDiscipline.id) && (
                    <button
                      type="button"
                      className="shelf-open-domain"
                      onClick={() => onOpenDomain?.(domainForDiscipline(activeDiscipline.id).id)}
                    >
                      Open the {activeDiscipline.name} page →
                    </button>
                  )}
                </header>

                {activeDiscipline.modules.map((moduleItem) => (
                  <section key={moduleItem.name} className="shelf-module" aria-labelledby={`mod-${moduleItem.name}`}>
                    <h3 id={`mod-${moduleItem.name}`}>{moduleItem.name}</h3>
                    <ul className="shelf-topic-list">
                      {moduleItem.topics.map((topic) => {
                        const resolution = resolveAtlasTopic({
                          fieldId: activeField.id,
                          disciplineId: activeDiscipline.id,
                          moduleName: moduleItem.name,
                          topic,
                        });
                        const written = resolution.kind === 'lesson' || resolution.kind === 'deep-read';
                        return (
                          <li key={topic}>
                            {written ? (
                              <button
                                type="button"
                                className="shelf-topic is-written"
                                aria-label={`${topic}, open`}
                                onClick={() => openTopic(activeField, activeDiscipline, moduleItem, topic)}
                              >
                                <span className="shelf-topic-bullet" aria-hidden="true">■</span>
                                <span className="shelf-topic-name">{topic}</span>
                                <span className="shelf-leader" aria-hidden="true" />
                                <span className="shelf-topic-status">
                                  {resolution.kind === 'deep-read' ? 'deep read' : 'read'}
                                  <ArrowRight size={14} aria-hidden="true" />
                                </span>
                              </button>
                            ) : (
                              <span className="shelf-topic is-unwritten" aria-label={`${topic}, not written yet`}>
                                <span className="shelf-topic-bullet" aria-hidden="true">□</span>
                                <span className="shelf-topic-name">{topic}</span>
                                <span className="shelf-leader" aria-hidden="true" />
                                <span className="shelf-topic-status">not written yet</span>
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </div>

            <footer className="rh-footer">
              <span>VELORA</span>
              <p>{totals.written} of {totals.total} topics in {activeField.label} have content today.</p>
            </footer>
          </main>
        )}
      </div>
    </div>
  );
}

export default Atlas;
