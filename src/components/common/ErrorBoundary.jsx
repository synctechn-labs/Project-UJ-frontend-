import React from "react";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an uncaught exception:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 transition-colors duration-300">
          <div className="max-w-md w-full text-center space-y-6 bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[32px] border border-slate-200/60 dark:border-slate-800/80 shadow-2xl relative overflow-hidden">
            {/* Soft decorative blur */}
            <div className="absolute -right-16 -top-16 w-36 h-36 bg-brand-gold-500/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Warning Icon */}
            <div className="mx-auto w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-550 flex items-center justify-center border border-rose-100 dark:border-rose-900/40">
              <AlertTriangle size={28} />
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                Application Error
              </h1>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                Something went wrong while rendering this section. Our loom servers encountered a thread caliber mismatch.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100 dark:border-slate-800/60 text-left font-mono text-[10px] text-slate-500 dark:text-slate-400 max-h-32 overflow-y-auto whitespace-pre-wrap">
                {this.state.error.toString()}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow"
              >
                <RefreshCw size={13} /> Reload Page
              </button>
              <a
                href="/"
                className="flex-1 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <Home size={13} /> Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
