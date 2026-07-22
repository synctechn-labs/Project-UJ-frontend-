import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { 
  ShoppingBag, Search, User, Menu, X, ArrowRight, ShieldCheck, HelpCircle, 
  Trash2, Layers, Grid, FileText, Settings, Sparkles, Building, Heart, Bell
} from "lucide-react";
import { RenderImageOrEmoji } from "../common/Primitives";

export function Header() {
  const { mode, cart, removeFromCart, user, clearCart, isLoggedIn, logout, wishlist, unreadNotificationsCount, products } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const [recentSearches, setRecentSearches] = useState(["Linen Shirting", "Silk Saree", "GOTS Organic"]);
  const trendingSearches = ["Kanchipuram Zari", "Organic Linen", "Cotton Bedding", "180 GSM Fabric"];

  // Autocomplete, Filter suggestions, Recommendations matches
  const searchSuggestions = useMemo(() => {
    if (!products) return { autocomplete: [], filters: [], products: [] };
    if (!searchQuery.trim()) {
      return { autocomplete: [], filters: [], products: products.slice(0, 3) };
    }
    const q = searchQuery.toLowerCase();
    
    // Autocomplete words matching titles, brands, fabrics
    const autocomplete = products
      .filter(p => p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))
      .map(p => p.name)
      .slice(0, 4);

    // Filter suggestions matching categories
    const categories = Array.from(new Set(products.map(p => p.category)));
    const filters = categories
      .filter(cat => cat.toLowerCase().includes(q))
      .map(cat => ({ type: "category", value: cat, label: `Category: ${cat}` }));

    // Product suggestions matching keyword
    const matchedProducts = products
      .filter(p => p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .slice(0, 3);

    return { autocomplete, filters, products: matchedProducts };
  }, [searchQuery, products]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartSubtotal = cart.reduce((sum, item) => {
    return sum + (item.product.price * item.quantity);
  }, 0);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      // Add to recent searches
      setRecentSearches(prev => {
        const filtered = prev.filter(s => s.toLowerCase() !== searchQuery.trim().toLowerCase());
        return [searchQuery.trim(), ...filtered].slice(0, 5);
      });
      setSearchOpen(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      {/* Promo Bar */}
      <div className="text-white text-xs font-semibold tracking-wider py-2 px-4 flex justify-between items-center transition-all duration-300" style={{ background: 'linear-gradient(90deg, #0F172A 0%, #1E293B 100%)' }}>
        <div className="flex items-center gap-1.5 mx-auto md:mx-0">
          <Sparkles size={12} style={{ color: '#C5A880' }} className="animate-pulse" />
          <span>FESTIVE SALE: GET 20% OFF WITH CODE <strong style={{ color: '#C5A880' }}>FEST20</strong></span>
        </div>
        <div className="hidden md:flex items-center gap-4" style={{ color: 'rgba(250,249,246,0.7)' }}>
          <Link to="/admin" className="flex items-center gap-1 transition-colors" style={{ color: 'rgba(200,155,60,0.8)' }}>
            <Settings size={12} /> Admin Portal
          </Link>
          <span>|</span>
          <span className="flex items-center gap-1"><ShieldCheck size={12} /> 100% Handloom Certified</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-brand-sand-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex flex-col select-none">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest uppercase leading-none" style={{ color: '#0F172A' }}>
              Ungal Jaulee
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] font-semibold mt-0.5" style={{ color: '#C5A880' }}>
              Heritage Weaves
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wider text-slate-700 dark:text-slate-200 uppercase">
            <Link to="/" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors">Home</Link>
            <Link to="/shop?category=Sarees" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors">Sarees</Link>
            <Link to="/shop?category=Men's Shirts" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors">Men's Shirts</Link>
            <Link to="/shop?category=Home Linen" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors">Home Linen</Link>
            <Link to="/shop?category=Fabric Rolls" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors font-bold text-brand-gold-600 dark:text-brand-gold-500">Fabric Rolls</Link>
            {/* B2B Link Removed */}
          </nav>

          {/* Utility Tools */}
          <div className="flex items-center gap-3 sm:gap-5">
            
            {/* Mode Switcher Pill Removed */}

            {/* Search Trigger */}
            <button 
              onClick={() => setSearchOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
              aria-label="Search Catalog"
            >
              <Search size={20} />
            </button>

            {/* User Account Details */}
            <div className="relative group hidden sm:block">
              {isLoggedIn ? (
                <>
                  <button 
                    className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
                    aria-label="User Account"
                  >
                    <User size={20} />
                  </button>
                  
                  {/* Dropdown menu */}
                  <div className="absolute right-0 top-12 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-4 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <p className="text-xs text-slate-400 dark:text-slate-400 font-medium">Logged in as</p>
                    <p className="font-bold text-sm text-slate-800 dark:text-slate-100">{user.name}</p>
                    {user.businessName && (
                      <p className="text-xs text-brand-gold-600 dark:text-brand-gold-500 font-semibold">{user.businessName}</p>
                    )}
                    {user.gstin && (
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">GSTIN: {user.gstin}</p>
                    )}
                    <div className="border-t border-slate-100 dark:border-slate-700 my-2 pt-2 flex flex-col gap-1.5 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                      <Link to="/addresses" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500">Address Settings</Link>
                      <Link to="/orders" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500">Order History</Link>
                      <Link to="/admin" className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 pt-1.5 border-t border-slate-100 dark:border-slate-700 flex items-center gap-1">
                        <Grid size={12} /> Portal Admin Dashboard
                      </Link>
                      <button 
                        onClick={logout} 
                        className="text-left hover:text-rose-600 pt-1.5 border-t border-slate-100 dark:border-slate-700 font-bold uppercase tracking-wider text-[10px]"
                      >
                        Log Out
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <button 
                  onClick={() => navigate("/auth")}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-wider"
                  aria-label="Sign In"
                >
                  <User size={18} /> Sign In
                </button>
              )}
            </div>

            {/* Notifications Bell Icon */}
            <Link 
              to="/notifications"
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
              aria-label="View Notifications Center"
            >
              <Bell size={20} />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse">
                  {unreadNotificationsCount}
                </span>
              )}
            </Link>

            {/* Wishlist Icon */}
            <Link 
              to="/wishlist"
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
              aria-label="View Wishlist Bookmarks"
            >
              <Heart size={20} />
              {wishlist && wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Cart Bag */}
            <button 
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-green-950 dark:bg-brand-gold-500 text-white dark:text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white dark:ring-slate-900 animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu size={20} />
            </button>

          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-md h-full bg-white dark:bg-slate-950 shadow-2xl p-6 flex flex-col justify-between border-l border-brand-sand-100 dark:border-slate-800 animate-fade-in">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-green-950 dark:text-brand-gold-500">Shopping Cart</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{mode === "B2B" ? "Wholesale Order Mode" : "Retail Checkout Mode"}</p>
                </div>
                <button onClick={() => setCartOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <X size={18} />
                </button>
              </div>

              {/* Cart Items list */}
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="p-4 bg-[#F8FAFC] dark:bg-slate-900 text-brand-green-950 dark:text-brand-gold-500 rounded-full mb-3">
                    <ShoppingBag size={28} />
                  </div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm">Your cart is empty</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-[200px]">Browse our fine weaves and add premium textiles to get started.</p>
                  <button onClick={() => setCartOpen(false)} className="mt-4 px-4 py-2 bg-brand-green-950 text-white hover:bg-[#1E293B] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all">
                    Start Shopping <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="overflow-y-auto max-h-[60vh] divide-y divide-slate-100 dark:divide-slate-800 mt-4 pr-1">
                  {cart.map((item, idx) => {
                    const price = mode === "B2B" ? item.product.wholesalePrice : item.product.price;
                    return (
                      <div key={idx} className="py-4 flex gap-4 items-start">
                        <div className="w-16 h-16 bg-[#F8FAFC] dark:bg-slate-900 rounded-xl flex items-center justify-center text-2xl relative border border-brand-sand-100 dark:border-slate-800 overflow-hidden p-1">
                          <RenderImageOrEmoji src={item.product.img} alt={item.product.name} className="w-12 h-12 object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">{item.product.name}</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">{item.product.fabric} • {item.product.gsm} GSM</p>
                          {item.customSpecs && Object.keys(item.customSpecs).length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {Object.entries(item.customSpecs).map(([key, val]) => (
                                <span key={key} className="text-[8px] font-bold uppercase tracking-wider bg-[#F1F5F9] dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1 py-0.2 rounded">
                                  {key}: {val}
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center justify-between mt-2.5">
                            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Qty: {item.quantity}</span>
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                              ₹{(price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.product.id, item.customSpecs)}
                          className="text-slate-300 hover:text-rose-500 p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-4">
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-slate-500 dark:text-slate-400 font-semibold">Subtotal</span>
                  <span className="text-lg font-bold text-brand-green-950 dark:text-brand-gold-500">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                
                {/* B2B Warning Removed */}

                <div className="flex gap-2">
                  <button 
                    onClick={clearCart} 
                    className="w-1/3 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 transition-colors"
                  >
                    Clear All
                  </button>
                  <button 
                    onClick={() => {
                      setCartOpen(false);
                      navigate("/cart");
                    }}
                    className="flex-1 py-3 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-brand-green-950/20"
                  >
                    View Shopping Cart <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

          {/* Search Dialog */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-10 select-none">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[28px] shadow-2xl flex flex-col border border-brand-sand-200 dark:border-slate-800/80 overflow-hidden animate-fade-in mt-10">
            {/* Input Bar */}
            <form 
              onSubmit={handleSearchSubmit} 
              className="p-4 flex gap-3 items-center border-b border-slate-100 dark:border-slate-800"
            >
              <Search size={22} className="text-slate-400 shrink-0" />
              <input 
                type="text" 
                placeholder="Search fabrics, Sarees, GSM, thread count, custom weave..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-sm bg-transparent border-0 outline-none text-slate-800 dark:text-white placeholder-slate-400"
                autoFocus
              />
              <button 
                type="button" 
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-650 shrink-0"
              >
                <X size={18} />
              </button>
            </form>

            {/* Suggestions Dropdown panel */}
            <div className="max-h-[440px] overflow-y-auto p-5 text-xs text-slate-500 font-semibold leading-relaxed">
              
              {/* State A: Query is empty */}
              {!searchQuery.trim() && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Recent and Trending */}
                  <div className="space-y-5">
                    {recentSearches.length > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Recent Searches</span>
                          <button 
                            type="button"
                            onClick={() => setRecentSearches([])}
                            className="text-[9px] uppercase tracking-widest font-extrabold text-rose-500 hover:underline"
                          >
                            Clear
                          </button>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {recentSearches.map((s, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setSearchQuery(s);
                                // Set timeout to let state apply, then submit
                                setTimeout(() => handleSearchSubmit(), 50);
                              }}
                              className="text-left py-1 text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-brand-gold-500 truncate"
                            >
                              🕒 {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block">Trending Searches</span>
                      <div className="flex flex-wrap gap-1.5">
                        {trendingSearches.map((tag, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setSearchQuery(tag);
                              setTimeout(() => handleSearchSubmit(), 50);
                            }}
                            className="px-2.5 py-1 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-lg text-[10px] font-bold border border-slate-200/50 dark:border-slate-750"
                          >
                            🔥 {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Default recommendations */}
                  <div className="space-y-3">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block">Top Recommendations</span>
                    <div className="space-y-2.5">
                      {searchSuggestions.products.map(prd => (
                        <Link
                          key={prd.id}
                          to={`/product/${prd.id}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex gap-3 p-2 bg-slate-50/50 dark:bg-slate-900 rounded-xl hover:border-brand-gold-300 border border-transparent transition-all items-center"
                        >
                          <div className="w-8 h-10 bg-[#F8FAFC] dark:bg-slate-800 flex items-center justify-center text-xl rounded-lg border">
                            {prd.img || "🧵"}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-slate-800 dark:text-white truncate">{prd.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Unit: ₹{prd.price.toLocaleString("en-IN")}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* State B: Query exists and has matches */}
              {searchQuery.trim() && searchSuggestions.products.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Autocomplete suggestions and filters */}
                  <div className="space-y-5">
                    {searchSuggestions.autocomplete.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block">Autocomplete Suggestions</span>
                        <div className="flex flex-col gap-1.5">
                          {searchSuggestions.autocomplete.map((s, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setSearchQuery(s);
                                setTimeout(() => handleSearchSubmit(), 50);
                              }}
                              className="text-left py-1 text-slate-655 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-brand-gold-500 truncate"
                            >
                              🔍 {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchSuggestions.filters.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block">Filter Suggestions</span>
                        <div className="flex flex-col gap-1.5">
                          {searchSuggestions.filters.map((f, idx) => (
                            <Link
                              key={idx}
                              to={`/shop?category=${encodeURIComponent(f.value)}`}
                              onClick={() => setSearchOpen(false)}
                              className="py-1 text-slate-655 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-brand-gold-500 flex items-center gap-1.5"
                            >
                              🏷️ <span className="font-bold underline">{f.label}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Matching products grid */}
                  <div className="space-y-3">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block">Matching Weaves</span>
                    <div className="space-y-2.5">
                      {searchSuggestions.products.map(prd => (
                        <Link
                          key={prd.id}
                          to={`/product/${prd.id}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex gap-3 p-2 bg-slate-50/50 dark:bg-slate-900 rounded-xl hover:border-brand-gold-300 border border-transparent transition-all items-center"
                        >
                          <div className="w-8 h-10 bg-[#F8FAFC] dark:bg-slate-800 flex items-center justify-center text-xl rounded-lg border">
                            {prd.img || "🧵"}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-slate-800 dark:text-white truncate">{prd.name}</p>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">Unit: ₹{prd.price.toLocaleString("en-IN")}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* State C: No results found */}
              {searchQuery.trim() && searchSuggestions.products.length === 0 && (
                <div className="space-y-6">
                  {/* Empty state alert */}
                  <div className="bg-[#F8FAFC] dark:bg-slate-950 p-5 rounded-2xl border border-brand-sand-100 text-center max-w-md mx-auto space-y-2">
                    <Info size={24} className="mx-auto text-slate-400" />
                    <div>
                      <h4 className="font-serif text-sm font-bold text-slate-800 dark:text-white">No results matched "{searchQuery}"</h4>
                      <p className="text-[10px] text-slate-400 mt-1">We couldn't locate matching reed counts or thread composition styles. Check spelling details.</p>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-3">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block text-center">Recommended Heritage Weaves</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {products.slice(0, 3).map(prd => (
                        <Link
                          key={prd.id}
                          to={`/product/${prd.id}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex flex-col gap-2 p-3 bg-slate-50/50 dark:bg-slate-900 rounded-2xl hover:border-brand-gold-300 border border-transparent transition-all text-center items-center justify-center"
                        >
                          <div className="w-12 h-14 bg-[#F8FAFC] dark:bg-slate-800 flex items-center justify-center text-2xl rounded-xl border">
                            {prd.img || "🧵"}
                          </div>
                          <div className="min-w-0 w-full text-center">
                            <p className="font-bold text-slate-800 dark:text-white truncate text-xs">{prd.name}</p>
                            <p className="text-[9px] text-slate-400 font-mono mt-0.5">₹{prd.price.toLocaleString("en-IN")}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-full max-w-xs h-full bg-white dark:bg-slate-950 shadow-2xl p-6 flex flex-col justify-between border-r border-brand-sand-100 dark:border-slate-800 animate-fade-in">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <span className="font-serif font-bold text-brand-green-950 dark:text-brand-gold-500 uppercase tracking-widest">
                  Menu
                </span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-col gap-4 mt-6 text-sm font-semibold tracking-wider text-slate-700 dark:text-slate-200 uppercase">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors py-1.5 border-b border-slate-50 dark:border-slate-900">Home</Link>
                <Link to="/shop?category=Sarees" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors py-1.5 border-b border-slate-50 dark:border-slate-900">Sarees</Link>
                <Link to="/shop?category=Men's Shirts" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors py-1.5 border-b border-slate-50 dark:border-slate-900">Men's Shirts</Link>
                <Link to="/shop?category=Home Linen" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors py-1.5 border-b border-slate-50 dark:border-slate-900">Home Linen</Link>
                <Link to="/shop?category=Fabric Rolls" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0F172A] dark:hover:text-brand-gold-500 transition-colors py-1.5 border-b border-slate-50 dark:border-slate-900">Fabric Rolls</Link>
                <span className="text-brand-gold-600 hover:text-[#0F172A] transition-colors py-1.5 border-b border-slate-50 dark:border-slate-900 flex items-center gap-1.5 font-bold">
                  <Building size={16} /> B2B Trade Portal
                </span>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex flex-col gap-2">
                <Link 
                  to="/admin" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5"
                >
                  <Grid size={13} /> Admin Portal Dashboard
                </Link>
                <div className="text-center text-[10px] text-slate-400 mt-2 font-medium">
                  Ungal Jaulee E-Commerce v1.0
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
