import React from 'react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#0a0a0a',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#ff3b3b' }}>
            Something went wrong loading this view.
          </h2>
          <p style={{ color: '#a3a3a3', maxWidth: '500px', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            {this.state.error?.message || 'An unexpected rendering error occurred.'}
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '8px 20px',
                backgroundColor: '#111820',
                border: '1px solid #1a2633',
                color: '#00e87b',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              Reload Page
            </button>
            <a
              href="/portfolio"
              style={{
                padding: '8px 20px',
                backgroundColor: '#00e87b',
                color: '#0a0f14',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.875rem'
              }}
            >
              Go to Portfolio
            </a>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
