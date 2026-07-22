import React from "react";
import { Link } from "react-router-dom";
import { HelpCircle, ArrowLeft, Grid } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 transition-colors duration-300 select-none animate-fade-in">
      <div className="max-w-md w-full text-center space-y-6 bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[32px] border border-slate-200/60 dark:border-slate-800/80 shadow-2xl relative overflow-hidden">
        {/* Soft decorative blur */}
        <div className="absolute -right-16 -top-16 w-36 h-36 bg-brand-gold-500/10 rounded-full blur-2xl pointer-events-none" />
        
        {/* Help/Warning Icon */}
        <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 flex items-center justify-center border border-slate-100 dark:border-slate-700/60">
          <HelpCircle size={28} />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">
            404 Error
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
            Thread Lost in Weft
          </h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
            The page you are trying to find doesn't exist or has been retired from our loom coordination files.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            to="/"
            className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow"
          >
            <ArrowLeft size={13} /> Back to Home
          </Link>
          <Link
            to="/shop"
            className="flex-1 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-350 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <Grid size={13} /> View Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
