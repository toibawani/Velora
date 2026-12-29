import PropTypes from 'prop-types';
import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { Atom } from '@phosphor-icons/react/dist/csr/Atom';
import { Bank as Landmark } from '@phosphor-icons/react/dist/csr/Bank';
import { BookOpen } from '@phosphor-icons/react/dist/csr/BookOpen';
import { Brain } from '@phosphor-icons/react/dist/csr/Brain';
import { Circle } from '@phosphor-icons/react/dist/csr/Circle';
import { Compass } from '@phosphor-icons/react/dist/csr/Compass';
import { Disc } from '@phosphor-icons/react/dist/csr/Disc';
import { Dna } from '@phosphor-icons/react/dist/csr/Dna';
import { FileText } from '@phosphor-icons/react/dist/csr/FileText';
import { GlobeHemisphereWest } from '@phosphor-icons/react/dist/csr/GlobeHemisphereWest';
import { MathOperations } from '@phosphor-icons/react/dist/csr/MathOperations';
import { TrendUp } from '@phosphor-icons/react/dist/csr/TrendUp';
import { FirstAid } from '@phosphor-icons/react/dist/csr/FirstAid';
import { Scales } from '@phosphor-icons/react/dist/csr/Scales';
import { Church } from '@phosphor-icons/react/dist/csr/Church';
import { UsersThree } from '@phosphor-icons/react/dist/csr/UsersThree';
import { Flask as FlaskConical } from '@phosphor-icons/react/dist/csr/Flask';
import { Headphones } from '@phosphor-icons/react/dist/csr/Headphones';
import { Hourglass } from '@phosphor-icons/react/dist/csr/Hourglass';
import { Link as Link2 } from '@phosphor-icons/react/dist/csr/Link';
import { Notebook as NotebookPen } from '@phosphor-icons/react/dist/csr/Notebook';
import { Palette } from '@phosphor-icons/react/dist/csr/Palette';
import { PencilSimpleLine as Edit3 } from '@phosphor-icons/react/dist/csr/PencilSimpleLine';
import { Planet as Orbit } from '@phosphor-icons/react/dist/csr/Planet';
import { Sparkle as Sparkles } from '@phosphor-icons/react/dist/csr/Sparkle';
import { Target } from '@phosphor-icons/react/dist/csr/Target';
import { TextT as Type } from '@phosphor-icons/react/dist/csr/TextT';
import MasteryPath from '../components/MasteryPath';
import BlackHolesElite from '../components/BlackHolesElite';
import BlackHoleMastery from '../components/BlackHoleMastery';
import PhilosophyDeepRead from '../components/PhilosophyDeepRead';
import HistoryDeepRead from '../components/HistoryDeepRead';
import ComputerScienceDeepRead from '../components/ComputerScienceDeepRead';
import RelativityLab from '../components/RelativityLab';
import PhysicsSimulations from '../components/PhysicsSimulations';
import { isFeatureEnabled } from '../config/features';
import AIWhiteboard from '../components/AIWhiteboard';
import CreatorStudio from '../components/CreatorStudio';
import SensoryRooms from '../components/SensoryRooms';
import WhatIfSimulator from '../components/WhatIfSimulator';
import UniverseBuilder from '../components/UniverseBuilder';
import ShadowLearning from '../components/ShadowLearning';
import SketchbookCard from '../components/SketchbookCard';
import ExpertMode from '../components/ExpertMode';
import LearningStories from '../components/LearningStories';
import '../styles/Learn.css';
import LearningAnalytics from '../components/LearningAnalytics';
import SelfReportedStyle from '../components/SelfReportedStyle';

import EmptyState from '../components/EmptyState';
import { trackEvent } from '../utils/analytics';
import { measurePerformance } from '../utils/performance';
import LessonReader from '../components/LessonReader';
import { CURRICULUM, getTopic } from '../data/curriculum';
import { getAnalyticsData } from '../utils/analyticsStorage';

const FlowStateGame = isFeatureEnabled('flowStateGame')
  ? lazy(() => import('../components/FlowStateGame'))
  : null;
const SmartRevision = isFeatureEnabled('smartRevision')
  ? lazy(() => import('../components/SmartRevision'))
  : null;

