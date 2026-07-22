import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { CATEGORIES } from "../../data/mockData";
import { ProductCard } from "../../components/shop/ProductCard";
import { ChevronRight, Home, Layers, Info, ArrowLeft } from "lucide-react";
import { RenderImageOrEmoji } from "../../components/common/Primitives";

export function CategoryDetailsPage() {
  const { slug } = useParams();
  const { products } = useStore();

  // Find category metadata matching the URL slug
  const category = useMemo(() => {
    return CATEGORIES.find(
      (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug
    );
  }, [slug]);

  // Filter products matching this category
  const categoryProducts = useMemo(() => {
    if (!products || !category) return [];
    
    // Support matching both exact category names or sub-elements
    const categoryName = category.name.toLowerCase();
    
    return products.filter((p) => {
      const pCat = p.category.toLowerCase();
      
      // Handle Men's Wear linking shirts, trousers, jackets
      if (categoryName === "men's wear") {
        return pCat === "men's wear" || pCat === "men's shirts";
      }
      
      return pCat === categoryName;
    });
  }, [category, products]);

  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center select-none animate-fade-in">
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full mb-4 text-slate-500 border border-slate-100 dark:border-slate-800">
          <Info size={32} />
        </div>
        <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-slate-100">Category Not Found</h3>
        <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 max-w-[280px] leading-relaxed">
          The requested textile segment or weaver cooperatives page is unavailable.
        </p>
        <Link
          to="/categories"
          className="mt-6 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
        >
          <ArrowLeft size={14} /> Back to Categories
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 animate-fade-in select-none">
      {/* Breadcrumbs Navigation */}
      <nav className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        <Link to="/" className="hover:text-slate-700 dark:hover:text-slate-300">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link to="/categories" className="hover:text-slate-700 dark:hover:text-slate-300">
          Categories
        </Link>
        <ChevronRight size={12} />
        <span className="text-brand-gold-600 dark:text-brand-gold-500 font-extrabold">{category.name}</span>
      </nav>

      {/* Category Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div className="space-y-3 max-w-xl">
            <span className="bg-brand-gold-500/10 border border-brand-gold-500/20 text-brand-gold-500 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-widest w-max block">
              {category.products} looms listed
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">
              {category.name} Collection
            </h1>
            <p className="text-xs text-slate-450 leading-relaxed font-medium">
              Explore authentic weaves, curated specifications, and direct cooperatively certified prices.
            </p>
          </div>
          <span className="text-6xl p-5 bg-white/5 rounded-3xl border border-white/10 hidden sm:block w-24 h-24 flex items-center justify-center overflow-hidden">
            <RenderImageOrEmoji src={category.image} alt={category.name} className="w-16 h-16 object-contain" />
          </span>
        </div>
      </div>

      {/* Category Products */}
      <div className="space-y-6">
        <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3 flex justify-between items-center">
          <h4 className="font-serif font-bold text-lg text-slate-800 dark:text-slate-100">
            Available Loomed Items ({categoryProducts.length})
          </h4>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryProducts.map((prd) => (
              <ProductCard key={prd.id} product={prd} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white dark:bg-slate-800 rounded-[32px] border border-slate-200/60 dark:border-slate-850 p-6 max-w-md mx-auto">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              No active loom runs currently scheduled for this category. Please check back shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
