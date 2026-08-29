import React from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bgPrimary text-textPrimary flex flex-col justify-center items-center p-6 text-center">
          <div className="w-14 h-14 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center text-dangerColor mb-4">
            <ShieldAlert size={26} />
          </div>
          <h2 className="text-lg font-bold mb-2">Platform Ingestion Exception</h2>
          <p className="text-xs text-textSecondary max-w-sm mb-6 leading-relaxed">
            CipherScope encountered an unexpected runtime error. Diagnostic logs have been synced to the developer console.
          </p>
          <button 
            onClick={this.handleReset}
            className="flex items-center gap-2 py-2 px-5 bg-accentColor hover:bg-violet-600 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer border-none"
          >
            <RefreshCw size={12} />
            <span>Reload Audit Workspace</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
