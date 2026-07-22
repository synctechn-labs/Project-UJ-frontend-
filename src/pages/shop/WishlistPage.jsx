import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { 
  Heart, ShoppingBag, Trash2, ArrowRight, ShieldCheck, 
  Layers, ChevronRight, HelpCircle, Info
} from "lucide-react";
import { RenderImageOrEmoji } from "../../components/common/Primitives";

export function WishlistPage() {
  const { wishlist, toggleWishlist, products, addToCart, mode } = useStore();

  // Find products that are in the wishlist
  const wishlistedItems = products.filter(p => wishlist.includes(p.id));

  const handleMoveToCart = (product) => {
    // Add default quantity (1 for Retail, MOQ for Wholesale)
    const qty = mode === "B2B" ? product.minOrderQtyB2B : 1;
    addToCart(product, qty);
    // Remove from wishlist
    toggleWishlist(product.id);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* Page Header */}
      <div className="bg-brand-green-950 text-white rounded-3xl p-6 sm:p-10 border border-[#1E293B] shadow-xl relative overflow-hidden select-none">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block mb-1">Your Bookmarks</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">Wishlist</h1>
        <p className="text-xs text-white/65 mt-2 max-w-lg leading-relaxed font-medium">
          Save your favorite handlooms, silks, and shirting fabrics to compare pricing tiers or purchase them when production is active.
        </p>
      </div>

      {/* Main Content */}
      {wishlistedItems.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800/80 shadow-sm max-w-2xl mx-auto">
          <div className="p-4 bg-[#F8FAFC] dark:bg-slate-900 text-slate-400 rounded-full mb-3.5">
            <Heart size={32} className="text-slate-300 dark:text-slate-700" />
          </div>
          <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-105">Your Wishlist is Empty</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-[280px]">Bookmark heritage sarees, linen shirting rolls, or sateen bedding to track stock updates.</p>
          <Link 
            to="/shop" 
            className="mt-6 px-5 py-3 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-extrabold rounded-2xl flex items-center gap-1.5 transition-all shadow"
          >
            Explore Weaving Catalog <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        /* Wishlisted Items Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishlistedItems.map(prd => {
            const retailPrice = prd.price;
            const b2cDiscountedPrice = Math.round(retailPrice * (1 - (prd.discount || 0) / 100));
            const wholesalePrice = prd.wholesalePrice;
            const stockStatus = prd.stock === 0 
              ? "Out of Stock" 
              : prd.stock <= 10 
                ? "Low Stock" 
                : "In Stock";

            return (
              <div 
                key={prd.id}
                className="bg-white dark:bg-slate-800 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 p-5 flex gap-5 hover:shadow-lg transition-all duration-300 relative items-start group"
              >
                
                {/* Visual Image container */}
                <div className="w-24 h-28 sm:w-28 sm:h-32 bg-gradient-to-tr from-brand-sand-50 to-brand-sand-100 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center text-5xl rounded-2xl border border-brand-sand-100 dark:border-slate-800 shrink-0 select-none relative overflow-hidden p-2">
                  <RenderImageOrEmoji src={prd.img} alt={prd.name} className="w-full h-full object-contain" />
                </div>

                {/* Info and price comparison */}
                <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-1">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[9px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest truncate">{prd.brand}</span>
                      
                      {/* Stock Status Badge */}
                      <span className={`text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                        stockStatus === "In Stock" 
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400" 
                          : stockStatus === "Low Stock"
                            ? "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                            : "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400"
                      }`}>
                        {stockStatus === "Low Stock" ? `Only ${prd.stock} Left` : stockStatus}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base truncate group-hover:text-[#0F172A] dark:group-hover:text-brand-gold-500 transition-colors">
                      <Link to={`/product/${prd.id}`}>{prd.name}</Link>
                    </h3>
                    <p className="text-[10px] text-slate-400 font-medium">Weave: {prd.weaveType} • {prd.gsm} GSM</p>
                  </div>

                  {/* Price Comparison block */}
                  <div className="bg-[#F8FAFC] dark:bg-slate-900 p-2.5 rounded-xl border border-brand-sand-100 dark:border-slate-800/80 my-3 flex justify-between gap-4 text-[10px] font-bold text-slate-500">
                    <div>
                      <span className="block text-[8px] text-slate-400 uppercase">Retail B2C Price</span>
                      <span className="font-mono text-slate-700 dark:text-slate-400 text-xs">₹{b2cDiscountedPrice.toLocaleString("en-IN")}</span>
                    </div>
                    
                    <div className="border-r border-slate-200 dark:border-slate-800" />
                    
                    <div>
                      <span className="block text-[8px] text-brand-gold-600 dark:text-brand-gold-500 uppercase">B2B Trade Rate (Save {prd.wholesaleDiscount*100}%)</span>
                      <span className="font-mono text-brand-green-950 dark:text-brand-gold-500 text-xs">₹{wholesalePrice.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => handleMoveToCart(prd)}
                      disabled={prd.status === "Out of Stock"}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all ${
                        prd.status === "Out of Stock"
                          ? "bg-slate-100 text-slate-400 dark:bg-slate-700 cursor-not-allowed"
                          : "bg-brand-green-950 hover:bg-[#1E293B] text-white shadow-sm"
                      }`}
                    >
                      <ShoppingBag size={12} />
                      <span>{mode === "B2B" ? `Order Contract MOQ` : `Move to Bag`}</span>
                    </button>
                    <button 
                      onClick={() => toggleWishlist(prd.id)}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-400 hover:text-rose-500 transition-colors"
                      aria-label="Remove from Wishlist"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Retail vs B2B trade advisory card */}
      <section className="bg-[#F8FAFC] dark:bg-slate-800 border border-brand-sand-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-brand-gold-600 dark:text-brand-gold-500">
            <Layers size={16} />
            <span className="text-[10px] font-extrabold uppercase tracking-widest">Trade Benefits Policy</span>
          </div>
          <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-base">Wholesale credit lines & sample color shade swatches</h4>
          <p className="text-xs text-slate-500 dark:text-slate-500 leading-relaxed font-medium">B2B accounts secure 30-day corporate billing credits, free sample swatch bundles, and custom logistics routing. Apply with a GSTIN number to activate trade status.</p>
        </div>
        <Link 
          to="/auth?tab=register"
          className="px-5 py-3 border border-slate-205 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-2xl uppercase tracking-wider shrink-0 transition-colors"
        >
          Create Trade Account
        </Link>
      </section>

    </div>
  );
}
