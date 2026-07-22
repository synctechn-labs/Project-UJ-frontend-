import React, { useState, useEffect, useMemo } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { 
  CreditCard, Landmark, Wallet, Truck, Building, ShieldCheck, 
  ArrowLeft, ArrowRight, AlertTriangle, CheckCircle2, Info, FileText,
  Lock, RefreshCw, HelpCircle, Phone, Mail, MapPin, Printer
} from "lucide-react";

export function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, mode, clearCart, showToast } = useStore();

  // Retrieve shipping details forwarded from Checkout
  const shippingData = useMemo(() => {
    return location.state?.shippingData || {
      firstName: "Guest Buyer",
      lastName: "",
      phone: "9845012345",
      email: "guest@email.com",
      addressLine: "Loom Lane, weaving hub depot",
      city: "Chennai",
      state: "Tamil Nadu",
      zipCode: "600020",
      businessName: "",
      gstin: ""
    };
  }, [location.state, mode]);

  // Payment Status: 'gateway' | 'processing' | 'success' | 'failure'
  const [paymentStatus, setPaymentStatus] = useState("gateway");
  const [paymentMethod, setPaymentMethod] = useState("upi"); // 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod' | 'net30'
  const [errorMessage, setErrorMessage] = useState("");

  // Card input states
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // UPI state
  const [upiId, setUpiId] = useState("");

  // Net Banking state
  const [selectedBank, setSelectedBank] = useState("");

  // Wallet state
  const [selectedWallet, setSelectedWallet] = useState("");

  // COD captcha state
  const [captchaCode, setCaptchaCode] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  // Invoice Accordion details
  const [showInvoiceDetails, setShowInvoiceDetails] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Generate captcha on mount
  useEffect(() => {
    setCaptchaCode("UJ" + Math.floor(100 + Math.random() * 900));
  }, [paymentMethod, paymentStatus]);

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

    const shippingCost = 0;
    const grandTotal = subtotalRaw + shippingCost + totalTaxEstimate;

    return {
      subtotal: subtotalRaw,
      shipping: shippingCost,
      tax: totalTaxEstimate,
      total: grandTotal
    };
  }, [cart, mode]);

  // Handle Payment Submit
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    // Validations
    if (paymentMethod === "upi" && !upiId) {
      setErrorMessage("Please enter your UPI ID.");
      return;
    }

    if (paymentMethod === "card") {
      if (!cardNumber || !cardHolder || !cardExpiry || !cardCvv) {
        setErrorMessage("Please fill in all credit card parameters.");
        return;
      }
    }

    if (paymentMethod === "netbanking" && !selectedBank) {
      setErrorMessage("Please select your bank.");
      return;
    }

    if (paymentMethod === "wallet" && !selectedWallet) {
      setErrorMessage("Please select a digital wallet.");
      return;
    }

    if (paymentMethod === "cod") {
      if (captchaInput.toUpperCase() !== captchaCode) {
        setErrorMessage("Security captcha code is incorrect.");
        return;
      }
    }

    // Process payment simulation
    setPaymentStatus("processing");

    // Failure simulation path (card '4000 0000 0000 0000')
    const isFailurePath = paymentMethod === "card" && cardNumber.replace(/\s+/g, "") === "4000000000000000";

    setTimeout(() => {
      if (isFailurePath) {
        setPaymentStatus("failure");
        setErrorMessage("Card Declined: Insufficient balance or incorrect card credentials (Code 05).");
      } else {
        const genId = "TX-" + Math.floor(20000 + Math.random() * 80000);
        setOrderId(genId);
        setPaymentStatus("success");
        // Clear shopping bag
        clearCart();
      }
    }, 2000);
  };

  const handleRetry = () => {
    setPaymentStatus("gateway");
    setCardNumber("");
    setCardHolder("");
    setCardExpiry("");
    setCardCvv("");
    setErrorMessage("");
  };

  const triggerPrintPopup = () => {
    showToast("Generating invoice manifest...");
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>INVOICE ${orderId}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #222; font-size: 13px; line-height: 1.5; }
            h1 { color: #0D3C30; border-bottom: 2px solid #0D3C30; padding-bottom: 8px; margin-bottom: 30px; }
            .meta { display: flex; justify-content: space-between; margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
            th { background-color: #f9f9f9; }
            .total { text-align: right; margin-top: 30px; font-weight: bold; font-size: 15px; }
          </style>
        </head>
        <body>
          <h1>Ungal Jaulee Textiles - Invoice</h1>
          <div class="meta">
            <div>
              <strong>DELIVER TO:</strong><br>
              ${shippingData.firstName} ${shippingData.lastName}<br>
              ${shippingData.addressLine}, ${shippingData.city}, ${shippingData.state} - ${shippingData.zipCode}<br>
              ${shippingData.businessName ? "Company: " + shippingData.businessName : ""}<br>
              ${shippingData.gstin ? "GSTIN: " + shippingData.gstin : ""}
            </div>
            <div>
              <strong>INVOICE DETAILS:</strong><br>
              Order ID: ${orderId}<br>
              Tax Code: HSN 5208 / 5007<br>
              Date: ${new Date().toLocaleDateString()}
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Items Sourced</th><th>Category</th><th>GST Tax</th><th>Value</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Loom fabric materials lot</td>
                <td>Premium Textiles</td>
                <td>Tax Inclusive</td>
                <td>₹${orderSummary.subtotal.toLocaleString("en-IN")}</td>
              </tr>
            </tbody>
          </table>
          <div class="total">
            <p>Subtotal: ₹${orderSummary.subtotal.toLocaleString("en-IN")}</p>
            <p>GST Taxes: ₹${orderSummary.tax.toLocaleString("en-IN")}</p>
            <p>Shipping: ₹${orderSummary.shipping.toLocaleString("en-IN")}</p>
            <p style="font-size: 17px; color: #0D3C30;">Total Payable: ₹${orderSummary.total.toLocaleString("en-IN")}</p>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-12 pb-20 animate-fade-in">
      
      {/* Back link */}
      {paymentStatus === "gateway" && (
        <Link 
          to="/checkout"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 uppercase tracking-widest"
        >
          <ArrowLeft size={14} /> Back to Shipping Address
        </Link>
      )}

      {/* 1. Processing Loader Screen */}
      {paymentStatus === "processing" && (
        <div className="max-w-md mx-auto bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 p-8 sm:p-12 text-center shadow-xl space-y-6 select-none">
          <div className="p-4 bg-[#F8FAFC] dark:bg-slate-900 text-brand-green-950 dark:text-brand-gold-500 rounded-full w-20 h-20 mx-auto flex items-center justify-center border border-brand-sand-200 dark:border-slate-800 relative">
            <RefreshCw size={36} className="animate-spin text-brand-gold-500" />
            <Lock size={16} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-green-950 dark:text-white" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white">Connecting Secure Gateway</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-[240px] mx-auto leading-relaxed">Processing payment. Please do not close this browser tab or navigate away from the looms registry.</p>
          </div>
        </div>
      )}

      {/* 2. Failure Declined Screen */}
      {paymentStatus === "failure" && (
        <div className="max-w-lg mx-auto bg-white dark:bg-slate-800 rounded-[32px] border border-rose-100 dark:border-slate-800 p-8 sm:p-12 text-center shadow-xl space-y-6">
          <div className="p-4 bg-rose-50 dark:bg-slate-900 text-rose-600 rounded-full w-20 h-20 mx-auto flex items-center justify-center border border-rose-100 dark:border-slate-800 shadow-md">
            <AlertTriangle size={36} className="animate-pulse" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] text-rose-500 font-extrabold uppercase tracking-widest block">Transaction Rejected</span>
            <h2 className="font-serif text-2xl font-extrabold text-slate-800 dark:text-white">Payment Transaction Failed</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed font-semibold">"{errorMessage}"</p>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center select-none">
            <button 
              onClick={handleRetry}
              className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 justify-center uppercase tracking-wider transition-all shadow"
            >
              <RefreshCw size={13} /> Retry Payment
            </button>
            <Link 
              to="/cart"
              className="px-6 py-3.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-650 dark:text-slate-400 text-xs font-bold rounded-2xl flex items-center gap-1.5 justify-center uppercase tracking-wider transition-all"
            >
              Return Shopping Bag
            </Link>
          </div>
        </div>
      )}

      {/* 3. Success Confirmation Screen */}
      {paymentStatus === "success" && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-8 sm:p-12 text-center shadow-xl space-y-6">
          <div className="p-4 bg-emerald-50 dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 rounded-full w-20 h-20 mx-auto flex items-center justify-center border border-emerald-100 dark:border-slate-800 shadow-md">
            <CheckCircle2 size={40} className="text-emerald-600 dark:text-emerald-400" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Loom booking secured</span>
            <h2 className="font-serif text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Payment Succeeded!</h2>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed font-semibold">
              Thank you for weaving with Ungal Jaulee. Reference receipt ID is <strong className="font-mono text-slate-800 dark:text-white">{orderId}</strong>.
            </p>
          </div>

          {/* Logistics advisory */}
          <div className="bg-[#F8FAFC] dark:bg-slate-900/60 p-4 rounded-2xl border border-brand-sand-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold max-w-md mx-auto">
            <p className="text-brand-green-950 dark:text-brand-gold-500 uppercase tracking-widest text-[9px] mb-1">Weave Dispatch Delivery Timeline</p>
            <p className="text-slate-800 dark:text-white text-sm font-bold">5 - 7 Working Days (FOB depot)</p>
          </div>

          {/* Accordion Invoice Details Preview */}
          <div className="max-w-md mx-auto border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden select-none bg-slate-50 dark:bg-slate-900">
            <button 
              onClick={() => setShowInvoiceDetails(!showInvoiceDetails)}
              className="w-full px-4 py-3 flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              <span className="flex items-center gap-1.5"><FileText size={14} /> View Invoice Preview</span>
              <span className="text-brand-gold-500">{showInvoiceDetails ? "Hide" : "Show"}</span>
            </button>
            
            {showInvoiceDetails && (
              <div className="px-4 pb-4 border-t border-slate-200 dark:border-slate-800 text-left text-xs font-semibold text-slate-500 space-y-3.5 pt-4">
                <div className="space-y-1">
                  <span className="text-[8px] text-slate-400 uppercase font-bold">Shipped / Billed To:</span>
                  <p className="text-slate-800 dark:text-white leading-normal text-[11px]">
                    {shippingData.firstName} {shippingData.lastName} <br />
                    {shippingData.addressLine}, {shippingData.city}, {shippingData.state} - {shippingData.zipCode}
                  </p>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span>Taxable Subtotal:</span>
                    <span>₹{orderSummary.subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HSN GST Taxes:</span>
                    <span>₹{orderSummary.tax.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Freight:</span>
                    <span>₹{orderSummary.shipping.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-brand-green-950 dark:text-brand-gold-500 font-bold border-t border-slate-200 dark:border-slate-800 pt-2 text-xs">
                    <span>Grand Paid Total:</span>
                    <span>₹{orderSummary.total.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center select-none">
            <button 
              onClick={triggerPrintPopup}
              className="px-6 py-3.5 border border-brand-green-950 dark:border-brand-gold-500 hover:bg-slate-50 dark:hover:bg-slate-900 text-brand-green-950 dark:text-brand-gold-500 text-xs font-bold rounded-2xl flex items-center gap-1.5 justify-center uppercase tracking-wider transition-all"
            >
              <Printer size={14} /> Print Invoice Receipt
            </button>
            <Link 
              to="/"
              className="px-6 py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 justify-center uppercase tracking-wider transition-all shadow"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}

      {/* 4. Active Gateway Screen */}
      {paymentStatus === "gateway" && (
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Column Forms */}
          <div className="w-full lg:w-2/3 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-6 sm:p-10 shadow-sm space-y-6">
            
            {errorMessage && (
              <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900 mb-2">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="pb-3 border-b border-slate-100 dark:border-slate-700 select-none">
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Lock size={18} className="text-brand-gold-500" /> Secure Payment Gateway
              </h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 font-medium">Select dynamic payment method</p>
            </div>

            {/* Select Method Horizontal Navigation Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 select-none">
              {[
                { id: "upi", label: "UPI / QR", icon: Landmark },
                { id: "card", label: "Cards", icon: CreditCard },
                { id: "netbanking", label: "NetBanking", icon: Landmark },
                { id: "wallet", label: "Wallets", icon: Wallet },
                { id: "cod", label: "COD Pay", icon: Truck }
              ].map(t => {
                const Icon = t.icon;
                return (
                  <button 
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setPaymentMethod(t.id);
                      setErrorMessage("");
                    }}
                    className={`p-3.5 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                      paymentMethod === t.id 
                        ? "bg-brand-green-950/5 border-brand-green-950 text-brand-green-950 dark:bg-brand-gold-500/10 dark:border-brand-gold-500 dark:text-brand-gold-500" 
                        : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-500 hover:bg-slate-100/50"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* B2B Mode special Net-30 credit line removed */}

            {/* Form inputs bodies */}
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              
              {paymentMethod === "upi" && (
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-6">
                  {/* Mock QR code container */}
                  <div className="w-32 h-32 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-center p-3 select-none shrink-0 relative">
                    <div className="absolute inset-2 border-2 border-slate-200 border-dashed rounded-lg" />
                    <span className="font-mono text-[9px] font-bold text-slate-400 tracking-widest uppercase">SCAN WEAVE<br />PAYMENT<br />QR CODE</span>
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Or Pay using VPA UPI ID</span>
                    <input 
                      type="text" 
                      placeholder="buyer@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl focus:border-brand-gold-500"
                    />
                    <p className="text-[9px] text-slate-400">Accepts GPay, PhonePe, Paytm, and BHIM app transfers.</p>
                  </div>
                </div>
              )}

              {paymentMethod === "card" && (
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex justify-between items-center select-none">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Credit / Debit Card details</span>
                    <span className="text-[9px] text-slate-400 flex items-center gap-0.5"><Lock size={10} /> secure SSL</span>
                  </div>

                  {/* Warning test advice */}
                  <div className="bg-[#F1F5F9]/50 dark:bg-slate-800 p-3 rounded-2xl border border-brand-sand-200 text-[10px] text-slate-500 leading-relaxed font-medium select-none">
                    💡 **Bank Decline Simulation**: Entering the card number <strong className="font-mono text-slate-800 dark:text-white">4000 0000 0000 0000</strong> triggers an intentional card decline error. Enter any other digits to test successful completion.
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="Cardholder Name"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-2xl"
                    />
                    <input 
                      type="text" 
                      placeholder="Card Number (4000... for failure)"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold font-mono text-slate-800 dark:text-white rounded-2xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="MM / YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold font-mono text-slate-800 dark:text-white rounded-2xl text-center"
                    />
                    <input 
                      type="password" 
                      placeholder="CVV"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold font-mono text-slate-800 dark:text-white rounded-2xl text-center"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "netbanking" && (
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 select-none">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select bank terminal</span>
                  <div className="grid grid-cols-2 gap-2 font-semibold">
                    {["SBI State Bank", "HDFC Bank", "ICICI Bank", "Axis Bank"].map(bank => (
                      <button 
                        key={bank}
                        type="button"
                        onClick={() => setSelectedBank(bank)}
                        className={`p-3 rounded-xl border text-xs text-center transition-all ${
                          selectedBank === bank 
                            ? "bg-brand-green-950 border-brand-green-950 text-white dark:ring-2 dark:ring-brand-gold-500" 
                            : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {paymentMethod === "wallet" && (
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 select-none">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select digital wallet</span>
                  <div className="grid grid-cols-3 gap-2 font-semibold">
                    {["Paytm", "PhonePe Wallet", "Amazon Pay"].map(wallet => (
                      <button 
                        key={wallet}
                        type="button"
                        onClick={() => setSelectedWallet(wallet)}
                        className={`p-3 rounded-xl border text-xs text-center transition-all ${
                          selectedWallet === wallet 
                            ? "bg-brand-green-950 border-brand-green-950 text-white dark:ring-2 dark:ring-brand-gold-500" 
                            : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-655 dark:text-slate-400 hover:bg-slate-50"
                        }`}
                      >
                        {wallet}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {paymentMethod === "cod" && (
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verify Captcha for Cash on Delivery</span>
                  
                  <div className="flex gap-4 items-center">
                    <div className="px-4 py-2.5 bg-slate-300 dark:bg-slate-950 font-mono font-bold tracking-widest text-slate-700 dark:text-brand-gold-500 text-sm select-none border border-slate-400 rounded-xl select-none">
                      {captchaCode}
                    </div>
                    <input 
                      type="text" 
                      placeholder="Enter code"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                    />
                  </div>
                  <p className="text-[9px] text-slate-400 select-none">COD payments attract an extra delivery terminal verification fee of ₹50.</p>
                </div>
              )}

              {/* Net-30 check removed */}

              {/* Settle submit */}
              <button 
                type="submit"
                className="w-full py-4 bg-brand-green-950 hover:bg-[#1E293B] active:scale-[0.98] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow shadow-brand-green-950/20 uppercase tracking-widest select-none"
              >
                <span>Authorize & Pay ₹{orderSummary.total.toLocaleString("en-IN")}</span>
                <ArrowRight size={14} />
              </button>

            </form>

          </div>

          {/* Right Column invoice details preview */}
          <div className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-6 shadow-sm space-y-5 select-none font-semibold">
            <h3 className="font-serif text-base font-bold text-slate-800 dark:text-slate-100 pb-3 border-b border-slate-100 dark:border-slate-700">Payment Breakdown</h3>
            
            {/* Delivery target segment */}
            <div className="space-y-1 text-xs">
              <span className="text-[9px] text-slate-400 uppercase font-bold flex items-center gap-1"><MapPin size={12} className="text-brand-gold-500" /> Delivery Location</span>
              <p className="text-slate-800 dark:text-slate-200 leading-normal font-bold">
                {shippingData.firstName} {shippingData.lastName} <br />
                {shippingData.addressLine}, {shippingData.city}, {shippingData.state}
              </p>
            </div>

            {/* Price list item table */}
            <div className="border-t border-slate-100 dark:border-slate-700 pt-4 space-y-2.5 text-xs text-slate-500 font-mono">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="text-slate-800 dark:text-slate-200">₹{orderSummary.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>GST Tax Chapter:</span>
                <span className="text-slate-800 dark:text-slate-200">₹{orderSummary.tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Depot Freight:</span>
                <span className="text-slate-800 dark:text-slate-200">
                  {orderSummary.shipping === 0 ? "FREE" : `₹${orderSummary.shipping.toLocaleString("en-IN")}`}
                </span>
              </div>
              
              <div className="border-t border-slate-100 dark:border-slate-700/80 pt-3 flex justify-between items-end font-sans">
                <span className="text-xs font-extrabold text-slate-800 dark:text-white uppercase">Grand Total:</span>
                <span className="text-base font-extrabold text-brand-green-950 dark:text-brand-gold-500">
                  ₹{orderSummary.total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="bg-[#F8FAFC] dark:bg-slate-900/60 p-3.5 rounded-2xl border border-brand-sand-100 text-[10px] text-slate-400 font-semibold flex items-center gap-2">
              <ShieldCheck size={14} className="text-brand-gold-500 shrink-0" />
              <span>Gateway uses 256-bit encryption for textile trades.</span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
