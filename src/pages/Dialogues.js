import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import ConversationBots from '../screens/ConversationBots';
import { BOT_LIST } from '../data/conversationBots';

/**
 * Dialogues live under Learn, not Practice.
 *
 * They are scripted conversations with six historical figures, written from
 * their surviving work: a reading experience about ideas, with nothing to win
 * and no score. Practice is games and simulations, so this belongs here.
 */
export default function Dialogues() {
  const { figureId } = useParams();
  const navigate = useNavigate();

  if (figureId) {
    return (
      <div className="ui-page ui-full">
        <ConversationBots
          setScreen={() => navigate('/learn/dialogues')}
          initialFigureId={figureId}
          showToast={() => {}}
        />
      </div>
    );
  }

  return (
    <div className="ui-page">
      <PageHeader
        trail={[{ label: 'Learn', to: '/learn' }, { label: 'Dialogues' }]}
        title="Dialogues"
        description="Six historical figures, in their own words where the record allows it."
      />
      <ul className="ui-list">
        {BOT_LIST.map((figure) => (
          <li key={figure.id}>
            <ListRow
              to={`/learn/dialogues/${figure.id}`}
              title={figure.name}
              note={figure.title}
              meta={figure.dates}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
