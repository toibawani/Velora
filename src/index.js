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
// Global app-shell styles include shared .ui-btn and page layout classes used by
// public pages too; keep them in the main stylesheet so lazy-loading AppShell
// does not strip button sizing from landing or auth screens.
import './styles/app-shell.css';
import { applyTextSize, getTextSize } from './utils/textSize';
import './styles/global-compat.css';

// A tab open across a deploy asks for a chunk that no longer exists. This
// repairs it once instead of leaving a blank page.
installChunkRecovery();

// Reading size is applied before the first paint, so a reload at "Largest" does
// not flash at "Default" and then resize the page under the reader.
applyTextSize(getTextSize());

// A service worker left over from an older build answers from its own cache,
// which makes the app look stale no matter what the server sends.
removeStaleServiceWorkers();

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, {}));
