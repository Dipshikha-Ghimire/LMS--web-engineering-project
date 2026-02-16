import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  componentDidCatch(error, info) {
    // Store error so we can display it in the UI
    this.setState({ error, info });
    // Also log to the console for devs
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    const { error, info } = this.state;
    if (error) {
      return (
        <div style={{ padding: 32 }}>
          <h1 style={{ color: '#b91c1c' }}>An error occurred while rendering the app</h1>
          <pre style={{ whiteSpace: 'pre-wrap', background: '#111827', color: '#fff', padding: 12, borderRadius: 6 }}>
            {String(error && error.toString())}
            {info && info.componentStack}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}
