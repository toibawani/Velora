import React from 'react';
import { Warning as AlertTriangle } from '@phosphor-icons/react/dist/csr/Warning';
import './ErrorBoundary.css';
import { KEYS, writeValue } from '../utils/storage';
import { isChunkError, recoverFromChunkError } from '../utils/chunkRecovery';

/**
 * ErrorBoundary - catches render errors, logs them to on-device storage,
 * and shows a recovery screen instead of a blank page.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null, remountKey: 0 };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // A lazy route whose file was replaced by a deploy is not a broken page:
    // reload once to pick up the new build, and fall through to the recovery
    // screen only if that reload already happened a moment ago.
    if (isChunkError(error && error.message) && recoverFromChunkError() === 'reloaded') return;
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    try {
      writeValue(KEYS.LAST_ERROR, JSON.stringify({ message: error.message, timestamp: new Date().toISOString() }));
    } catch {
      // Storage may be unavailable in private browsing; the fallback still works.
    }
    this.setState({ errorInfo });
  }

  handleReset = () => {
    window.location.reload();
  };

  /** Clear the error and remount the children, without reloading the page. */
  handleRetry = () => {
    this.setState((current) => ({
      hasError: false,
      error: null,
      errorInfo: null,
      remountKey: current.remountKey + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <div className="error-boundary-content">
            <div className="error-icon"><AlertTriangle size={44} aria-hidden="true" /></div>
            <h1 className="error-title">Something went wrong</h1>
            <p className="error-message">
              VELORA encountered an unexpected error. This might be a temporary issue.
            </p>

            {/* Error details stay in the console and on-device storage. The
                screen never shows a stack trace or a raw provider message. */}
            <div className="error-actions">
              <button
                onClick={this.handleRetry}
                className="error-button primary"
              >
                Try again
              </button>
              <button
                onClick={this.handleReset}
                className="error-button secondary"
              >
                Refresh without clearing data
              </button>
              <button
                onClick={() => window.location.reload()}
                className="error-button secondary"
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return <React.Fragment key={this.state.remountKey}>{this.props.children}</React.Fragment>;
  }
}

export default ErrorBoundary;
