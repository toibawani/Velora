import React from 'react';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';

const ITEMS = [
  { to: '/me/progress', title: 'Progress', note: 'Time read, topics finished, and the last few sessions' },
  { to: '/me/notes', title: 'Notes and questions', note: 'What you wrote against a topic, and what you asked' },
  { to: '/me/shelf', title: 'Things you can explain', note: 'Lessons you have explained, and ones ready to try again' },
  { to: '/me/next-up', title: 'Next up', note: 'Things you noticed while reading and want to return to' },
  { to: '/me/settings', title: 'Settings', note: 'Theme, reading size, Persian audio and your account' },
  { to: '/me/account', title: 'Account', note: 'Your name, password, and signing out' },
  { to: '/me/about', title: 'About', note: 'Roadmap, privacy and terms' },
];

export default function Me() {
  return (
    <div className="ui-page">
      <PageHeader title="Me" description="Everything that is yours, in one place." />
      <ul className="ui-list">
        {ITEMS.map((item) => (
          <li key={item.to}>
            <ListRow to={item.to} title={item.title} note={item.note} />
          </li>
        ))}
      </ul>
    </div>
  );
}
