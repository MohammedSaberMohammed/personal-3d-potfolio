'use client';

/**
 * CanvasErrorBoundary — catches errors thrown by the R3F Canvas / Three.js scene.
 * Renders a user-friendly error state with a retry button and 2D fallback option.
 * Per Opus review — spec requires "user-friendly error state with a retry option".
 *
 * Must be a class component because React requires class-based error boundaries.
 */

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Callback to switch to 2D fallback mode */
  onFallback?: () => void;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class CanvasErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message ?? 'Unknown error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log to console in development; replace with your error tracking service if needed
    if (process.env.NODE_ENV === 'development') {
      console.error('[CanvasErrorBoundary] 3D scene error:', error, info);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#080c14',
            color: '#e2e8f0',
            fontFamily: 'monospace',
            padding: '2rem',
            textAlign: 'center',
            gap: '1.5rem',
          }}
        >
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00d4ff' }}>
            3D Scene Failed to Load
          </p>
          <p style={{ color: '#4a6080', maxWidth: '400px', fontSize: '0.875rem' }}>
            The 3D experience encountered an error. You can retry or switch to the 2D portfolio.
          </p>
          {process.env.NODE_ENV === 'development' && (
            <pre
              style={{
                background: '#0d1420',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '1rem',
                fontSize: '0.75rem',
                color: '#4a6080',
                maxWidth: '500px',
                overflow: 'auto',
                textAlign: 'left',
              }}
            >
              {this.state.errorMessage}
            </pre>
          )}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              type="button"
              onClick={this.handleRetry}
              style={{
                padding: '0.625rem 1.5rem',
                background: '#00d4ff',
                color: '#080c14',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontFamily: 'monospace',
                fontWeight: 'bold',
                fontSize: '0.875rem',
              }}
            >
              Retry 3D
            </button>
            {this.props.onFallback && (
              <button
                type="button"
                onClick={this.props.onFallback}
                style={{
                  padding: '0.625rem 1.5rem',
                  background: 'transparent',
                  color: '#e2e8f0',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                }}
              >
                Switch to 2D
              </button>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
