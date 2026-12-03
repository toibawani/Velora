import React from 'react';
import PageHeader from '../components/PageHeader';
import { getAnalyticsData } from '../utils/analyticsStorage';
import { KEYS, readValue } from '../utils/storage';

const readTopics = () => {
  const events = readValue(KEYS.PROGRESS_EVENTS, []);
  return new Set(
    (Array.isArray(events) ? events : [])
      .filter((event) => event && event.kind === 'lesson_read')
      .map((event) => event.topic_id)
  );
};

export default function Progress() {
  const data = getAnalyticsData();
  const topics = readTopics();
  const hours = Math.round((data.totalMinutes / 60) * 10) / 10;

  return (
    <div className="ui-page">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Progress' }]}
        title="Progress"
        description="Measured on this device. Nothing here is a score."
      />

      <dl className="ui-stats">
        <div>
          <dt>Time reading</dt>
          <dd>{hours === 1 ? '1 hour' : `${hours} hours`}</dd>
        </div>
        <div>
          <dt>Topics finished</dt>
          <dd>{topics.size}</dd>
        </div>
        <div>
          <dt>Day streak</dt>
          <dd>{data.currentStreak || 0}</dd>
        </div>
      </dl>

      <section className="ui-section">
        <h2 className="ui-section-title">This week</h2>
        {data.weeklyActivity.length === 0 ? (
          <p className="ui-empty-note">No reading recorded yet this week.</p>
        ) : (
          <ul className="ui-list">
            {data.weeklyActivity.map((day) => (
              <li key={day.day} className="ui-row is-static">
                <span className="ui-row-text">
                  <span className="ui-row-title">{day.day}</span>
                </span>
                <span className="ui-row-meta">{day.minutes} min</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="ui-section">
        <h2 className="ui-section-title">Where the time went</h2>
        {data.topicTimeDistribution.length === 0 ? (
          <p className="ui-empty-note">Nothing recorded yet.</p>
        ) : (
          <ul className="ui-list">
            {[...data.topicTimeDistribution]
              .sort((a, b) => b.minutes - a.minutes)
              .slice(0, 10)
              .map((topic) => (
                <li key={topic.topic} className="ui-row is-static">
                  <span className="ui-row-text">
                    <span className="ui-row-title">{topic.topic}</span>
                  </span>
                  <span className="ui-row-meta">{topic.minutes} min</span>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}
