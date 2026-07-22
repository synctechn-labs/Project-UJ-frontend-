import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { ProductCard } from "../../components/shop/ProductCard";
import { RenderImageOrEmoji } from "../../components/common/Primitives";
import { 
  ShoppingBag, Trash2, ArrowRight, ShieldCheck, Heart, 
  Layers, RotateCcw, Percent, AlertCircle, Truck, Info,
  CheckCircle, FileText
} from "lucide-react";

export function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, toggleWishlist, wishlist, mode, clearCart, products } = useStore();
  const navigate = useNavigate();

  // Coupon System State
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null); // { code: '...', discountPct: 0.20, type: 'all'|'silk' }
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  // Shipping choice state
  const [shippingMethod, setShippingMethod] = useState("standard");

  // Validate coupon vouchers
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");

    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponError("Please input a coupon code.");
      return;
    }

    if (code === "FEST20") {
      setAppliedCoupon({ code: "FEST20", discountPct: 0.20, type: "all" });
      setCouponSuccess("Voucher FEST20 applied: 20% OFF retail subtotal!");
    } else if (code === "SILKDISCOUNT") {
      setAppliedCoupon({ code: "SILKDISCOUNT", discountPct: 0.25, type: "silk" });
      setCouponSuccess("Voucher SILKDISCOUNT applied: 25% OFF silk products!");
    } else {
      setCouponError("The voucher code you entered is expired or invalid.");
    }
    setCouponCode("");
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponSuccess("");
  };

  // Move item to wishlist (save for later)
  const handleSaveForLater = (item) => {
    const isAlreadyWishlisted = wishlist.includes(item.product.id);
    if (!isAlreadyWishlisted) {
      toggleWishlist(item.product.id);
    }
    removeFromCart(item.product.id, item.customSpecs);
  };

  // Math Calculations
  const calculatedSubtotals = useMemo(() => {
    let subtotalRaw = 0;
    let silkSubtotalRaw = 0;
    let totalTaxEstimate = 0;

    cart.forEach(item => {
      // 1. Retail pricing always
      const price = item.product.price;
      const itemCost = price * item.quantity;
      subtotalRaw += itemCost;

      if (item.product.category === "Sarees" && item.product.name.includes("Silk")) {
        silkSubtotalRaw += itemCost;
      }

      // 2. GST tax based on category (Saree is 5%, Garments are 12%)
      const gstRate = item.product.category === "Sarees" ? 0.05 : 0.12;
      totalTaxEstimate += Math.round(itemCost * gstRate);
    });

    // 3. Discount math
    let discountAmount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === "all") {
        discountAmount = Math.round(subtotalRaw * appliedCoupon.discountPct);
      } else if (appliedCoupon.type === "silk") {
        discountAmount = Math.round(silkSubtotalRaw * appliedCoupon.discountPct);
      }
    }

    // 4. Shipping rate
    let shippingCost = shippingMethod === "express" ? 150 : 0;

    const grandTotal = subtotalRaw - discountAmount + shippingCost + totalTaxEstimate;

    return {
      subtotal: subtotalRaw,
      discount: discountAmount,
      shipping: shippingCost,
      tax: totalTaxEstimate,
      total: grandTotal
    };
  }, [cart, mode, appliedCoupon, shippingMethod]);

  // Sourced suggestions (cross-selling)
  const cartCategories = cart.map(item => item.product.category);
  const recommendedProducts = useMemo(() => {
    // Recommend products not already in the cart categories, or grab best selections
    return products
      .filter(p => !cartCategories.includes(p.category))
      .slice(0, 4);
  }, [products, cartCategories]);

  return (
    <div className="space-y-12 pb-20 animate-fade-in">
      
      {/* 1. Header Title */}
      <div className="bg-brand-green-950 text-white rounded-3xl p-6 sm:p-10 border border-[#1E293B] shadow-xl relative overflow-hidden select-none">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block mb-1">Items loomed for purchase</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">Shopping Bag</h1>
        <p className="text-xs text-white/65 mt-2 max-w-lg leading-relaxed font-medium">
          Verify your fiber selections, update quantities, apply active discount vouchers, and configure shipping parameters before checkout.
        </p>
      </div>

      {/* Main Grid */}
      {cart.length === 0 ? (
        /* Empty Cart State */
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800/80 shadow-sm max-w-2xl mx-auto">
          <div className="p-4 bg-[#F8FAFC] dark:bg-slate-900 text-slate-400 rounded-full mb-3.5">
            <ShoppingBag size={32} className="text-slate-400 dark:text-slate-700" />
          </div>
          <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">Your Shopping Bag is Empty</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-[280px]">Add premium handloom cotton sarees or linen shirts to get loomed.</p>
          <Link 
            to="/shop" 
            className="mt-6 px-5 py-3 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-extrabold rounded-2xl flex items-center gap-1.5 transition-all shadow"
          >
            Start Shopping <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        /* Items Grid Column layout */
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Column: Cart list */}
          <div className="w-full lg:w-2/3 space-y-4">
            
            {cart.map((item, idx) => {
              const unitPrice = item.product.price;

              return (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-800 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 p-5 flex gap-5 hover:shadow-lg transition-all duration-300 relative items-start group"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 sm:w-24 sm:h-28 bg-gradient-to-tr from-brand-sand-50 to-brand-sand-100 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center text-4xl sm:text-5xl rounded-2xl border border-brand-sand-100 dark:border-slate-800 shrink-0 select-none overflow-hidden p-2">
                    <RenderImageOrEmoji src={item.product.img} alt={item.product.name} className="w-full h-full object-contain" />
                  </div>

                  {/* Info details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-1">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[9px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest truncate">{item.product.brand}</span>
                        
                        {/* HSN & HSN details */}
                        <span className="text-[8px] font-bold font-mono text-slate-400 bg-slate-50 dark:bg-slate-900 px-1.5 py-0.2 rounded border border-slate-100 dark:border-slate-800">
                          HSN {item.product.hsn}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base truncate group-hover:text-[#0F172A] dark:group-hover:text-brand-gold-500 transition-colors">
                        <Link to={`/product/${item.product.id}`}>{item.product.name}</Link>
                      </h3>
                      <p className="text-[10px] text-slate-400 font-medium">Weave: {item.product.weaveType} • Weight: {item.product.gsm} GSM</p>
                      
                      {/* Variant details */}
                      {item.customSpecs && Object.keys(item.customSpecs).length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {Object.entries(item.customSpecs).map(([key, val]) => (
                            <span key={key} className="text-[8px] font-extrabold uppercase tracking-wider bg-[#F1F5F9] dark:bg-slate-900 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-lg border border-brand-sand-200 dark:border-slate-800">
                              {key}: {val}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Pricing, Quantity adjust, and action indicators */}
                    <div className="flex flex-wrap justify-between items-center gap-4 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                      
                      {/* Counter */}
                      <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900 overflow-hidden shrink-0 select-none">
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, Math.max(1, item.quantity - 1), item.customSpecs)}
                          className="px-2.5 py-1 text-slate-400 hover:text-slate-700 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 text-[11px] font-extrabold font-mono text-slate-700 dark:text-white min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.customSpecs)}
                          className="px-2.5 py-1 text-slate-400 hover:text-slate-700 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Display calculations */}
                      <div className="text-right">
                        <div className="text-xs font-extrabold text-slate-800 dark:text-white font-mono">
                          ₹{(unitPrice * item.quantity).toLocaleString("en-IN")}
                        </div>
                        <div className="text-[9px] text-slate-400 mt-0.5 font-medium">₹{unitPrice.toLocaleString("en-IN")} / unit</div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleSaveForLater(item)}
                          className="px-2.5 py-1.5 border border-slate-205 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg text-[10px] font-bold text-slate-400 hover:text-[#0F172A] dark:hover:text-brand-gold-500 flex items-center gap-1 uppercase tracking-wider transition-colors"
                        >
                          <Heart size={10} /> Save
                        </button>
                        <button 
                          onClick={() => removeFromCart(item.product.id, item.customSpecs)}
                          className="p-1.5 text-slate-300 hover:text-rose-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}

            {/* Clear All action */}
            <div className="flex justify-between items-center text-xs">
              <button 
                onClick={clearCart}
                className="text-slate-400 hover:text-rose-500 font-bold uppercase tracking-wider flex items-center gap-1"
              >
                <RotateCcw size={12} /> Clear Entire Bag
              </button>
              <Link to="/shop" className="text-brand-gold-600 dark:text-brand-gold-500 font-bold hover:underline">
                ← Continue Weave Shopping
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full lg:w-1/3 space-y-4 sticky top-28">
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 p-6 shadow-sm space-y-6 select-none">
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 pb-3 border-b border-slate-100 dark:border-slate-700">Order Summary</h3>
              
              {/* Calculations lists */}
              <div className="space-y-3.5 text-xs font-semibold text-slate-500">
                <div className="flex justify-between">
                  <span>Bag Subtotal:</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">₹{calculatedSubtotals.subtotal.toLocaleString("en-IN")}</span>
                </div>

                {calculatedSubtotals.discount > 0 && (
                  <div className="flex justify-between text-rose-500 font-bold">
                    <span className="flex items-center gap-1">
                      <Percent size={12} /> Voucher ({appliedCoupon.code}) Discount:
                    </span>
                    <span className="font-mono">-₹{calculatedSubtotals.discount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                {/* Logistics shipping options */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/80">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Select Shipping Logistics</span>
                  <select 
                    value={shippingMethod}
                    onChange={(e) => setShippingMethod(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-white pr-8 outline-none"
                  >
                    <option value="standard">Standard Dispatch (3-5 Days) - FREE</option>
                    <option value="express">Express Courier Delivery (1-2 Days) - ₹150</option>
                  </select>
                </div>

                <div className="flex justify-between pt-2">
                  <span>Estimated Logistics Shipping:</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">
                    {calculatedSubtotals.shipping === 0 ? "FREE" : `₹${calculatedSubtotals.shipping}`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="flex items-center gap-1">Estimated GST Taxes:</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">₹{calculatedSubtotals.tax.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Applied Coupon Vouchers row */}
              {appliedCoupon ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 text-emerald-600 dark:text-emerald-400 p-3 rounded-2xl flex justify-between items-center text-xs">
                  <div className="flex gap-2 items-center">
                    <CheckCircle size={15} />
                    <div>
                      <p className="font-bold">Code {appliedCoupon.code} Active</p>
                      <p className="text-[10px] text-slate-400">Coupon successfully applied</p>
                    </div>
                  </div>
                  <button onClick={handleRemoveCoupon} className="text-slate-400 hover:text-slate-650">
                    <Trash2 size={13} />
                  </button>
                </div>
              ) : (
                /* Coupon Voucher Form */
                <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/80">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Apply Promo Voucher</label>
                  <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 rounded-2xl px-3 py-1.5 focus-within:border-brand-gold-500 transition-colors">
                    <input 
                      type="text" 
                      placeholder="e.g. FEST20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white uppercase placeholder-slate-400 pr-2"
                    />
                    <button 
                      type="submit"
                      className="px-3.5 py-2 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-xl text-[10px] font-extrabold uppercase tracking-wider"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-rose-500 text-[10px] font-semibold flex items-center gap-0.5"><AlertCircle size={12} /> {couponError}</p>
                  )}
                </form>
              )}

              {/* Total Row */}
              <div className="border-t border-slate-100 dark:border-slate-700 pt-4 flex justify-between items-end">
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-150 uppercase block">Grand Total Invoice:</span>
                  <span className="text-[9px] text-slate-400 font-medium block">All calculations processed in INR</span>
                </div>
                <span className="text-xl font-extrabold font-mono text-brand-green-950 dark:text-brand-gold-500">
                  ₹{calculatedSubtotals.total.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Checkout CTA */}
              <button 
                onClick={() => navigate("/checkout")}
                className="w-full py-4 bg-brand-green-950 hover:bg-[#1E293B] active:scale-[0.98] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-brand-green-950/20 uppercase tracking-wider"
              >
                Proceed to Checkout Address <ArrowRight size={14} />
              </button>
            </div>
            
            {/* Large order B2B advice warning removed */}
          </div>

        </div>
      )}

      {/* Recommended weaves grid */}
      {recommendedProducts.length > 0 && (
        <section className="space-y-6">
          <div>
            <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Complete the loom set</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100">Related Recommendations</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map(prd => (
              <ProductCard key={prd.id} product={prd} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
