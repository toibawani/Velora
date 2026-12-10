import React from 'react';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';

const ITEMS = [
  { to: '/me/about/roadmap', title: 'Roadmap', note: 'What is built, what is half-built, what has not started' },
  { to: '/privacy', title: 'Privacy', note: 'What leaves this browser, and what never does' },
  { to: '/terms', title: 'Terms', note: 'The short terms that match what the app actually does' },
];

export default function About() {
  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'About' }]}
        title="About"
        description="Velora is a reference book for curious people."
      />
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
