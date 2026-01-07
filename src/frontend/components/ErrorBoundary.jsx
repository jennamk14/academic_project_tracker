import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6">
          <div className="bg-red-600/10 border border-red-600/30 text-red-400 rounded-lg p-4">
            <p className="font-semibold">Something went wrong rendering the board.</p>
            <p className="text-sm mt-2">{String(this.state.error)}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
