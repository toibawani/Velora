import React, { lazy, Suspense } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Skeleton from '../components/Skeleton';
import { MINDS } from '../minds/roster';

const MindsBrowse = lazy(() => import('../screens/MindsBrowse'));
const MindChat = lazy(() => import('../screens/MindChat'));

/**
 * Velora Minds — /minds browses, /minds/:slug opens one Mind's chat.
 * Routing lives in react-router now; the screens only need callbacks.
 */
export default function MindsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const mind = slug ? MINDS.find((m) => m.slug === slug) : null;

  return (
    <Suspense fallback={<div className="ui-page"><Skeleton lines={4} label="Loading minds" /></div>}>
      {slug && (!mind || mind.verified === false) ? (
        <Navigate to="/minds" replace />
      ) : mind ? (
        <MindChat key={mind.slug} mind={mind} onBack={() => navigate('/minds')} />
      ) : (
        <MindsBrowse onOpen={(next) => navigate(`/minds/${next}`)} onExit={() => navigate('/home')} />
      )}
    </Suspense>
  );
}
