import React from 'react';
import { useNavigate } from 'react-router-dom';
import TermsScreen from '../screens/Terms';
import PrivacyScreen from '../screens/Privacy';
// Roadmap pulls the curriculum counts; load it only when the roadmap is opened.
const RoadmapScreen = React.lazy(() => import('../screens/Roadmap'));

/**
 * The three documents, reused rather than rewritten.
 *
 * They take the old `setScreen` callback for their back control. Here that
 * callback is a route change, so the Back button and the app's own Back button
 * agree.
 */
function withBack(Component) {
  function Document() {
    const navigate = useNavigate();
    return <Component setScreen={() => navigate('/me/about')} />;
  }
  return Document;
}

export const TermsPage = withBack(TermsScreen);
export const PrivacyPage = withBack(PrivacyScreen);
export const RoadmapPage = withBack(RoadmapScreen);

// App.js loads this page with React.lazy, which needs a default export.
const legalPages = { TermsPage, PrivacyPage, RoadmapPage };
export default legalPages;
