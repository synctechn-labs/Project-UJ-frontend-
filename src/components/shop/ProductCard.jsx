import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { ShoppingCart, ShoppingBag, Eye, Layers, TrendingDown } from "lucide-react";
import { RenderImageOrEmoji } from "../common/Primitives";

export function ProductCard({ product }) {
  const { mode, addToCart } = useStore();
  
  const discountAmount = product.discount || 0;
  const originalPrice = product.price;
  const displayedPrice = Math.round(originalPrice * (1 - discountAmount / 100));
  const isDiscounted = discountAmount > 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-brand-sand-100 dark:border-slate-700/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
      
      {/* Badges Overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
        <>
          {isDiscounted && (
            <span className="bg-rose-500 text-white text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider shadow-sm">
              {discountAmount}% OFF
            </span>
          )}
          {product.price % 3 === 0 && (
            <span className="bg-brand-gold-500 text-brand-green-950 text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider shadow-sm">
              ★ New Arrival
            </span>
          )}
          {product.price % 3 === 1 && (
            <span className="bg-slate-900 text-white/70 text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider shadow-sm border border-slate-700">
              🍂 Seasonal Pick
            </span>
          )}
        </>
        
        {product.status === "Low Stock" && (
          <span className="bg-amber-500 text-white text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider shadow-sm">
            Low Stock
          </span>
        )}
      </div>

      {/* Image / Canvas Showcase */}
      <Link to={`/product/${product.id}`} className="aspect-[4/5] bg-gradient-to-tr from-brand-sand-50 to-brand-sand-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-6xl relative overflow-hidden select-none block">
        
        {/* Subtle decorative background texture effect */}
        <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px] opacity-10 group-hover:scale-110 transition-transform duration-500" />
        
        <div className="z-10 transform group-hover:scale-110 transition-transform duration-500 filter drop-shadow-md flex items-center justify-center">
          <RenderImageOrEmoji src={product.img} alt={product.name} className="w-36 h-36 object-contain" />
        </div>

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2" style={{ background: 'rgba(30,58,95,0.15)' }} onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={handleAddToCart}
            className="p-3 bg-white dark:bg-slate-950 hover:bg-[#1E293B] hover:text-white text-brand-green-950 dark:text-brand-gold-500 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 font-bold"
            aria-label="Quick Add to Cart"
          >
            <ShoppingBag size={18} />
          </button>
        </div>

        {/* Textile Specs Footer Overlay */}
        <div className="absolute bottom-3 left-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl flex justify-between items-center text-[10px] font-bold text-slate-500 dark:text-slate-400 border border-white/20 shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
          <span>{product.fabric}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-500" />
          <span>{product.gsm} GSM</span>
          {product.threadCount && (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-500" />
              <span>{product.threadCount}</span>
            </>
          )}
        </div>
      </Link>

      {/* Info Card */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <Link to={`/product/${product.id}`} className="block space-y-1">
          <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-bold uppercase tracking-wider block">
            {product.brand}
          </span>
          <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-sm mt-1 group-hover:text-[#0F172A] dark:group-hover:text-brand-gold-500 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Weave: {product.weaveType} • SKU: {product.sku}</p>
        </Link>

        {/* Price and Add CTA Area */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                ₹{displayedPrice.toLocaleString("en-IN")}
              </span>
              {isDiscounted && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            
            <span className="text-[9px] text-slate-400 block mt-0.5">Price inclusive of retail taxes</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.status === "Out of Stock"}
            className={`p-2.5 rounded-2xl flex items-center justify-center gap-1.5 transition-all text-xs font-bold font-sans ${
              product.status === "Out of Stock"
                ? "bg-slate-100 text-slate-400 dark:bg-slate-700 cursor-not-allowed"
                : "bg-[#F8FAFC] dark:bg-slate-700 text-brand-green-950 dark:text-brand-gold-500 hover:bg-[#1E293B] hover:text-white dark:hover:bg-brand-gold-500 dark:hover:text-[#0F172A] active:scale-95"
            }`}
          >
            {product.status === "Out of Stock" ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <ShoppingBag size={13} />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
