import React, { useState, useMemo } from "react";
import { useStore } from "../../context/StoreContext";
import { 
  FileText, Trash2, RotateCcw, ShieldCheck, MapPin, Truck, 
  Calendar, CheckCircle, AlertTriangle, ChevronRight, X, Printer,
  Star, ShoppingCart, RefreshCw, ShoppingBag, Eye, ArrowLeft, ArrowRight
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export function OrderTrackingPage() {
  const { mode, showToast, addToCart } = useStore();
  const navigate = useNavigate();

  // Upgraded Mock Orders with Itemized Lists
  const [orders, setOrders] = useState([
    {
      id: "TX-89241",
      date: "20 Jul 2026",
      status: "Dyeing & Weaving", // 'Order Placed' | 'Loom Scheduled' | 'Dyeing & Weaving' | 'In Transit' | 'Delivered' | 'Cancelled' | 'Return Requested'
      courier: "Bluedart Express",
      awb: "BD92834012",
      estimatedDelivery: "27 Jul 2026",
      subtotal: 12400,
      tax: 620,
      shipping: 1200,
      total: 14220,
      deliveryAddress: "Plot 10B, SIPCOT Industrial Park, Kanchipuram, TN, 631501",
      timestamp: new Date("2026-07-20").getTime(),
      items: [
        {
          id: "PRD-1002",
          name: "Linen Shirting Rolls",
          brand: "Verma Premium",
          price: 1240,
          quantity: 10,
          img: "🧵",
          weaveType: "Loomed Linen",
          gsm: 140
        }
      ]
    },
    {
      id: "TX-71025",
      date: "12 Jul 2026",
      status: "Delivered",
      courier: "Delhivery Logistics",
      awb: "DL83920193",
      estimatedDelivery: "17 Jul 2026",
      subtotal: 7800,
      tax: 936,
      shipping: 0,
      total: 8736,
      deliveryAddress: "24, Golden Temple Road, Gandhi Nagar, Chennai, TN, 600020",
      timestamp: new Date("2026-07-12").getTime(),
      items: [
        {
          id: "PRD-1001",
          name: "Kanchipuram Silk Saree",
          brand: "Ungal Jaulee Heritage",
          price: 7800,
          quantity: 1,
          img: "🥻",
          weaveType: "Pure Jacquard Silk",
          gsm: 210
        }
      ]
    }
  ]);

  // Selected Order State
  const [activeOrderId, setActiveOrderId] = useState("TX-89241");

  // Filters state
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'active' | 'delivered' | 'cancelled'
  const [timeFilter, setTimeFilter] = useState("all"); // 'all' | '30days' | '6months' | '2026'

  // Cancellation Modal State
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Return Modal State
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState("Weft thread tension issue");
  const [returnNotes, setReturnNotes] = useState("");

  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewItem, setReviewItem] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  // Stepper checkpoints array
  const steps = [
    { title: "Order Placed", desc: "Payment received and loom queue confirmed" },
    { title: "Loom Scheduled", desc: "Spools aligned and warp patterns mapped" },
    { title: "Dyeing & Weaving", desc: "Color pigment baths and loom wefting active" },
    { title: "In Transit", desc: "Dispatched via cargo carrier terminal" },
    { title: "Delivered", desc: "Depot or destination hub arrival checked" }
  ];

  // Find step index based on order status
  const getStepIndex = (status) => {
    switch (status) {
      case "Order Placed": return 0;
      case "Loom Scheduled": return 1;
      case "Dyeing & Weaving": return 2;
      case "In Transit": return 3;
      case "Delivered": return 4;
      case "Return Requested": return 4;
      default: return -1;
    }
  };

  // Reorder weaves action
  const handleReorder = (order, e) => {
    e.stopPropagation();
    order.items.forEach(item => {
      // Recreate product object for store addToCart helper
      const productObj = {
        id: item.id,
        name: item.name,
        brand: item.brand,
        price: item.price,
        wholesalePrice: item.price * 0.70, // rough wholesale mock
        img: item.img,
        fabric: item.weaveType,
        gsm: item.gsm,
        weaveType: item.weaveType,
        sku: item.id,
        hsn: "5208"
      };
      addToCart(productObj, item.quantity);
    });
    showToast("Items added back to cart bag!");
    navigate("/cart");
  };

  // Filter Logic
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      // 1. Status Filter
      if (statusFilter === "active" && ["Cancelled", "Delivered", "Return Requested"].includes(o.status)) {
        return false;
      }
      if (statusFilter === "delivered" && o.status !== "Delivered" && o.status !== "Return Requested") {
        return false;
      }
      if (statusFilter === "cancelled" && o.status !== "Cancelled") {
        return false;
      }

      // 2. Time Filter
      const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
      const sixMonthsAgo = Date.now() - 6 * 30 * 24 * 60 * 60 * 1000;
      if (timeFilter === "30days" && o.timestamp < thirtyDaysAgo) {
        return false;
      }
      if (timeFilter === "6months" && o.timestamp < sixMonthsAgo) {
        return false;
      }
      if (timeFilter === "2026" && new Date(o.timestamp).getFullYear() !== 2026) {
        return false;
      }

      return true;
    });
  }, [orders, statusFilter, timeFilter]);

  const activeOrder = orders.find(o => o.id === activeOrderId) || filteredOrders[0] || orders[0];
  const currentStepIdx = getStepIndex(activeOrder.status);

  // Cancel Handler
  const handleCancelOrder = () => {
    setOrders(orders.map(o => {
      if (o.id === activeOrderId) {
        return { ...o, status: "Cancelled" };
      }
      return o;
    }));
    setShowCancelModal(false);
    showToast(`Order #${activeOrderId} has been cancelled.`);
  };

  // Return Request Handler
  const handleReturnSubmit = (e) => {
    e.preventDefault();
    setOrders(orders.map(o => {
      if (o.id === activeOrderId) {
        return { ...o, status: "Return Requested" };
      }
      return o;
    }));
    setShowReturnModal(false);
    showToast(`Return request filed for order #${activeOrderId}.`);
  };

  // Open Review Dialog
  const handleOpenReview = (item, e) => {
    e.stopPropagation();
    setReviewItem(item);
    setReviewRating(5);
    setReviewComment("");
    setShowReviewModal(true);
  };

  // Submit Review Handler
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    showToast(`Thank you for reviewing the ${reviewItem.name}! Your rating has been loomed.`);
    setShowReviewModal(false);
  };

  const triggerInvoicePrint = () => {
    showToast("Generating invoice manifest...");
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>TAX INVOICE - #${activeOrder.id}</title>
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
          <p>HSN INVOICE MANIFEST - CHAPTER 5208</p>
          <div class="meta">
            <div>
              <strong>DELIVERED TO:</strong><br>
              ${activeOrder.deliveryAddress}
            </div>
            <div>
              <strong>ORDER META:</strong><br>
              Order ID: ${activeOrder.id}<br>
              Loom Date: ${activeOrder.date}<br>
              Status: ${activeOrder.status}
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Item weave description</th><th>QTY</th><th>HSN</th><th>Value</th></tr>
            </thead>
            <tbody>
              ${activeOrder.items.map(it => `
                <tr><td>${it.brand} ${it.name}</td><td>${it.quantity}</td><td>5208</td><td>₹${(it.price * it.quantity).toLocaleString("en-IN")}</td></tr>
              `).join("")}
            </tbody>
          </table>
          <div class="total">
            <p>Subtotal: ₹${activeOrder.subtotal.toLocaleString("en-IN")}</p>
            <p>GST Taxes: ₹${activeOrder.tax.toLocaleString("en-IN")}</p>
            <p>FOB Shipping: ₹${activeOrder.shipping.toLocaleString("en-IN")}</p>
            <p style="font-size: 18px; color: #0D3C30;">Invoice Total: ₹${activeOrder.total.toLocaleString("en-IN")}</p>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* Back link */}
      <Link 
        to="/shop" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 uppercase tracking-widest"
      >
        <ArrowLeft size={14} /> Back to Weaving Catalog
      </Link>

      {/* Page Header */}
      <div className="bg-brand-green-950 text-white rounded-3xl p-6 sm:p-10 border border-[#1E293B] shadow-xl relative overflow-hidden select-none">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block mb-1">Track loom progress</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">Order Settings & History</h1>
        <p className="text-xs text-white/65 mt-2 max-w-lg leading-relaxed font-medium">
          Check live loom schedules, color dyeing updates, freight AWB tracking, and file returns or submit reviews for your textiles.
        </p>
      </div>

      {/* Filters Segment */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-brand-sand-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center select-none font-semibold text-xs">
        <div className="flex flex-wrap gap-3">
          {/* Status Filter */}
          <div className="space-y-1">
            <span className="block text-[9px] text-slate-400 uppercase tracking-widest mb-1 font-bold">Order Status</span>
            <div className="flex gap-1">
              {[
                { id: "all", label: "All Weaves" },
                { id: "active", label: "Active Looming" },
                { id: "delivered", label: "Delivered" },
                { id: "cancelled", label: "Cancelled" }
              ].map(s => (
                <button
                  key={s.id}
                  onClick={() => setStatusFilter(s.id)}
                  className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold uppercase transition-all ${
                    statusFilter === s.id 
                      ? "bg-brand-green-950 border-brand-green-950 text-white dark:ring-2 dark:ring-brand-gold-500" 
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-750 text-slate-500 hover:bg-slate-100/50"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Timeframe Filter Dropdown */}
        <div className="space-y-1 shrink-0">
          <span className="block text-[9px] text-slate-400 uppercase tracking-widest mb-1 font-bold">Filter By Period</span>
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-750 px-3 py-1.5 rounded-xl text-slate-600 dark:text-slate-400 outline-none text-[11px] font-bold"
          >
            <option value="all">All Dates History</option>
            <option value="30days">Last 30 Days</option>
            <option value="6months">Past 6 Months</option>
            <option value="2026">Loomed in 2026</option>
          </select>
        </div>
      </div>

      {/* Main double-panel layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Panel: Historical List */}
        <div className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-base border-b border-slate-100 dark:border-slate-700 pb-2 select-none">Order Cards</h3>
          
          {filteredOrders.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 select-none">
              <Info size={24} className="mx-auto text-slate-300 mb-2" />
              <span>No orders found matching the filter options.</span>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredOrders.map(ord => (
                <div 
                  key={ord.id}
                  onClick={() => setActiveOrderId(ord.id)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3 ${
                    activeOrderId === ord.id 
                      ? "bg-brand-green-950/5 border-brand-green-950 dark:bg-brand-gold-500/10 dark:border-brand-gold-500 text-slate-800 dark:text-white"
                      : "bg-slate-50/50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-550 dark:text-slate-400 hover:border-brand-gold-300"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold font-mono block">Order #{ord.id}</span>
                      <span className="text-[9px] text-slate-400 font-semibold">{ord.date} • {ord.items[0]?.name}</span>
                    </div>
                    <span className={`text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                      ord.status === "Delivered" 
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400" 
                        : ord.status === "Cancelled"
                          ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-450"
                          : ord.status === "Return Requested"
                            ? "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400"
                            : "bg-brand-gold-500/10 text-brand-gold-600 dark:text-brand-gold-500 border border-brand-gold-500/10"
                    }`}>
                      {ord.status}
                    </span>
                  </div>

                  {/* Pricing and quick Actions */}
                  <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <span className="font-mono font-bold text-slate-800 dark:text-white">₹{ord.total.toLocaleString("en-IN")}</span>
                    <button 
                      onClick={(e) => handleReorder(ord, e)}
                      className="px-2.5 py-1 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-[9px] font-extrabold uppercase tracking-wider rounded-lg flex items-center gap-0.5 text-brand-green-950 dark:text-brand-gold-500"
                    >
                      <RefreshCw size={10} /> Reorder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel: Detail view */}
        <div className="flex-1 w-full bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-6">
          
          {/* Header ID and details */}
          <div className="pb-4 border-b border-slate-100 dark:border-slate-700 flex flex-wrap justify-between items-center gap-4">
            <div>
              <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block">Detailed Specifications</span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mt-0.5">Order ID: #{activeOrder.id}</h2>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold font-mono">LOOM DISPATCH DATE: {activeOrder.date} • AWB TRACKER: {activeOrder.awb}</p>
            </div>

            <div className="flex gap-2 select-none">
              <button 
                onClick={triggerInvoicePrint}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-655 dark:text-slate-400 text-xs font-bold rounded-xl flex items-center gap-1 uppercase tracking-wider"
              >
                <Printer size={13} /> Download Invoice
              </button>
              
              {/* Cancel option */}
              {["Order Placed", "Loom Scheduled", "Dyeing & Weaving"].includes(activeOrder.status) && (
                <button 
                  onClick={() => setShowCancelModal(true)}
                  className="px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/20 dark:text-rose-400 text-xs font-bold rounded-xl flex items-center gap-1 uppercase tracking-wider"
                >
                  Cancel order
                </button>
              )}

              {/* Return option */}
              {activeOrder.status === "Delivered" && (
                <button 
                  onClick={() => setShowReturnModal(true)}
                  className="px-4 py-2 bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-950/20 dark:text-purple-400 text-xs font-bold rounded-xl flex items-center gap-1 uppercase tracking-wider"
                >
                  Return request
                </button>
              )}
            </div>
          </div>

          {/* Stepper tracking timeline */}
          {activeOrder.status === "Cancelled" ? (
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 text-rose-600 dark:text-rose-400 p-5 rounded-3xl flex gap-3.5 items-start text-xs font-semibold leading-relaxed">
              <AlertTriangle size={20} className="shrink-0 mt-0.5" />
              <div>
                <p className="uppercase tracking-widest text-[9px]">Loom Order Cancelled</p>
                <p className="mt-0.5 text-slate-500 dark:text-slate-400 font-medium">This order was cancelled before shipping dispatch. Loom setup credits have been refunded. Standard refund cycles to original payment gateways take 3-5 bank working days.</p>
              </div>
            </div>
          ) : activeOrder.status === "Return Requested" ? (
            <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 text-purple-600 dark:text-purple-455 p-5 rounded-3xl flex gap-3.5 items-start text-xs font-semibold leading-relaxed">
              <RotateCcw size={20} className="shrink-0 mt-0.5" />
              <div>
                <p className="uppercase tracking-widest text-[9px]">Return request in progress</p>
                <p className="mt-0.5 text-slate-500 dark:text-slate-400 font-medium">Your request for fabric audit check return has been filed. Our cargo carrier Delhivery logs will reach Gandhi Nagar Chennai warehouse coordinate depots to pick up the fabric rolls within 48 hours.</p>
              </div>
            </div>
          ) : (
            /* Standard Shipment Stepper */
            <div className="space-y-6">
              <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-sm border-b border-slate-100 dark:border-slate-700/80 pb-2 select-none">Shipment Weaving Steppers</h4>
              <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-6 ml-3">
                {steps.map((st, idx) => {
                  const isCurrent = currentStepIdx === idx;
                  const isPast = currentStepIdx > idx;

                  return (
                    <div key={idx} className="relative">
                      <span className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isCurrent 
                          ? "bg-white dark:bg-slate-900 border-brand-green-950 dark:border-brand-gold-500 ring-4 ring-brand-gold-500/20" 
                          : isPast 
                            ? "bg-brand-green-950 dark:bg-brand-gold-500 border-brand-green-950 dark:border-brand-gold-500 text-white" 
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                      }`}>
                        {isPast && <CheckCircle size={10} className="text-white dark:text-white" />}
                      </span>

                      <div className="text-left font-semibold text-xs leading-normal">
                        <h5 className={`uppercase tracking-wider text-[9px] ${
                          isCurrent 
                            ? "text-brand-green-950 dark:text-brand-gold-500 font-extrabold" 
                            : isPast 
                              ? "text-slate-800 dark:text-white" 
                              : "text-slate-400"
                        }`}>
                          {st.title} {isCurrent && "• Live active stage"}
                        </h5>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Itemized Order Products cards grid */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-sm border-b border-slate-100 dark:border-slate-700/80 pb-2 select-none">Ordered Fabric Weaves</h4>
            
            <div className="space-y-3">
              {activeOrder.items.map(item => (
                <div 
                  key={item.id}
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-4 rounded-2xl flex gap-4 items-start"
                >
                  <div className="w-16 h-20 bg-gradient-to-tr from-brand-sand-50 to-brand-sand-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center text-3xl rounded-xl border border-brand-sand-100 dark:border-slate-800 shrink-0 select-none">
                    {item.img}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5">
                    <div>
                      <div className="flex justify-between items-start gap-2 select-none">
                        <span className="text-[8px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest truncate">{item.brand}</span>
                        <span className="text-[8px] font-bold text-slate-400 font-mono">QTY: {item.quantity} units</span>
                      </div>
                      <h5 className="font-bold text-slate-800 dark:text-white text-xs sm:text-sm truncate mt-0.5 hover:text-[#0F172A] dark:hover:text-brand-gold-500">
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h5>
                      <p className="text-[9px] text-slate-400 font-medium">Weave: {item.weaveType} • Weight: {item.gsm} GSM</p>
                    </div>

                    <div className="flex justify-between items-center pt-2 mt-2 border-t border-slate-200/50 dark:border-slate-800 text-[10px]">
                      <span className="font-mono font-bold text-slate-800 dark:text-slate-400">Unit: ₹{item.price.toLocaleString("en-IN")}</span>
                      
                      <div className="flex gap-2 select-none">
                        {/* Write review button if delivered */}
                        {activeOrder.status === "Delivered" && (
                          <button
                            onClick={(e) => handleOpenReview(item, e)}
                            className="px-2 py-1 border border-brand-gold-500/20 bg-brand-gold-500/5 hover:bg-brand-gold-500/10 text-brand-gold-600 dark:text-brand-gold-500 font-bold uppercase tracking-wider rounded-lg"
                          >
                            Write Review
                          </button>
                        )}
                        <Link 
                          to={`/product/${item.id}`}
                          className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-0.5 font-bold uppercase tracking-wider"
                        >
                          <Eye size={10} /> Specs
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Courier and Shipping target details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700/80 font-semibold select-none">
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl space-y-1.5">
              <span className="text-[8px] text-slate-400 uppercase tracking-widest flex items-center gap-1"><Truck size={12} className="text-brand-gold-500" /> Courier details</span>
              <p className="text-xs text-slate-800 dark:text-white font-bold">{activeOrder.courier}</p>
              <p className="text-[10px] text-slate-400 font-mono">AWB Tracking Code: {activeOrder.awb}</p>
              <p className="text-[10px] text-slate-400 font-medium">Carrier status: Loom terminal dispatch</p>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl space-y-1.5">
              <span className="text-[8px] text-slate-400 uppercase tracking-widest flex items-center gap-1"><MapPin size={12} className="text-brand-gold-500" /> Delivery Address</span>
              <p className="text-xs text-slate-800 dark:text-white font-bold">Shipping Destination Site</p>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">{activeOrder.deliveryAddress}</p>
            </div>
          </div>

        </div>

      </div>

      {/* Cancellation confirmation modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm select-none animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-5 max-w-sm w-full relative">
            <button onClick={() => setShowCancelModal(false)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-650" aria-label="Close cancel dialog">
              <X size={18} />
            </button>
            <div className="text-center space-y-3">
              <div className="p-3.5 bg-rose-50 text-rose-600 rounded-full w-14 h-14 mx-auto flex items-center justify-center border border-rose-100">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">Cancel Loom Booking?</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-[240px] mx-auto leading-relaxed">This order is currently undergoing warping. Canceling will stop dye preparations and void your HSN tax manifest.</p>
              </div>
            </div>
            
            <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button 
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl uppercase tracking-wider"
              >
                No, Keep Looming
              </button>
              <button 
                onClick={handleCancelOrder}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow"
              >
                Cancel Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Return Request Modal form */}
      {showReturnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm select-none animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-5 max-w-md w-full relative">
            <button onClick={() => setShowReturnModal(false)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-650" aria-label="Close return dialog">
              <X size={18} />
            </button>
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">File Return Request</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Please define return details</p>
            </div>

            <form onSubmit={handleReturnSubmit} className="space-y-4">
              {/* Return reason */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Select audit return reason</label>
                <select 
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-white pr-8 outline-none focus:border-brand-gold-500"
                >
                  <option value="Weft thread tension issue">Weave thread tension defect</option>
                  <option value="Dye pigment shade discrepancy">Color pigment shade mismatch</option>
                  <option value="Dimension cut mismatch">Dimension length cut discrepancy</option>
                  <option value="Incorrect loom code delivered">Incorrect SKU code delivered</option>
                </select>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-sans">Return remarks description</label>
                <textarea 
                  value={returnNotes}
                  onChange={(e) => setReturnNotes(e.target.value)}
                  placeholder="Explain thread gaps or dyer dye issues..."
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500 resize-none"
                />
              </div>

              {/* Warnings */}
              <div className="bg-[#F8FAFC] dark:bg-slate-950 p-3 rounded-2xl border border-brand-sand-100 text-[10px] leading-relaxed text-slate-500">
                💡 **Textile Return Note**: Weaves are audited upon pickup at our regional depot coordinates. Please retain the GOTS certified tag wraps.
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button"
                  onClick={() => setShowReturnModal(false)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-650 dark:text-slate-400 text-xs font-bold rounded-xl uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Write Review Modal form dialog */}
      {showReviewModal && reviewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm select-none animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-5 max-w-md w-full relative">
            <button onClick={() => setShowReviewModal(false)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-650" aria-label="Close review dialog">
              <X size={18} />
            </button>
            
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">Write Product Review</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Submit weaving quality feedback</p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              
              {/* Product Info description */}
              <div className="flex gap-3 items-center bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="w-10 h-12 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center border text-2xl shrink-0">
                  {reviewItem.img}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white text-xs truncate max-w-[240px]">{reviewItem.name}</h4>
                  <p className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">{reviewItem.brand}</p>
                </div>
              </div>

              {/* Star selector */}
              <div className="space-y-1.5 text-center">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest text-left">Weaving Rating</label>
                <div className="flex justify-center gap-1.5 py-2">
                  {[1, 2, 3, 4, 5].map(starNum => (
                    <button
                      key={starNum}
                      type="button"
                      onClick={() => setReviewRating(starNum)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star 
                        size={28} 
                        className={reviewRating >= starNum ? "text-brand-gold-500 fill-brand-gold-500" : "text-slate-300"} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment inputs */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Share weave comments</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Explain texture hand feel, color depth after wash, warp count density..."
                  rows={4}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow"
                >
                  Save Review
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
