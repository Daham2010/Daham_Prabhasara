import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Portfolio ErrorBoundary caught:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    minHeight: '100vh',
                    backgroundColor: '#050505',
                    color: '#ededed',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '2rem',
                    fontFamily: 'Inter, sans-serif',
                    textAlign: 'center'
                }}>
                    <h2 style={{ color: '#818cf8', marginBottom: '0.75rem' }}>Something went wrong</h2>
                    <p style={{ color: '#a1a1aa', maxWidth: '480px', marginBottom: '1.25rem' }}>
                        {this.state.error?.message || 'An unexpected rendering error occurred.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        style={{
                            padding: '0.7rem 1.5rem',
                            borderRadius: '999px',
                            background: '#6366f1',
                            color: '#fff',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 600
                        }}
                    >
                        Reload Page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
