import React from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/mockData";
import { ChevronRight, Layers, Sparkles } from "lucide-react";
import { RenderImageOrEmoji } from "../../components/common/Primitives";

export function CategoriesPage() {
  return (
    <div className="space-y-8 pb-16 animate-fade-in select-none">
      {/* Page Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        <div className="max-w-xl space-y-3 relative z-10">
          <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block">
            Store segments
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">
            Explore Weaves by Category
          </h1>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            Browse our carefully curated fabric categories, from traditional silks to lightweight summer linens.
          </p>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => {
          const slug = cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          return (
            <div
              key={cat.id}
              className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/60 dark:border-slate-850 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="text-4xl p-3 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 group-hover:scale-105 transition-transform w-16 h-16 flex items-center justify-center overflow-hidden">
                    <RenderImageOrEmoji src={cat.image} alt={cat.name} className="w-12 h-12 object-contain" />
                  </div>
                  {cat.featured && (
                    <span className="text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-gold-500/10 text-brand-gold-600 dark:text-brand-gold-500 flex items-center gap-1 border border-brand-gold-500/20">
                      <Sparkles size={10} /> Featured
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-gold-600 dark:group-hover:text-brand-gold-500 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {cat.products} Products Available
                  </p>
                </div>

                {/* Subcategories list */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cat.sub.map((subItem, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 text-[10px] font-bold rounded-lg border border-slate-100 dark:border-slate-800/80"
                    >
                      {subItem}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-750 mt-6">
                <Link
                  to={`/category/${slug}`}
                  className="w-full py-3 border border-slate-200 dark:border-slate-750 hover:border-brand-gold-500 text-slate-700 dark:text-slate-350 hover:text-brand-gold-600 dark:hover:text-brand-gold-500 text-xs font-bold rounded-2xl flex items-center justify-center gap-1 transition-all group-hover:bg-slate-50 dark:group-hover:bg-slate-900/40"
                >
                  Explore Collection <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
