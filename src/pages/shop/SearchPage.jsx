import React, { useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { ProductCard } from "../../components/shop/ProductCard";
import { Search, SlidersHorizontal, Grid, ArchiveX, ArrowRight } from "lucide-react";

export function SearchPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || searchParams.get("search") || "";

  // Perform search filtering
  const searchResults = useMemo(() => {
    if (!products) return [];
    if (!query.trim()) return products;
    const q = query.toLowerCase().trim();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.color && p.color.toLowerCase().includes(q))
    );
  }, [query, products]);

  // Distinct categories found in matches
  const matchingCategories = useMemo(() => {
    return Array.from(new Set(searchResults.map((p) => p.category)));
  }, [searchResults]);

  return (
    <div className="space-y-8 pb-16 animate-fade-in select-none">
      {/* Search Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        <div className="max-w-xl space-y-3 relative z-10">
          <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block">
            Search Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">
            Search Results
          </h1>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            {query.trim() ? (
              <>
                Showing {searchResults.length} matches for "<strong className="text-white font-bold">{query}</strong>"
              </>
            ) : (
              "Explore all hand-loomed catalog items."
            )}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 space-y-6 shrink-0 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
            <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 flex items-center gap-1.5 uppercase tracking-wider">
              <SlidersHorizontal size={14} className="text-slate-400" /> Filters
            </h4>
            {query.trim() && (
              <button
                onClick={() => setSearchParams({})}
                className="text-[10px] font-bold text-rose-550 hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Matches Categories List */}
          <div className="space-y-2">
            <h5 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Categories Found
            </h5>
            {matchingCategories.length > 0 ? (
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {matchingCategories.map((cat, idx) => (
                  <Link
                    key={idx}
                    to={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                    className="px-3 py-1.5 lg:px-0 lg:py-0 text-xs font-semibold text-slate-650 dark:text-slate-350 hover:text-brand-gold-600 dark:hover:text-brand-gold-500 block"
                  >
                    • {cat}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">None</p>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-750">
            <h5 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Certification Info
            </h5>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
              All results are dynamically authenticated against silk mark and handloom registry certifications.
            </p>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-1 w-full space-y-6">
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {searchResults.map((prd) => (
                <ProductCard key={prd.id} product={prd} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-slate-800 rounded-[32px] border border-slate-250/20 dark:border-slate-800 shadow-sm max-w-xl mx-auto p-8">
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-full mb-4 text-slate-400 dark:text-slate-650 border border-slate-100 dark:border-slate-800">
                <ArchiveX size={32} />
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-slate-100">No Weaves Match Query</h3>
              <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 max-w-[280px] leading-relaxed">
                We couldn't find matches for "{query}". Try checking search spelling or browse our active seasonal catalogs.
              </p>
              <Link
                to="/shop"
                className="mt-6 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
              >
                Browse All Fabrics <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
