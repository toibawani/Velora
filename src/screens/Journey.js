import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Clock, Compass, Layers } from 'lucide-react';
import { getAnalyticsData } from '../utils/analyticsStorage';
import EmptyState from '../components/EmptyState';
import '../styles/Journey.css';

/**
 * Learning Journey
 *
 * The screen used to show five milestones - relativistic spacetime, event
 * horizons, hawking radiation - with mastery scores of 94, 88 and 92 and
 * focus times beside them. Nothing on the device produced any of it. Every
 * learner saw the same five achievements, including the one who arrived a
 * minute ago, so the screen taught people that a progress bar here describes
 * a character rather than them.
 *
 * What is real: LessonReader records a study session when a lesson closes,
 * so the path below is made of minutes actually spent. An empty path is the
 * honest state for someone who has not read anything yet, and it says so
 * rather than filling itself in.
 *
 * What is deliberately absent: mastery scores, and locked units with a
 * prerequisite rule behind them. Neither is recorded anywhere, and a lock
 * that no curriculum has decided to place is not a constraint, it is a
 * decoration shaped like one.
 */

// Ordered by where the time went, not as a ranking. The largest session is at
// the top because that is the question someone asks this screen: what have I
// actually spent time on.
const journeyEntries = (analytics) =>
  [...analytics.topicTimeDistribution].sort((a, b) => b.hours - a.hours);

const pluralise = (count, singular, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`;

// The distribution accumulates hours per topic rather than counting sessions,
// but each session was also tallied by day. Both are stored, so the total is a
// sum rather than a guess.
const sessionsRecorded = (analytics) =>
  analytics.weeklyActivity.reduce((total, day) => total + (day.sessions || 0), 0);

LearningJourney.propTypes = { setScreen: PropTypes.shape({ setScreen: PropTypes.func }) };

function LearningJourney({ setScreen }) {
  const [analytics] = useState(() => getAnalyticsData());
  const entries = journeyEntries(analytics);
  const longest = entries.length ? entries[0].hours : 0;

  return (
    <div className="journey-console">
      <header className="journey-masthead">
        <button className="journey-back-btn" onClick={() => setScreen('universe')}>
          <ArrowLeft size={15} aria-hidden="true" /> Return to the workspace
        </button>
        <div className="journey-masthead-copy">
          <p className="journey-kicker">Recorded, not claimed</p>
          <h1 className="journey-title">Learning journey</h1>
          <p className="journey-lede">
            Every step here is a lesson you closed, in the order of how much of your time it took.
          </p>
        </div>
      </header>

      <main className="journey-main-layout">
        {entries.length === 0 ? (
          <EmptyState
            icon={<Compass size={28} />}
            title="Nothing recorded yet"
            description="An entry is written here when you close a lesson. Read something and the first one appears - time spent, not time claimed."
            actionText="Go to Learn"
            onAction={() => setScreen('learn')}
          />
        ) : (
          <>
            <section className="journey-summary" aria-label="Recorded totals">
              <div className="journey-summary-item">
                <span className="journey-summary-value">{pluralise(analytics.totalHoursStudied, 'hour')} recorded</span>
                <span className="journey-summary-label"><Clock size={12} aria-hidden="true" /> Time on this device</span>
              </div>
              <div className="journey-summary-item">
                <span className="journey-summary-value">{pluralise(entries.length, 'topic')} touched</span>
                <span className="journey-summary-label"><BookOpen size={12} aria-hidden="true" /> Subjects opened</span>
              </div>
              <div className="journey-summary-item">
                <span className="journey-summary-value">{pluralise(sessionsRecorded(analytics), 'session')} logged</span>
                <span className="journey-summary-label"><Layers size={12} aria-hidden="true" /> Lessons closed</span>
              </div>
            </section>

            <section className="journey-path" aria-label="Your learning path">
              <header className="journey-path-head">
                <p className="journey-kicker">The path so far</p>
                <p className="journey-path-note">Ordered by time invested. The bar compares each topic to your longest sitting.</p>
              </header>

              <div className="journey-timeline-feed">
                {entries.map((item, index) => (
                  <div key={item.topic} className="journey-feed-item">
                    <div className="journey-step" aria-hidden="true">
                      <span className="journey-node-marker">{String(index + 1).padStart(2, '0')}</span>
                    </div>

                    <div className="journey-entry-card">
                      {item.subject ? (
                        <div className="entry-head">
                          <span className="milestone-day-tag">{item.subject}</span>
                        </div>
                      ) : null}

                      <h3 className="milestone-topic-title" data-testid="milestone-topic-title">{item.topic}</h3>

                      <div className="journey-entry-bar">
                        <span
                          style={{
                            width: `${longest ? Math.max(6, Math.round((item.hours / longest) * 100)) : 0}%`,
                          }}
                        />
                      </div>

                      <div className="milestone-stats-row">
                        <span className="time-stat">
                          {pluralise(item.hours, 'hour')} recorded
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default LearningJourney;
