import React, { useState, useEffect } from "react";
import { useStore } from "../../context/StoreContext";
import { Calculator, Sparkles, AlertCircle, Calendar, Truck, ArrowRight } from "lucide-react";

export function WholesaleCalculator() {
  const { products, addToCart } = useStore();
  
  // Filter products that support B2B wholesale calculations
  const b2bProducts = products.filter(p => p.category !== "Kids Wear"); // limit list
  
  const [selectedProductId, setSelectedProductId] = useState(b2bProducts[0]?.id || "");
  const [quantity, setQuantity] = useState(25);

  const product = b2bProducts.find(p => p.id === selectedProductId) || b2bProducts[0];

  if (!product) return null;

  // Calculate pricing dynamics
  const basePrice = product.price;
  const standardWholesalePrice = product.wholesalePrice;
  const minQty = product.minOrderQtyB2B;

  // Set up bulk discounts tiers
  let applicableDiscount = product.wholesaleDiscount; // Starts at base (30%)
  let tierLevel = "Base Wholesale";

  if (quantity >= minQty * 5) {
    applicableDiscount = 0.40; // 40% discount for tier 3
    tierLevel = "Elite Bulk Partner (40% OFF)";
  } else if (quantity >= minQty * 3) {
    applicableDiscount = 0.35; // 35% discount for tier 2
    tierLevel = "Volume Distributor (35% OFF)";
  } else if (quantity >= minQty) {
    applicableDiscount = 0.30; // 30% discount for tier 1
    tierLevel = "Standard Wholesale (30% OFF)";
  } else {
    applicableDiscount = 0;
    tierLevel = "Retail Rate (Under MOQ)";
  }

  const finalUnitPrice = Math.round(basePrice * (1 - applicableDiscount));
  const retailCost = basePrice * quantity;
  const wholesaleCost = finalUnitPrice * quantity;
  const totalSavings = retailCost - wholesaleCost;

  // Calculate GST tax rate depending on HSN code (standard is 5% for raw/traditional sarees, 12% for apparel garments)
  const gstRate = product.category === "Sarees" ? 0.05 : 0.12;
  const taxAmount = Math.round(wholesaleCost * gstRate);
  const totalInvoiceVal = wholesaleCost + taxAmount;

  // Est production/logistics lead times
  const leadTime = quantity > 100 ? "14 to 21 Working Days (Custom Looming Setup)" : "3 to 5 Days (Immediate Dispatch)";

  const handleBulkAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="bg-brand-green-950 text-white rounded-3xl p-6 sm:p-8 border border-[#1E293B] shadow-xl overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-brand-gold-500 opacity-5 rounded-full blur-3xl -z-10" />

      <div className="flex items-center gap-2 mb-6">
        <div className="p-2.5 bg-[#1E293B]/60 text-brand-gold-500 rounded-xl">
          <Calculator size={20} />
        </div>
        <div>
          <span className="text-[10px] text-brand-gold-500 font-extrabold uppercase tracking-wider block">Interactive Calculator</span>
          <h3 className="font-serif text-lg sm:text-xl font-bold tracking-wide">B2B Bulk pricing estimator</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Inputs */}
        <div className="space-y-5">
          {/* Select Product */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-2">Select Fabric Collection</label>
            <select
              value={selectedProductId}
              onChange={(e) => {
                setSelectedProductId(e.target.value);
                const nextPrd = b2bProducts.find(p => p.id === e.target.value);
                if (nextPrd) {
                  setQuantity(nextPrd.minOrderQtyB2B * 2); // Default to a good B2B starting point
                }
              }}
              className="w-full bg-[#1E293B]/60 border border-brand-green-800 rounded-xl px-4 py-3 text-sm text-white font-semibold outline-none focus:border-brand-gold-500 transition-colors"
            >
              {b2bProducts.map(p => (
                <option key={p.id} value={p.id} className="bg-brand-green-950 text-white font-medium">
                  {p.name} ({p.fabric} - MOQ: {p.minOrderQtyB2B})
                </option>
              ))}
            </select>
          </div>

          {/* Select Quantity slider */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-300 uppercase tracking-widest mb-2">
              <span>Order Quantity</span>
              <span className="text-brand-gold-500 font-mono text-sm">{quantity} units / meters</span>
            </div>
            <input
              type="range"
              min="1"
              max={product.minOrderQtyB2B * 10}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-full accent-brand-gold-500 bg-[#1E293B] cursor-pointer h-1.5 rounded-lg"
            />
            <div className="flex justify-between text-[9px] text-slate-400 mt-1.5 font-bold uppercase tracking-wider">
              <span>1 Unit</span>
              <span className="text-brand-gold-500">MOQ Threshold: {minQty}</span>
              <span>{product.minOrderQtyB2B * 10} Units Max Slider</span>
            </div>
          </div>

          {/* Warning if under MOQ */}
          {quantity < minQty && (
            <div className="bg-amber-900/30 border border-amber-700/40 text-amber-300 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-bold">Quantity is below Wholesale MOQ ({minQty} units)</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300">Retail rates will apply. Increase your quantity to {minQty} or more to unlock wholesale pricing.</p>
              </div>
            </div>
          )}

          {/* Discount tiers visual display */}
          <div className="bg-[#1E293B]/40 border border-[#1E293B] p-4 rounded-2xl">
            <h4 className="text-[10px] text-brand-gold-500 font-bold uppercase tracking-widest mb-3">Available discount tiers</h4>
            <div className="grid grid-cols-3 gap-2.5">
              {product.bulkTiers.map((tier, idx) => (
                <div 
                  key={idx} 
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    quantity >= tier.qty && (idx === product.bulkTiers.length - 1 || quantity < product.bulkTiers[idx+1].qty)
                      ? "bg-brand-gold-500/10 border-brand-gold-500 text-brand-gold-500"
                      : "bg-brand-green-950/40 border-brand-green-800 text-slate-400"
                  }`}
                >
                  <p className="text-[10px] font-extrabold uppercase">Buy {tier.qty}+</p>
                  <p className="text-xs font-bold font-mono mt-0.5">{tier.discount * 100}% OFF</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Calculations */}
        <div className="bg-[#1E293B]/30 border border-[#1E293B] rounded-3xl p-5 sm:p-6 space-y-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest pb-3 border-b border-[#1E293B]/80">Invoice Breakdown</h4>
          
          <div className="space-y-3 text-xs font-medium">
            <div className="flex justify-between">
              <span className="text-slate-400">Selected Segment:</span>
              <span className="font-bold">{product.category}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-slate-400">Pricing Tier:</span>
              <span className="font-bold text-brand-gold-500 uppercase tracking-wider text-[10px]">{tierLevel}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Standard Retail Rate:</span>
              <span className="font-bold font-mono text-slate-300">₹{basePrice.toLocaleString("en-IN")} / unit</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Your Bulk Contract Rate:</span>
              <span className="font-bold font-mono text-white text-sm">
                ₹{finalUnitPrice.toLocaleString("en-IN")} / unit
              </span>
            </div>
            
            <div className="border-t border-[#1E293B]/80 my-2 pt-2" />

            <div className="flex justify-between text-slate-400">
              <span>Standard Retail Total:</span>
              <span className="font-mono line-through">₹{retailCost.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between text-brand-gold-500 font-bold">
              <span>Discounted Contract Subtotal:</span>
              <span className="font-mono text-sm">₹{wholesaleCost.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between text-slate-400">
              <span>Estimated GST ({product.category === "Sarees" ? "5%" : "12%"} - HSN {product.hsn}):</span>
              <span className="font-mono">₹{taxAmount.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="border-t border-[#1E293B]/80 pt-3 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block">Estimated Total Invoice:</span>
              {totalSavings > 0 && (
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  You save ₹{totalSavings.toLocaleString("en-IN")}!
                </span>
              )}
            </div>
            <span className="text-lg sm:text-xl font-extrabold font-mono text-brand-gold-500">
              ₹{totalInvoiceVal.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Lead times and shipping parameters */}
          <div className="bg-brand-green-950/60 p-3 rounded-2xl space-y-2 border border-brand-green-800 text-[10px] font-bold text-slate-300 uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <Calendar size={13} className="text-brand-gold-500 shrink-0" />
              <span>Est. Delivery: {leadTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={13} className="text-brand-gold-500 shrink-0" />
              <span>FOB Warehouse Dispatch • Insurance Covered</span>
            </div>
          </div>

          <button
            onClick={handleBulkAdd}
            className="w-full py-3.5 bg-brand-gold-500 hover:bg-brand-gold-600 active:scale-[0.98] text-brand-green-950 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-gold-500/10 mt-4 uppercase tracking-wider"
          >
            Add Bulk Contract to Cart <ArrowRight size={14} />
          </button>
        </div>

      </div>

    </div>
  );
}
