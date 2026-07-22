import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { ProductCard } from "../../components/shop/ProductCard";
import { RenderImageOrEmoji } from "../../components/common/Primitives";
import { 
  Filter, Grid, List, Search, ArrowUpDown, X, Heart, Eye, 
  RotateCcw, SlidersHorizontal, ChevronLeft, ChevronRight, Layers,
  ShoppingBag, ShieldCheck, CheckCircle2, ShoppingCart
} from "lucide-react";

export function ShopPage() {
  const { products, mode, addToCart, wishlist, toggleWishlist } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial query params
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";

  // Core States
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState(8000);
  const [sortBy, setSortBy] = useState("bestselling");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Selected Filter Sets
  const [selectedFabrics, setSelectedFabrics] = useState(new Set());
  const [selectedColors, setSelectedColors] = useState(new Set());
  const [selectedWeaves, setSelectedWeaves] = useState(new Set());
  const [selectedSizes, setSelectedSizes] = useState(new Set());
  const [selectedBrands, setSelectedBrands] = useState(new Set());

  // Watch search query params
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setActiveCategory(catParam);
    }
    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  // Sync category params to state
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSearchParams(prev => {
      if (cat === "All") {
        prev.delete("category");
      } else {
        prev.set("category", cat);
      }
      return prev;
    });
    setCurrentPage(1);
  };

  // Extract filter ranges from ENRICHED PRODUCTS
  const filterOptions = useMemo(() => {
    const fabrics = new Set();
    const colors = new Set();
    const weaves = new Set();
    const sizes = new Set();
    const brands = new Set();

    products.forEach(p => {
      // Fabric
      if (p.fabric) {
        const clean = p.fabric.replace(/100%\s+Pure\s+/i, "").replace(/Pure\s+/i, "");
        fabrics.add(clean.split(" ")[0]); // simplify names
      }
      // Color
      if (p.color) {
        colors.add(p.color.split(" & ")[0]);
      }
      // Weave
      if (p.weaveType) {
        weaves.add(p.weaveType.split(" Weave")[0]);
      }
      // Size
      if (p.size) {
        sizes.add(p.size);
      }
      // Brand
      if (p.brand) {
        brands.add(p.brand.replace(" Heritage", ""));
      }
    });

    return {
      fabrics: Array.from(fabrics),
      colors: Array.from(colors),
      weaves: Array.from(weaves),
      sizes: Array.from(sizes),
      brands: Array.from(brands)
    };
  }, [products]);

  // Reset all active filters
  const resetFilters = () => {
    setSelectedFabrics(new Set());
    setSelectedColors(new Set());
    setSelectedWeaves(new Set());
    setSelectedSizes(new Set());
    setSelectedBrands(new Set());
    setPriceRange(8000);
    setSearchQuery("");
    setActiveCategory("All");
    setSearchParams({});
    setCurrentPage(1);
    showLoadingTransition();
  };

  const showLoadingTransition = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500); // Mock filter transition delay
  };

  const toggleFilter = (set, value, setter) => {
    const next = new Set(set);
    if (next.has(value)) {
      next.delete(value);
    } else {
      next.add(value);
    }
    setter(next);
    setCurrentPage(1);
    showLoadingTransition();
  };

  // Filter & Sort math
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.fabric.toLowerCase().includes(q) || 
        p.color.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }

    // 2. Category Tab filter
    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }

    // 3. Fabric Checklist filter
    if (selectedFabrics.size > 0) {
      result = result.filter(p => {
        const clean = p.fabric.toLowerCase();
        return Array.from(selectedFabrics).some(f => clean.includes(f.toLowerCase()));
      });
    }

    // 4. Color checklist filter
    if (selectedColors.size > 0) {
      result = result.filter(p => {
        const clean = p.color.toLowerCase();
        return Array.from(selectedColors).some(c => clean.includes(c.toLowerCase()));
      });
    }

    // 5. Weave checklist filter
    if (selectedWeaves.size > 0) {
      result = result.filter(p => {
        const clean = p.weaveType.toLowerCase();
        return Array.from(selectedWeaves).some(w => clean.includes(w.toLowerCase()));
      });
    }

    // 6. Size checklist filter
    if (selectedSizes.size > 0) {
      result = result.filter(p => selectedSizes.has(p.size));
    }

    // 7. Brand checklist filter
    if (selectedBrands.size > 0) {
      result = result.filter(p => {
        const clean = p.brand.toLowerCase();
        return Array.from(selectedBrands).some(b => clean.includes(b.toLowerCase()));
      });
    }

    // 8. Price range filter
    result = result.filter(p => p.price <= priceRange);

    // 9. Sorting Actions
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount") {
      result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    } else if (sortBy === "gsm") {
      result.sort((a, b) => b.gsm - a.gsm);
    }

    return result;
  }, [products, searchQuery, activeCategory, selectedFabrics, selectedColors, selectedWeaves, selectedSizes, selectedBrands, priceRange, sortBy]);

  // Pagination Math
  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(processedProducts.length / itemsPerPage));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return processedProducts.slice(start, start + itemsPerPage);
  }, [processedProducts, currentPage]);

  const handlePageChange = (p) => {
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. Header Section — Midnight Navy Premium Banner */}
      <div className="relative overflow-hidden rounded-3xl select-none" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #0f2540 100%)' }}>
        {/* Decorative orbs */}
        <div className="absolute right-10 top-4 w-48 h-48 rounded-full blur-3xl" style={{ background: 'rgba(200,155,60,0.12)' }} />
        <div className="absolute -left-10 bottom-0 w-64 h-40 rounded-full blur-3xl" style={{ background: 'rgba(198,93,58,0.08)' }} />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C5A880 0, #C5A880 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

        <div className="relative z-10 p-6 sm:p-10">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] block mb-1" style={{ color: '#C5A880' }}>Ungal Jaulee — Curated Collection</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {activeCategory === "All" ? "The Fine Weaving Registry" : activeCategory}
          </h1>
          <p className="text-xs mt-2 max-w-lg leading-relaxed font-medium" style={{ color: 'rgba(250,249,246,0.75)' }}>
            {activeCategory === "Sarees" && "Handloom pit-loom configurations, Banarasi brocades, and certified Mulberry silks."}
            {activeCategory === "Men's Shirts" && "Premium flax shirting linen and organic cotton shirts styled for classic, clean looks."}
            {activeCategory === "Home Linen" && "300 thread-count cotton sateen sheets, cushion layers, and artisan bedroom styling."}
            {activeCategory === "All" && "Browse our curated collection of verified heritage handlooms and premium clothing fibers."}
          </p>
          <div className="flex gap-3 mt-4 flex-wrap">
            <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 text-white/70">🌿 GOTS Certified Yarns</span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 text-white/70">🧵 Handloom Cooperative</span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 text-white/70">🇮🇳 Made in India</span>
          </div>
        </div>
      </div>

      {/* 2. Horizontal Category Tabs */}
      <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl w-max">
        {["All", "Sarees", "Men's Shirts", "Kurtis", "Home Linen"].map((cat) => (
          <button 
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4.5 py-2 text-xs font-bold rounded-xl transition-all capitalize ${
              activeCategory === cat
                ? "bg-brand-green-950 dark:bg-brand-gold-500 text-white dark:text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3. Control Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 shadow-sm">
        {/* Search bar */}
        <div className="relative flex-1 max-w-md flex items-center border border-brand-sand-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900 rounded-2xl px-3.5 py-2">
          <Search size={16} className="text-slate-400 mr-2.5" />
          <input 
            type="text" 
            placeholder="Search catalog by fabric, color, type..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="text-slate-400 hover:text-slate-650">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filters and Sorting buttons */}
        <div className="flex items-center gap-3 justify-between">
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="md:hidden py-2 px-4 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5"
          >
            <SlidersHorizontal size={14} /> Filter
          </button>

          <div className="flex items-center gap-2">
            <ArrowUpDown size={14} className="text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-0 outline-none text-xs font-bold text-slate-600 dark:text-slate-300 pr-4 cursor-pointer"
            >
              <option value="bestselling" className="bg-white dark:bg-slate-800">Bestselling</option>
              <option value="price-asc" className="bg-white dark:bg-slate-800">Price: Low to High</option>
              <option value="price-desc" className="bg-white dark:bg-slate-800">Price: High to Low</option>
              <option value="discount" className="bg-white dark:bg-slate-800">Discount</option>
              <option value="gsm" className="bg-white dark:bg-slate-800">Weave Density (GSM)</option>
            </select>
          </div>
          
          <span className="text-xs text-slate-400 font-semibold hidden md:inline">
            Showing {processedProducts.length} Matches
          </span>
        </div>
      </div>

      {/* 4. Main Body: Grid with Left Filter Panel */}
      <div className="flex gap-8 items-start">
        
        {/* Filter Console (Desktop Left Side) */}
        <aside className="hidden md:block w-64 bg-white dark:bg-slate-800 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 shadow-sm p-6 space-y-6 sticky top-28 select-none">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Refine Weaves</span>
            <button 
              onClick={resetFilters}
              className="text-[10px] font-bold text-slate-400 hover:text-rose-500 flex items-center gap-1 uppercase tracking-wider transition-colors"
            >
              <RotateCcw size={10} /> Reset All
            </button>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Max Price</span>
              <span className="text-brand-green-950 dark:text-brand-gold-500 font-mono text-xs font-bold">₹{priceRange.toLocaleString("en-IN")}</span>
            </div>
            <input 
              type="range"
              min="500"
              max="8000"
              step="100"
              value={priceRange}
              onChange={(e) => {
                setPriceRange(parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full accent-brand-green-950 cursor-pointer h-1 rounded-lg"
            />
          </div>

          {/* Fabric Checklist */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fabric</h4>
            <div className="flex flex-col gap-1.5">
              {filterOptions.fabrics.map(fab => (
                <label key={fab} className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input 
                    type="checkbox"
                    checked={selectedFabrics.has(fab)}
                    onChange={() => toggleFilter(selectedFabrics, fab, setSelectedFabrics)}
                    className="rounded accent-brand-green-950 w-3.5 h-3.5 border-slate-300"
                  />
                  <span>{fab}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Color Checklist */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Color</h4>
            <div className="flex flex-wrap gap-1.5">
              {filterOptions.colors.map(col => (
                <button 
                  key={col}
                  onClick={() => toggleFilter(selectedColors, col, setSelectedColors)}
                  className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border transition-all ${
                    selectedColors.has(col)
                      ? "bg-brand-green-950 text-white border-brand-green-950 dark:bg-brand-gold-500 dark:text-white dark:border-brand-gold-500"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Weave Patterns */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weave Style</h4>
            <div className="flex flex-col gap-1.5">
              {filterOptions.weaves.map(wv => (
                <label key={wv} className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input 
                    type="checkbox"
                    checked={selectedWeaves.has(wv)}
                    onChange={() => toggleFilter(selectedWeaves, wv, setSelectedWeaves)}
                    className="rounded accent-brand-green-950 w-3.5 h-3.5 border-slate-300"
                  />
                  <span>{wv}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sizes</h4>
            <div className="flex flex-wrap gap-1.5">
              {filterOptions.sizes.map(sz => (
                <button 
                  key={sz}
                  onClick={() => toggleFilter(selectedSizes, sz, setSelectedSizes)}
                  className={`w-8 h-8 rounded-xl border text-xs font-bold transition-all flex items-center justify-center ${
                    selectedSizes.has(sz)
                      ? "bg-brand-green-950 border-brand-green-950 text-white dark:bg-brand-gold-500 dark:text-white dark:border-brand-gold-500"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Brands</h4>
            <div className="flex flex-col gap-1.5">
              {filterOptions.brands.map(brd => (
                <label key={brd} className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input 
                    type="checkbox"
                    checked={selectedBrands.has(brd)}
                    onChange={() => toggleFilter(selectedBrands, brd, setSelectedBrands)}
                    className="rounded accent-brand-green-950 w-3.5 h-3.5 border-slate-300"
                  />
                  <span>{brd}</span>
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* Dynamic Product Grid */}
        <div className="flex-1 space-y-8">
          
          {isLoading ? (
            /* Skeleton Loading State */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-brand-sand-100 dark:border-slate-700/60 space-y-4 animate-pulse">
                  <div className="aspect-[4/5] bg-slate-100 dark:bg-slate-700 rounded-2xl" />
                  <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-1/3" />
                  <div className="h-5 bg-slate-100 dark:bg-slate-700 rounded w-2/3" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 bg-slate-100 dark:bg-slate-700 rounded w-1/4" />
                    <div className="h-8 bg-slate-100 dark:bg-slate-700 rounded-xl w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : paginatedProducts.length === 0 ? (
            /* Empty Catalog Match State */
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-750">
              <div className="p-4 bg-[#F8FAFC] dark:bg-slate-900 rounded-full mb-3.5 text-slate-400">
                <Filter size={32} />
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">No Weaves Match Selection</h3>
              <p className="text-xs text-slate-400 mt-1.5 max-w-[280px]">Try adjusting your search query, price parameters, or fabric filters.</p>
              <button 
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
              >
                Reset All Filters <RotateCcw size={14} />
              </button>
            </div>
          ) : (
            /* Standard Matched Grid list */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map(prd => {
                const isFavorited = wishlist.includes(prd.id);
                return (
                  <div key={prd.id} className="relative group/catalog">
                    {/* Catalog Wishlist Overlay */}
                    <button 
                      onClick={() => toggleWishlist(prd.id)}
                      className={`absolute top-4 right-4 z-20 p-2.5 rounded-full backdrop-blur-md shadow-sm border border-white/20 transition-all ${
                        isFavorited 
                          ? "bg-rose-500 text-white" 
                          : "bg-white/80 dark:bg-slate-950/80 text-slate-400 hover:text-rose-500"
                      }`}
                      aria-label="Wishlist Item"
                    >
                      <Heart size={14} fill={isFavorited ? "currentColor" : "none"} />
                    </button>

                    {/* Catalog Quick View Overlay */}
                    <button 
                      onClick={() => setQuickViewProduct(prd)}
                      className="absolute top-16 right-4 z-20 p-2.5 rounded-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm border border-white/20 text-slate-400 hover:text-[#0F172A] dark:hover:text-brand-gold-500 opacity-0 group-hover/catalog:opacity-100 transition-opacity"
                      aria-label="Quick View Details"
                    >
                      <Eye size={14} />
                    </button>

                    <ProductCard product={prd} />
                  </div>
                );
              })}
            </div>
          )}

          {/* 5. Pagination Buttons */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 shadow-sm mt-8 select-none">
              <button 
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="py-2 px-3 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none rounded-xl text-xs font-bold text-slate-650 flex items-center gap-1"
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <div className="flex gap-1.5">
                {[...Array(totalPages)].map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-8 h-8 rounded-xl text-xs font-bold transition-all ${
                      currentPage === i + 1
                        ? "bg-brand-green-950 text-white dark:bg-brand-gold-500 dark:text-white"
                        : "bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-500"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button 
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="py-2 px-3 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none rounded-xl text-xs font-bold text-slate-650 flex items-center gap-1"
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          )}

        </div>

      </div>

      {/* 5. Quick View Dialog Overlay Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 flex flex-col md:flex-row gap-6 animate-fade-in max-h-[90vh] overflow-y-auto">
            
            {/* Close modal */}
            <button 
              onClick={() => setQuickViewProduct(null)} 
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 z-10"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            {/* Modal Image Canvas */}
            <div className="w-full md:w-1/2 aspect-square bg-gradient-to-tr from-brand-sand-50 to-brand-sand-100 dark:from-slate-800 dark:to-slate-950 flex items-center justify-center text-7xl rounded-2xl border border-brand-sand-100 dark:border-slate-800 select-none overflow-hidden p-4">
              <RenderImageOrEmoji src={quickViewProduct.img} alt={quickViewProduct.name} className="w-full h-full object-contain" />
            </div>

            {/* Modal Product details */}
            <div className="flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest">{quickViewProduct.brand}</span>
                <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">{quickViewProduct.name}</h3>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">HSN Code: {quickViewProduct.hsn} • SKU: {quickViewProduct.sku}</p>
              </div>

              {/* Textile specs parameters */}
              <div className="bg-[#F8FAFC] dark:bg-slate-800 p-4 rounded-2xl border border-brand-sand-100 dark:border-slate-700 space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <p className="text-[9px] text-brand-gold-600 dark:text-brand-gold-500 font-bold uppercase tracking-widest pb-1 border-b border-slate-200 dark:border-slate-700/80">Fabric weaving parameters</p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>Fiber: <span className="text-slate-800 dark:text-white">{quickViewProduct.fabric}</span></div>
                  <div>Density: <span className="text-slate-800 dark:text-white">{quickViewProduct.gsm} GSM</span></div>
                  <div>Weave: <span className="text-slate-800 dark:text-white">{quickViewProduct.weaveType}</span></div>
                  {quickViewProduct.threadCount && (
                    <div>Thread: <span className="text-slate-800 dark:text-white">{quickViewProduct.threadCount}</span></div>
                  )}
                </div>
              </div>

              {/* Price Details */}
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                    {mode === "B2B" ? "Wholesale Rate (GST Extra)" : "Retail Inclusive Price"}
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-lg font-extrabold font-mono text-slate-800 dark:text-slate-100">
                      ₹{(mode === "B2B" ? quickViewProduct.wholesalePrice : quickViewProduct.price).toLocaleString("en-IN")}
                    </span>
                    {mode === "B2C" && quickViewProduct.discount > 0 && (
                      <span className="text-xs text-slate-400 line-through">
                        ₹{quickViewProduct.price.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>
                {mode === "B2B" && (
                  <span className="bg-brand-gold-500 text-brand-green-950 text-[9px] font-extrabold uppercase px-2.5 py-1 rounded">
                    MOQ: {quickViewProduct.minOrderQtyB2B} Units
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    addToCart(quickViewProduct, mode === "B2B" ? quickViewProduct.minOrderQtyB2B : 1);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-3 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow"
                >
                  <ShoppingCart size={14} /> Add to Cart
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 6. Mobile Collapsible Filter Slide Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)} />
          <div className="relative w-full max-w-xs h-full bg-white dark:bg-slate-950 shadow-2xl p-6 overflow-y-auto flex flex-col justify-between border-l border-brand-sand-100 dark:border-slate-800 animate-fade-in">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-serif font-bold text-slate-800 uppercase tracking-widest text-sm">Refine Weaves</span>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X size={18} />
                </button>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>Max Price</span>
                  <span className="text-brand-green-950 font-bold font-mono">₹{priceRange}</span>
                </div>
                <input 
                  type="range"
                  min="500"
                  max="8000"
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-brand-green-950 cursor-pointer h-1 rounded-lg"
                />
              </div>

              {/* Fabric checklist */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fabric</h4>
                <div className="flex flex-col gap-1.5">
                  {filterOptions.fabrics.map(fab => (
                    <label key={fab} className="flex items-center gap-2 text-xs font-semibold text-slate-650 cursor-pointer select-none">
                      <input 
                        type="checkbox"
                        checked={selectedFabrics.has(fab)}
                        onChange={() => toggleFilter(selectedFabrics, fab, setSelectedFabrics)}
                        className="rounded accent-brand-green-950 w-3.5 h-3.5 border-slate-300"
                      />
                      <span>{fab}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-6 flex gap-2">
              <button 
                onClick={() => {
                  resetFilters();
                  setIsMobileFiltersOpen(false);
                }} 
                className="w-1/2 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-400"
              >
                Reset
              </button>
              <button 
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-1/2 py-2.5 bg-brand-green-950 text-white rounded-xl text-xs font-bold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
