import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { 
  ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Layers, 
  ShieldCheck, CreditCard, Landmark, Building, FileText, 
  MapPin, CheckCircle, Mail, Phone, ShoppingBag
} from "lucide-react";

export function CheckoutPage() {
  const { cart, mode, user, clearCart, showToast } = useStore();
  const navigate = useNavigate();

  // Stepper state: 1: Shipping & GST, 2: Payment & Review, 3: Confirmation
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [orderId, setOrderId] = useState("");

  // Step 1 Form States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  
  // B2B States Removed

  // Step 2 Form States
  const [paymentType, setPaymentType] = useState("upi"); // 'upi' | 'card' | 'netbanking' | 'trade-credit'
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Pre-fill user data if available
  useEffect(() => {
    if (user) {
      setEmail(user.email || "");
    }
  }, [user]);

  // Order summary calculations
  const orderSummary = useMemo(() => {
    let subtotalRaw = 0;
    let totalTaxEstimate = 0;

    cart.forEach(item => {
      const price = item.product.price;
      const itemCost = price * item.quantity;
      subtotalRaw += itemCost;
      const gstRate = item.product.category === "Sarees" ? 0.05 : 0.12;
      totalTaxEstimate += Math.round(itemCost * gstRate);
    });

    const shippingCost = 0; // standard freight or free
    const grandTotal = subtotalRaw + shippingCost + totalTaxEstimate;

    return {
      subtotal: subtotalRaw,
      shipping: shippingCost,
      tax: totalTaxEstimate,
      total: grandTotal
    };
  }, [cart, mode]);

  // Redirect if cart is empty and we aren't in confirmation page
  useEffect(() => {
    if (cart.length === 0 && checkoutStep !== 3) {
      navigate("/cart");
    }
  }, [cart, checkoutStep, navigate]);

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!firstName || !phone || !email || !addressLine || !city || !state || !zipCode) {
      setErrorMsg("Please fill in all standard delivery parameters.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please provide a valid email format.");
      return;
    }

    // B2B check removed

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/payment", {
        state: {
          shippingData: {
            firstName,
            lastName,
            phone,
            email,
            addressLine,
            city,
            state,
            zipCode
          }
        }
      });
    }, 1000);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!agreeToTerms) {
      setErrorMsg("You must accept the terms of weaving and delivery policies.");
      return;
    }

    if (paymentType === "upi" && !upiId) {
      setErrorMsg("Please provide your UPI ID.");
      return;
    }

    if (paymentType === "card" && (!cardNumber || !cardHolder || !cardExpiry || !cardCvv)) {
      setErrorMsg("Please fill in all credit card details.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const generatedId = "#TX-" + Math.floor(10000 + Math.random() * 90000);
      setOrderId(generatedId);
      setCheckoutStep(3);
      // Success triggers clearing the shopping bag
      clearCart();
    }, 2000);
  };

  const triggerInvoicePrint = () => {
    showToast("Generating HSN tax invoice PDF...");
    // Mock print trigger
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>HSN TAX INVOICE - UNGAL JAULEE</title>
          <style>
            body { font-family: serif; padding: 40px; color: #222; }
            h1 { letter-spacing: 0.1em; text-transform: uppercase; border-bottom: 2px solid #0D3C30; padding-bottom: 10px; }
            .meta { display: flex; justify-content: space-between; margin: 20px 0; font-size: 14px; }
            table { width: 100%; border-collapse: collapse; margin-top: 30px; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #f5f5f5; font-weight: bold; }
            .total { text-align: right; font-weight: bold; font-size: 16px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <h1>Ungal Jaulee Textiles</h1>
          <p>GSTIN: 33AAACG1234F1Z8 | HSN COMPLIANT B2B INVOICE</p>
          <div class="meta">
            <div>
              <strong>BILLED TO:</strong><br>
              ${firstName + " " + lastName}<br>
              ${addressLine}, ${city}, ${state} - ${zipCode}<br>
            </div>
            <div>
              <strong>ORDER DETAILS:</strong><br>
              Order ID: ${orderId}<br>
              Date: ${new Date().toLocaleDateString()}<br>
              Status: PAID
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Fabric Description</th><th>HSN</th><th>Qty</th><th>Subtotal</th></tr>
            </thead>
            <tbody>
              <tr><td>Contract Textile Weavings Sourced</td><td>5208</td><td>1 Lot</td><td>₹${orderSummary.subtotal.toLocaleString("en-IN")}</td></tr>
            </tbody>
          </table>
          <div class="total">
            <p>Subtotal: ₹${orderSummary.subtotal.toLocaleString("en-IN")}</p>
            <p>GST Taxes: ₹${orderSummary.tax.toLocaleString("en-IN")}</p>
            <p>FOB Shipping: ₹${orderSummary.shipping.toLocaleString("en-IN")}</p>
            <p style="font-size: 18px; color: #0D3C30;">Invoice Total: ₹${orderSummary.total.toLocaleString("en-IN")}</p>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-12 pb-20 animate-fade-in">
      
      {/* Stepper progress indicator header */}
      <section className="max-w-3xl mx-auto select-none">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-widest relative">
          {/* Stepper bar background */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10" />
          
          {[
            { step: 1, label: "Delivery Address" },
            { step: 2, label: "Review & Pay" },
            { step: 3, label: "Order Placed" }
          ].map(s => (
            <div 
              key={s.step} 
              className={`flex flex-col items-center gap-2 bg-[#F8FAFC] dark:bg-slate-900 px-4 transition-colors ${
                checkoutStep >= s.step 
                  ? "text-brand-green-950 dark:text-brand-gold-500" 
                  : "text-slate-400"
              }`}
            >
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-mono ${
                checkoutStep > s.step 
                  ? "bg-brand-green-950 dark:bg-brand-gold-500 border-brand-green-950 text-white dark:text-white" 
                  : checkoutStep === s.step 
                    ? "border-brand-green-950 dark:border-brand-gold-500 bg-white dark:bg-slate-900" 
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              }`}>
                {checkoutStep > s.step ? <CheckCircle size={16} fill="currentColor" className="text-white dark:text-white" /> : s.step}
              </div>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Checkout step bodies */}
      {checkoutStep === 3 ? (
        /* STEP 3: Order success screen */
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-8 sm:p-12 text-center shadow-xl space-y-6">
          <div className="p-4 bg-emerald-50 dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 rounded-full w-20 h-20 mx-auto flex items-center justify-center border border-emerald-100 dark:border-slate-800 shadow-md">
            <CheckCircle2 size={40} className="animate-bounce" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Loom processing activated</span>
            <h2 className="font-serif text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Order Placed Successfully!</h2>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              Thank you for weaving with Ungal Jaulee. Your order reference id is <strong className="font-mono text-slate-800 dark:text-white">{orderId}</strong>.
            </p>
          </div>

          {/* Delivery estimate note */}
          <div className="bg-[#F8FAFC] dark:bg-slate-900/60 p-4 rounded-2xl border border-brand-sand-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold max-w-md mx-auto space-y-1">
            <p className="text-brand-green-950 dark:text-brand-gold-500 uppercase tracking-widest text-[9px] flex items-center gap-1 justify-center">
              <Calendar size={13} /> Estimated Looming Dispatch
            </p>
            <p className="mt-1 text-slate-800 dark:text-white">Arriving within 5 to 7 Working Days</p>
            <p className="text-[10px] text-slate-400 font-normal">A confirmation email with logistics tracking has been forwarded.</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={triggerInvoicePrint}
              className="px-6 py-3.5 border border-brand-green-950 dark:border-brand-gold-500 hover:bg-slate-50 dark:hover:bg-slate-900 text-brand-green-950 dark:text-brand-gold-500 text-xs font-bold rounded-2xl flex items-center gap-1.5 justify-center uppercase tracking-wider transition-all"
            >
              <FileText size={14} /> Print HSN Tax Invoice
            </button>
            <Link 
              to="/"
              className="px-6 py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 justify-center uppercase tracking-wider transition-all shadow"
            >
              Return Storefront Home
            </Link>
          </div>
        </div>
      ) : (
        /* STEPS 1 & 2: Form with right sidebar summary columns */
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Column forms */}
          <div className="w-full lg:w-2/3 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-6 sm:p-10 shadow-sm">
            
            {errorMsg && (
              <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900 mb-6">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: Address parameters */}
            {checkoutStep === 1 && (
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <div className="pb-3 border-b border-slate-100 dark:border-slate-700">
                  <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <MapPin size={18} className="text-brand-gold-500" /> Delivery Address Details
                  </h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Please declare shipping contacts</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* First Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">First Name</label>
                    <input 
                      type="text" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Jane"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                  {/* Last Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Last Name</label>
                    <input 
                      type="text" 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Contact Phone</label>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98450 12345"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@email.com"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                </div>

                {/* Street Address */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Street Address</label>
                  <input 
                    type="text" 
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    placeholder="Loom lane, weavers quarter building"
                    className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* City */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">City</label>
                    <input 
                      type="text" 
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Bengaluru"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                  {/* State */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">State</label>
                    <input 
                      type="text" 
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Karnataka"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                  {/* ZIP */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">PIN / Zip Code</label>
                    <input 
                      type="text" 
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="560001"
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                </div>


                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow active:scale-[0.98]"
                >
                  <span>Verify Payment Methods</span>
                  <ArrowRight size={14} />
                </button>

              </form>
            )}

            {/* STEP 2: Payment options & review */}
            {checkoutStep === 2 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                
                <div className="pb-3 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      <CreditCard size={18} className="text-brand-gold-500" /> Settling Invoice Payment
                    </h3>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 font-medium">Select payment system</p>
                  </div>
                  
                  <button 
                    type="button"
                    onClick={() => setCheckoutStep(1)}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-slate-700 uppercase tracking-wider"
                  >
                    <ArrowLeft size={12} /> Edit Shipping
                  </button>
                </div>

                {/* Payment Select Options */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  <label className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 cursor-pointer transition-all ${
                    paymentType === "upi"
                      ? "bg-brand-green-950/5 border-brand-green-950 text-brand-green-950 dark:bg-brand-gold-500/10 dark:border-brand-gold-500 dark:text-brand-gold-500"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50"
                  }`}>
                    <input 
                      type="radio" 
                      name="pay" 
                      value="upi" 
                      checked={paymentType === "upi"}
                      onChange={() => setPaymentType("upi")}
                      className="sr-only" 
                    />
                    <Landmark size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">UPI / QR Transfer</span>
                  </label>

                  <label className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 cursor-pointer transition-all ${
                    paymentType === "card"
                      ? "bg-brand-green-950/5 border-brand-green-950 text-brand-green-950 dark:bg-brand-gold-500/10 dark:border-brand-gold-500 dark:text-brand-gold-500"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50"
                  }`}>
                    <input 
                      type="radio" 
                      name="pay" 
                      value="card" 
                      checked={paymentType === "card"}
                      onChange={() => setPaymentType("card")}
                      className="sr-only" 
                    />
                    <CreditCard size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">Credit/Debit Card</span>
                  </label>

                  {/* B2B Only Corporate Credit option */}
                  {mode === "B2B" ? (
                    <label className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 cursor-pointer transition-all ${
                      paymentType === "trade-credit"
                        ? "bg-brand-green-950/5 border-brand-green-950 text-brand-green-950 dark:bg-brand-gold-500/10 dark:border-brand-gold-500 dark:text-brand-gold-500"
                        : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50"
                    }`}>
                      <input 
                        type="radio" 
                        name="pay" 
                        value="trade-credit" 
                        checked={paymentType === "trade-credit"}
                        onChange={() => setPaymentType("trade-credit")}
                        className="sr-only" 
                      />
                      <Building size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Corporate Net-30</span>
                    </label>
                  ) : (
                    <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center text-[10px] text-slate-400 font-medium">
                      <Building size={16} className="mb-1 text-slate-400" />
                      <span>Corporate Billing Credit is locked for Retail.</span>
                    </div>
                  )}

                </div>

                {/* Conditional Payment forms inputs */}
                {paymentType === "upi" && (
                  <div className="p-5 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Transfer to UPI ID address</span>
                    <div className="flex items-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 rounded-2xl px-3 py-2.5">
                      <input 
                        type="text" 
                        placeholder="buyer@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                )}

                {paymentType === "card" && (
                  <div className="p-5 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Card Details</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        placeholder="Cardholder Name"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                      />
                      <input 
                        type="text" 
                        placeholder="Card Number"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl text-center"
                      />
                      <input 
                        type="password" 
                        placeholder="CVV"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl text-center"
                      />
                    </div>
                  </div>
                )}

                {paymentType === "trade-credit" && (
                  <div className="p-5 bg-brand-gold-50 dark:bg-slate-900 border border-brand-gold-200/50 rounded-3xl space-y-2 text-brand-gold-600 dark:text-brand-gold-500">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest">Subject to Credit Line Clearance</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed font-semibold">Net-30 Invoice settlement will route straight to your business corporate account registry: <strong>{businessName}</strong>. Standard dispatch verification will be authorized by finance team.</p>
                  </div>
                )}

                {/* Terms and conditions acceptance */}
                <div className="pt-2">
                  <label className="flex items-start gap-2.5 select-none cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="rounded border-slate-350 accent-brand-green-950 w-4 h-4 mt-0.5"
                    />
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-normal">I accept Ungal Jaulee's custom looming lead-times, handloom dye declarations, and credit line freight rules.</span>
                  </label>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Place Order & Start Looms</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

          {/* Right Column Checkout Summary summary */}
          <div className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-6 shadow-sm space-y-5 select-none">
            <h3 className="font-serif text-base font-bold text-slate-800 dark:text-slate-100 pb-3 border-b border-slate-100 dark:border-slate-700">Order Invoice Summary</h3>
            
            {/* Simple list of bag items */}
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[220px] overflow-y-auto pr-1">
              {cart.map((item, idx) => {
                const price = mode === "B2B" ? item.product.wholesalePrice : item.product.price;
                return (
                  <div key={idx} className="py-2.5 flex justify-between gap-3 text-xs">
                    <div className="truncate pr-4 font-semibold text-slate-650 dark:text-slate-400">
                      <span>{item.product.name}</span>
                      <span className="text-[10px] text-slate-400 ml-1">x {item.quantity}</span>
                    </div>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">₹{(price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                );
              })}
            </div>

            {/* Calculations recap */}
            <div className="border-t border-slate-100 dark:border-slate-700 pt-4 space-y-2 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">₹{orderSummary.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>HSN GST Taxes:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">₹{orderSummary.tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Logistics Shipping:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">
                  {orderSummary.shipping === 0 ? "FREE" : `₹${orderSummary.shipping}`}
                </span>
              </div>
              
              <div className="border-t border-slate-100 dark:border-slate-700/80 pt-3 flex justify-between items-end">
                <span className="text-xs font-extrabold text-slate-800 dark:text-white uppercase">Invoice Total:</span>
                <span className="text-base font-extrabold font-mono text-brand-green-950 dark:text-brand-gold-500">
                  ₹{orderSummary.total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="bg-[#F8FAFC] dark:bg-slate-900/60 p-3 rounded-2xl border border-brand-sand-100 text-[10px] text-slate-400 font-semibold space-y-1">
              <div className="flex items-center gap-1 text-slate-500">
                <ShieldCheck size={13} className="text-brand-gold-500" />
                <span>India Handloom Trust Certified</span>
              </div>
              <p className="font-normal">Your order supports local weaving artisans. Secure SSL transaction.</p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