/**
 * Learn - subject overview, topic list, and deep-read reader. Handles
 * navigation, progress, and opens LessonReader for individual lessons.
 */
Learn.propTypes = {
  setScreen: PropTypes.func,
  selectedSubject: PropTypes.string,
  setSelectedSubject: PropTypes.func,
  initialView: PropTypes.string,
  setInitialView: PropTypes.func,
  deepReadLevel: PropTypes.string,
  pendingTopic: PropTypes.object,
  onLessonOpened: PropTypes.func,
  showToast: PropTypes.func,
  onOpenDialogue: PropTypes.func,
};

function Learn({ setScreen, selectedSubject, setSelectedSubject, initialView = 'overview', setInitialView, deepReadLevel, pendingTopic, onLessonOpened, showToast, onOpenDialogue }) {
  const [currentView, setCurrentView] = useState(initialView || 'overview');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [activeGame, setActiveGame] = useState({
    name: 'Quantum Concepts Quiz',
    type: 'quiz',
    difficulty: 'Intermediate',
    duration: 10
  });
  // Re-read whenever the view changes: a lesson writes its time when the reader
  // unmounts, and Learn stays mounted the whole time the reader is open.
  const [learningAnalytics, setLearningAnalytics] = useState(() => getAnalyticsData());

  useEffect(() => {
    setLearningAnalytics(getAnalyticsData());
  }, [currentView]);

  useEffect(() => {
    trackEvent('learning_started', { subject: selectedSubject, view: currentView });
  }, [selectedSubject, currentView]);

  // Another screen asked for one specific lesson. Resolve it against the real
  // curriculum and open it; if the id does not exist in the curriculum there is
  // nothing honest to open, so the request is dropped rather than opening a
  // plausible-looking substitute.
  useEffect(() => {
    if (!pendingTopic) return;
    const subject = pendingTopic.subject || 'physics';
    const topic = getTopic(subject, pendingTopic.topicId);
    if (topic) {
      setSelectedTopic(topic);
      setCurrentView('lesson');
      trackEvent('lesson_opened', { subject, topic: topic.id, source: 'external' });
    }
    onLessonOpened?.();
  }, [pendingTopic, onLessonOpened]);

  const subjectId = selectedSubject || 'physics';
  const subjectRecord = measurePerformance('resolve_subject_data', () => CURRICULUM[subjectId]);
  // Every subject in CURRICULUM needs an icon here. The overview renders
  // <SubjectIconHeader /> from this map, so a missing entry is not a blank
  // space: an undefined component throws and the whole subject page is gone.
  // Literature, Political Science and Geography were added to the curriculum
  // and two of the three had no icon, which is the kind of crash a data test
  // cannot see.
  const subjectIcons = {
    physics: Atom,
    philosophy: Brain,
    history: Landmark,
    chemistry: FlaskConical,
    biology: Dna,
    literature: BookOpen,
    'political-science': Scales,
    geography: GlobeHemisphereWest,
    mathematics: MathOperations,
    psychology: Brain,
    economics: TrendUp,
    medicine: FirstAid,
    law: Scales,
    religion: Church,
    sociology: UsersThree,
    'deep-dives': Compass,
  };
  // Topic titles the learner has spent real time on in this subject.
  //
  // The match is on the title string, so a topic renamed in the curriculum would
  // orphan the minutes already logged against its old title. Nothing in the app
  // can rename a topic - the titles are static data and the reader only records
  // the title it was handed - so the break is not reachable today. If a rename
  // path is ever added, this is the line that needs a stable topic id instead.
  const loggedTopicKeys = useMemo(() => new Set(
    (learningAnalytics.topicTimeDistribution || [])
      .filter((entry) => (entry.subject || 'physics') === subjectId && (entry.hours || 0) > 0)
      .map((entry) => String(entry.topic || '').trim().toLowerCase())
  ), [learningAnalytics, subjectId]);
  const subject = subjectRecord && {
    ...subjectRecord,
    icon: subjectIcons[subjectId],
    modules: subjectRecord.modules.map((module) => {
      // A module can list a topic before anyone has written it. Those stubs
      // have no sections array at all, and reading .length on it crashed the
      // whole biology overview - including the Cell Structure lesson, which
      // only rendered after this line had already run for every module. Zero
      // is the honest count: there are no parts to read yet.
      const topics = module.topics.map((topic) => ({ ...topic, name: topic.title, lessons: topic.sections?.length ?? 0 }));
      const loggedTopics = topics.filter((topic) => loggedTopicKeys.has(String(topic.title || '').trim().toLowerCase())).length;
      // A planned topic cannot be read, so it cannot be part of the progress a
      // reader can make. Counting stubs in the denominator capped a module with
      // one written lesson and five stubs at 16%, no matter how much was read.
      const readableTopics = topics.filter((topic) => topic.lessons > 0).length;
      return {
        ...module,
        name: module.title,
        loggedTopics,
        readableTopics,
        // Started means the learner has time on one of its topics. This used to
        // be "index === 0", so every subject greeted everyone with the same
        // module marked in-progress and a progress bar fixed at zero.
        status: loggedTopics > 0 ? 'in-progress' : 'not-started',
        progress: readableTopics ? Math.round((loggedTopics / readableTopics) * 100) : 0,
        topics,
      };
    }),
  };
  // No early return here, even though `subject` can be undefined: a deep read
  // can select a subject the curriculum does not have (computer science has six
  // levels of deep-read material and zero lessons), and every view below the
  // overview renders without the course record. Returning null before them made
  // the whole screen blank when a reader tapped "Quantum Computing" in the
  // Atlas, which is what the atlas-topic audit caught.
  const handleBack = () => {
    if (selectedTopic) {
      setSelectedTopic(null);
    } else if (currentView !== 'overview') {
      // Back normally returns to the course overview. But a deep read can
      // select a subject the curriculum does not have (computer science has six
      // levels of deep-read material and zero lessons), and there is no
      // overview to show for it. The Atlas is where the reader tapped, so that
      // is where Back goes, and the subject is cleared so the next visit to
      // Learn starts on the default course instead of an empty one.
      if (subject) {
        setCurrentView('overview');
        if (setInitialView) setInitialView('overview');
      } else {
        if (setInitialView) setInitialView('overview');
        setSelectedSubject(null);
        setScreen('universe');
      }
    } else {
      if (setInitialView) setInitialView('overview');
      setScreen('universe');
    }
  };

  const startFlowGame = (gameConfig) => {
    setActiveGame(gameConfig);
    setCurrentView('playing-game');
  };

  // Two states are reachable now: a module either has recorded time on one of
  // its topics or it does not. The completed and locked branches stayed here for
  // statuses no data ever produced.
  const getStatusIcon = (status) => (
    status === 'in-progress'
      ? <Hourglass size={13} aria-hidden="true" />
      : <Circle size={13} aria-hidden="true" />
  );

  const getStatusColor = (status) => (status === 'in-progress' ? 'var(--color-warning)' : 'var(--text-tertiary)');

  // View: Full curriculum lesson
  if (currentView === 'lesson' && selectedTopic) {
    return <LessonReader topic={selectedTopic} subject={selectedSubject || 'physics'} setScreen={setScreen} onBack={handleBack} showToast={showToast} onOpenDialogue={onOpenDialogue} />;
  }

  // View: Flow State Game
  if (currentView === 'playing-game' && isFeatureEnabled('flowStateGame') && FlowStateGame) {
    return (
      <Suspense fallback={null}>
        <FlowStateGame
          gameName={activeGame.name}
          gameType={activeGame.type}
          difficulty={activeGame.difficulty}
          duration={activeGame.duration}
          onBack={handleBack}
        />
      </Suspense>
    );
  }

  // View: Whiteboard
  if (currentView === 'whiteboard') {
    return (
      <AIWhiteboard
        topic={selectedTopic}
        onBack={handleBack}
      />
    );
  }

  // View: Creator Studio
  if (currentView === 'creator') {
    return (
      <CreatorStudio
        topic={selectedTopic}
        onBack={handleBack}
      />
    );
  }

  // View: Sensory Rooms
  if (currentView === 'sensory-rooms') {
    return (
      <SensoryRooms
        topic={selectedTopic}
        onBack={handleBack}
      />
    );
  }

  // View: What-If Simulator
  if (currentView === 'what-if') {
    return (
      <WhatIfSimulator
        topic={selectedTopic}
        onBack={handleBack}
      />
    );
  }

  // View: Universe Builder
  if (currentView === 'universe') {
    return (
      <UniverseBuilder
        topic={selectedTopic}
        onBack={handleBack}
      />
    );
  }

  // View: Shadow Learning
  if (currentView === 'shadow-learning') {
    return (
      <ShadowLearning
        topic={selectedTopic}
        onBack={handleBack}
        onNotify={showToast}
      />
    );
  }

  // View: Sketchbook
  if (currentView === 'sketchbook') {
    return (
      <div className="learn-container">
        <header className="learn-header">
          <button className="learn-back-btn" onClick={handleBack}>
            ← Back
          </button>
          <h1>Scientific Dictionary</h1>
          <div style={{ width: '60px' }}></div>
        </header>
        <SketchbookCard term="capillary-action" />
      </div>
    );
  }

  // View: Black Hole Masterclass
  if (currentView === 'black-hole-mastery') {
    return (
      <BlackHoleMastery
        onBack={handleBack}
        onOpenLab={() => setCurrentView('relativity-lab')}
        onOpenDialogue={onOpenDialogue}
      />
    );
  }

  // View: the philosophy deep read. Same reader, different data - the only thing
  // that differs is the level it opens on, which the Atlas supplies when a tapped
  // topic names one.
  if (currentView === 'philosophy-core') {
    return (
      <PhilosophyDeepRead
        onBack={handleBack}
        initialLevelId={deepReadLevel}
        onOpenDialogue={onOpenDialogue}
      />
    );
  }

  // View: the history deep read. Identical wiring, different data and different
  // status vocabulary - which is the point, because the mechanic generalising to
  // a third subject is the claim the earlier two could only make twice.
  // The level id comes through the same channel as every other deep read. A
  // stale value cannot strand this screen: DeepRead falls back to its first
  // level when the id names nothing it renders.
  if (currentView === 'history-core') {
    return (
      <HistoryDeepRead
        onBack={handleBack}
        initialLevelId={deepReadLevel}
        onOpenDialogue={onOpenDialogue}
      />
    );
  }

  // View: the computer science deep read. The fourth subject through the same
  // reader, and the first that needed a status vocabulary of five rather than
  // three - which is the evidence that the vocabulary was per-subject by
  // necessity rather than by decoration.
  if (currentView === 'cs-core') {
    return (
      <ComputerScienceDeepRead
        onBack={handleBack}
        initialLevelId={deepReadLevel}
        onOpenDialogue={onOpenDialogue}
      />
    );
  }

  // View: Relativity Lab
  if (currentView === 'relativity-lab') {
    return (
      <RelativityLab
        onBack={handleBack}
      />
    );
  }

  // View: Interactive Physics Simulations Laboratory
  if (currentView === 'physics-sims') {
    return (
      <div className="learn-container">
        <header className="learn-header">
          <button className="learn-back-btn" onClick={handleBack}>
            ← Back to Curriculum
          </button>
          <h1 className="learn-title">Interactive Physics Laboratory</h1>
          <div style={{ width: '60px' }}></div>
        </header>
        <PhysicsSimulations onBack={handleBack} />
      </div>
    );
  }

  // Last resort before the overview renders: the course record is what the
  // overview is made of. handleBack never leaves a reader here (it returns to
  // the Atlas when there is no overview to show), so this guard exists only to
  // fail closed rather than throw on subject.icon below.
  if (!subject) return null;

  const SubjectIconHeader = subject.icon;

  // Main Overview
  return (
    <div className="learn-container">
      {/* Header */}
      <header className="learn-header">
        <button className="learn-back-btn" onClick={() => setScreen('universe')}>
          ← Return to Universe
        </button>
        <h1 className="learn-title" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <SubjectIconHeader size={20} color="var(--color-accent)" />
          <span>{subject.name}</span>
        </h1>
        <div style={{ width: '60px' }}></div>
      </header>

      <main className="learn-main">
        {/* Mastery Path */}
        <MasteryPath subject={subject} selectedSubject={selectedSubject || 'physics'} />

            {/* Interactive Physics Simulations (for Physics) */}
            {(selectedSubject === 'physics' || !selectedSubject) && (
              <section className="learn-section">
                <div
                  className="card p-6 border border-border rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm mb-6"
                  style={{ background: 'var(--bg-primary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)' }}
                >
                  <div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Interactive Laboratory
                    </span>
                    <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.35rem', margin: '0 0 6px', color: 'var(--text-primary)', }}>
                      Physics in Motion: 5 Hands-On Simulations
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: '640px' }}>
                      Test Newton's second law on a live track, angle ballistic projectiles, drop objects in a vacuum chamber, watch ripple waves interfere, and fire thruster burns in Keplerian orbit.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentView('physics-sims')}
                    style={{ whiteSpace: 'nowrap', backgroundColor: 'var(--text-secondary)', color: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', minHeight: '44px', padding: '10px 20px', fontWeight: 600, border: 'none', cursor: 'pointer' }}
                  >
                    Open Physics Lab →
                  </button>
                </div>
              </section>
            )}

            {/* Black Holes Special (for Physics) */}
            {(selectedSubject === 'physics' || !selectedSubject) && (
              <section className="learn-section">
                <h2 className="section-title">Featured: Black Holes & Spacetime</h2>
                <BlackHolesElite
                  onExploreMasterclass={() => setCurrentView('black-hole-mastery')}
                  onOpenLab={() => setCurrentView('relativity-lab')}
                />
              </section>
            )}

            {/* Narrative Learning Stories */}
            <section className="learn-section">
              <LearningStories />
            </section>

            {/* Structured Modules */}
            <section className="learn-section">
              <h2 className="section-title">Curated Modules</h2>
              {(!subject.modules || subject.modules.length === 0) ? (
                <EmptyState
                  icon={<BookOpen size={22} aria-hidden="true" />}
                  title="No modules for this subject"
                  description="Modules are written per subject, not unlocked by progress. Switch subject to see the ones that exist."
                  actionText="Switch Subject"
                  action={() => setSelectedSubject('physics')}
                />
              ) : (
                <div className="modules-list">
                  {subject.modules.map((module) => (
                    <div
                      key={module.id}
                      className={`module-card ${module.status}`}
                    >
                      <div className="module-header">
                        <div className="module-info">
                          <h3 className="module-name">{module.name}</h3>
                          <span
                            className="module-status"
                            style={{ color: getStatusColor(module.status) }}
                          >
                            {getStatusIcon(module.status)} {module.loggedTopics > 0 ? `${module.loggedTopics} of ${module.readableTopics} topics logged` : 'Not started'}
                          </span>
                        </div>
                        <div className="module-progress">
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${module.progress}%` }}
                            ></div>
                          </div>
                          <span className="progress-text">{module.progress}%</span>
                        </div>
                      </div>

                      <div className="module-topics">
                        {module.topics.map((topic) => (
                          <button
                            key={topic.id}
                            className="topic-btn"
                            onClick={() => {
                              const curriculumTopic = getTopic(selectedSubject || 'physics', topic.id);
                              setSelectedTopic(curriculumTopic || topic);
                              trackEvent('lesson_opened', { subject: selectedSubject, topic: topic.id });
                              setCurrentView('lesson');
                            }}
                      >
                        <span className="topic-name">{topic.name}</span>
                        <span className="topic-lessons">
                          {topic.lessons} interactive parts
                        </span>
                      </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Flow-State Interactive Learning Experiences */}
          <section className="learn-section">
            <h2 className="section-title">Flow-State Learning Experiences</h2>
            <div className="games-grid">
              <div
                className="game-card"
                onClick={() => startFlowGame({
                  name: 'Quantum Concepts Quiz',
                  type: 'quiz',
                  difficulty: 'Intermediate',
                  duration: 10
                })}
              >
                <span className="game-icon" style={{ display: 'flex', alignItems: 'center' }}>
                  <Target size={22} color="var(--color-accent)" />
                </span>
                <h4 className="game-title">Quantum Quiz</h4>
                <p className="game-desc">Focus deeply on foundational principles</p>
                <span className="game-time">10 min</span>
              </div>

            <div
              className="game-card"
              onClick={() => startFlowGame({
                name: 'Singularity Concept Scrabble',
                type: 'scrabble',
                difficulty: 'Easy',
                duration: 8
              })}
            >
              <span className="game-icon" style={{ display: 'flex', alignItems: 'center' }}>
                <Type size={22} color="var(--color-accent)" />
              </span>
              <h4 className="game-title">Concept Scrabble</h4>
              <p className="game-desc">Construct core terminology</p>
              <span className="game-time">8 min</span>
            </div>

            <div
              className="game-card"
              onClick={() => startFlowGame({
                name: 'Cosmic Collapse Chain',
                type: 'chain',
                difficulty: 'Advanced',
                duration: 12
              })}
            >
              <span className="game-icon" style={{ display: 'flex', alignItems: 'center' }}>
                <Link2 size={22} color="var(--color-accent)" />
              </span>
              <h4 className="game-title">Knowledge Chain</h4>
              <p className="game-desc">Sequence causal phenomena</p>
              <span className="game-time">12 min</span>
            </div>

            <div
              className="game-card"
              onClick={() => startFlowGame({
                name: 'Definition Duel',
                type: 'duel',
                difficulty: 'Medium',
                duration: 8
              })}
            >
              <span className="game-icon" style={{ display: 'flex', alignItems: 'center' }}>
                <FileText size={22} color="var(--color-accent)" />
              </span>
              <h4 className="game-title">Definition Duel</h4>
              <p className="game-desc">Match nuances with precision</p>
              <span className="game-time">8 min</span>
            </div>
          </div>
        </section>

        {/* Learning Tools */}
        <section className="learn-section">
          <h2 className="section-title">Deep Exploration Tools</h2>
          <div className="tools-grid">
            <div
              className="tool-card"
              onClick={() => setCurrentView('relativity-lab')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Orbit size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Relativity Lab</h4>
              <p className="tool-desc">Simulate spacetime curvature</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('black-hole-mastery')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Disc size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Black Holes Masterclass</h4>
              <p className="tool-desc">8 deep visual chapters</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('whiteboard')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Edit3 size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Whiteboard</h4>
              <p className="tool-desc">Draw a concept by hand</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('creator')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Palette size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Creator Studio</h4>
              <p className="tool-desc">Make notes & flashcards</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('sensory-rooms')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Headphones size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Sensory Rooms</h4>
              <p className="tool-desc">Multi-sensory learning</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('what-if')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">What-If Simulator</h4>
              <p className="tool-desc">Explore scenarios</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('universe')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Compass size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Universe Builder</h4>
              <p className="tool-desc">Map your knowledge</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('shadow-learning')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <NotebookPen size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Explain It Back</h4>
              <p className="tool-desc">Write it in your own words</p>
            </div>

            <div
              className="tool-card"
              onClick={() => setCurrentView('sketchbook')}
            >
              <span className="tool-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={24} color="var(--color-accent)" />
              </span>
              <h4 className="tool-title">Dictionary</h4>
              <p className="tool-desc">Sketchbook cards</p>
            </div>
          </div>
        </section>

        {/* Academic Deep Dive & Expert Mode */}
        <section className="learn-section">
          <ExpertMode
            domain={selectedSubject || 'physics'}
            onOpenDiscussion={() => setCurrentView('shadow-learning')}
          />
        </section>

        {/* What the learner told us at setup. Its own card, labelled as a
            preference, kept apart from the measured snapshot below it. */}
        <SelfReportedStyle />

        {/* Analytics & Smart Revision */}
        <section className="learn-section">
          <LearningAnalytics selectedSubject={selectedSubject} />
        </section>

        {isFeatureEnabled('smartRevision') && SmartRevision && (
          <section className="learn-section">
            <Suspense fallback={null}>
              <SmartRevision selectedSubject={selectedSubject} />
            </Suspense>
          </section>
        )}

      </main>
    </div>
  );
}

export default Learn;