import React from 'react';
import ReactDOM from 'react-dom/client';
import { installChunkRecovery } from './utils/chunkRecovery';
import { removeStaleServiceWorkers } from './utils/serviceWorkerCleanup';
// Fonts are self-hosted so the CSP stays on 'self' and the build does not
// fetch from a foundry CDN. Public Sans is the interface face; Newsreader stays
// the heading and reading face.
import '@fontsource-variable/public-sans';
import './index.css';
import './styles/design-tokens.css';
import App from './App';
import './styles/global-compat.css';

// A tab open across a deploy asks for a chunk that no longer exists. This
// repairs it once instead of leaving a blank page.
installChunkRecovery();

// A service worker left over from an older build answers from its own cache,
// which makes the app look stale no matter what the server sends.
removeStaleServiceWorkers();

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, {}));
