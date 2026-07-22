import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { RECENT_ORDERS, PRODUCTS } from "../../data/mockData";
import { useStore } from "../../context/StoreContext";
import { 
  ArrowLeft, Truck, PackageCheck, AlertCircle, FileDown, 
  Calendar, CreditCard, RotateCcw, CheckCircle2, ChevronRight, HelpCircle
} from "lucide-react";
import { RenderImageOrEmoji } from "../../components/common/Primitives";

export function OrderDetailPage() {
  const { id } = useParams();
  const { showToast } = useStore();

  // Find order matching ID (handling hash prefixes)
  const order = useMemo(() => {
    const formattedId = id.startsWith("#") ? id : `#${id}`;
    return RECENT_ORDERS.find((o) => o.id === formattedId) || RECENT_ORDERS[0];
  }, [id]);

  const [orderStatus, setOrderStatus] = useState(order?.status || "Processing");
  const [returnSubmitted, setReturnSubmitted] = useState(false);
  const [returnReason, setReturnReason] = useState("Size Issue (Too Large)");
  const [returnDesc, setReturnDesc] = useState("");
  const [downloading, setDownloading] = useState(false);

  // Generate mock items for the order based on quantity & total amount
  const orderItems = useMemo(() => {
    if (!order) return [];
    
    // Choose products matching category/prices roughly
    const itemsCount = order.items || 1;
    const baseProduct = PRODUCTS.find(p => p.id === "PRD-1001") || PRODUCTS[0];
    const secondProduct = PRODUCTS.find(p => p.id === "PRD-1002") || PRODUCTS[0];
    
    const list = [];
    list.push({
      product: baseProduct,
      quantity: 1,
      price: Math.round(order.amount / itemsCount),
      customSpecs: { GSM: 110, Count: "80s Handloom" }
    });

    if (itemsCount > 1) {
      list.push({
        product: secondProduct,
        quantity: itemsCount - 1,
        price: Math.round(order.amount / itemsCount),
        customSpecs: { GSM: 140, Count: "40s Single Count" }
      });
    }

    return list;
  }, [order]);

  const handleDownloadInvoice = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      showToast(`Invoice_${order.id.replace('#', '')}.pdf downloaded successfully.`);
    }, 1200);
  };

  const handleReturnSubmit = (e) => {
    e.preventDefault();
    setOrderStatus("Return Requested");
    setReturnSubmitted(true);
    showToast("Return & Refund Request submitted successfully.");
  };

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center select-none animate-fade-in">
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full mb-4 text-slate-500 border border-slate-100 dark:border-slate-800">
          <AlertCircle size={32} />
        </div>
        <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-slate-100">Order Not Found</h3>
        <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 max-w-[280px] leading-relaxed">
          The requested transaction tracking ID is invalid.
        </p>
        <Link
          to="/orders"
          className="mt-6 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
        >
          <ArrowLeft size={14} /> Back to History
        </Link>
      </div>
    );
  }

  // Visual status steps mapping
  const statusSteps = [
    { label: "Pending", desc: "Order details received." },
    { label: "Processing", desc: "Loom schedule threads loaded." },
    { label: "Shipped", desc: "AWB dispatched from hub." },
    { label: "Delivered", desc: "Cargo arrived at destination." }
  ];

  const getStepIndex = (status) => {
    if (status === "Pending") return 0;
    if (status === "Processing") return 1;
    if (status === "Shipped") return 2;
    if (status === "Delivered") return 3;
    return 3; // Fallback / Return request states
  };

  const currentStep = getStepIndex(orderStatus);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 animate-fade-in select-none">
      {/* Navigation Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        <Link to="/" className="hover:text-slate-700 dark:hover:text-slate-300">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link to="/orders" className="hover:text-slate-700 dark:hover:text-slate-300">
          Orders
        </Link>
        <ChevronRight size={12} />
        <span className="text-brand-gold-600 dark:text-brand-gold-500 font-extrabold">{order.id}</span>
      </nav>

      {/* Header Info */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <p className="text-[10px] text-slate-400 font-extrabold uppercase">Transaction Details</p>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl font-extrabold text-slate-800 dark:text-slate-100">
              Order {order.id}
            </h1>
            <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
              orderStatus === "Delivered" ? "bg-emerald-550/10 text-emerald-600" :
              orderStatus === "Cancelled" ? "bg-rose-500/10 text-rose-500" :
              "bg-brand-gold-500/10 text-brand-gold-600 dark:text-brand-gold-500"
            }`}>
              {orderStatus}
            </span>
          </div>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <Calendar size={13} /> Placed on {order.date}
          </p>
        </div>

        <button
          onClick={handleDownloadInvoice}
          disabled={downloading}
          className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-2xl flex items-center gap-1.5 transition-all shadow w-full md:w-auto justify-center disabled:opacity-50"
        >
          <FileDown size={14} /> {downloading ? "Generating PDF..." : "Download Invoice"}
        </button>
      </div>

      {/* Delivery Tracking Timeline */}
      {orderStatus !== "Cancelled" && orderStatus !== "Return Requested" && (
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="font-serif text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60 flex items-center gap-2">
            <Truck size={18} className="text-slate-450" /> Delivery Progress
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
            {statusSteps.map((step, idx) => {
              const completed = currentStep >= idx;
              const active = currentStep === idx;
              return (
                <div key={idx} className="flex gap-3 md:flex-col items-start relative select-none">
                  {/* Connecting line */}
                  {idx < 3 && (
                    <div className="hidden md:block absolute left-8 top-4 w-full h-[2px] bg-slate-100 dark:bg-slate-700 -z-10" />
                  )}
                  
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs shrink-0 ${
                    completed ? "bg-brand-gold-500 border-brand-gold-500 text-slate-900" :
                    "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400"
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className={`font-bold text-xs ${active ? "text-slate-900 dark:text-slate-100 font-extrabold" : "text-slate-550 dark:text-slate-400"}`}>
                      {step.label}
                    </h5>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Order Items & Breakdown */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-serif text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60">
          Order Items
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
          {orderItems.map((item, idx) => (
            <div key={idx} className="py-4 flex gap-4 text-xs font-semibold text-slate-650 dark:text-slate-350 first:pt-0 last:pb-0">
              <span className="text-4xl p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 shrink-0 w-16 h-16 flex items-center justify-center overflow-hidden">
                <RenderImageOrEmoji src={item.product.img} alt={item.product.name} className="w-12 h-12 object-contain" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] text-brand-gold-600 font-extrabold uppercase tracking-wider">
                  {item.product.brand}
                </p>
                <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 truncate text-sm">
                  {item.product.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-bold uppercase tracking-wider">
                  GSM: {item.customSpecs.GSM} • Weave: {item.customSpecs.Count}
                </p>
                <p className="text-[10px] text-slate-400 mt-1">
                  Qty: {item.quantity} • Rate: ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing breakdown */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-500 space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="text-slate-750 dark:text-slate-300">₹{order.amount.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span className="text-emerald-600 uppercase tracking-widest font-extrabold text-[10px]">Free</span>
          </div>
          <div className="flex justify-between font-bold text-slate-800 dark:text-slate-100 text-sm border-t border-slate-100 dark:border-slate-700/60 pt-2.5">
            <span className="font-serif">Order Total</span>
            <span className="font-mono text-brand-gold-600">₹{order.amount.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      {/* Return Request Request Panel */}
      {orderStatus === "Delivered" && !returnSubmitted && (
        <div className="bg-slate-50 dark:bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-200/80 dark:border-slate-750 flex items-center gap-1.5">
            <RotateCcw size={18} className="text-slate-450" /> Return or Exchange Items
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            If you are not satisfied with the handloom thread quality or weight, submit a return request below within 7 days of delivery.
          </p>

          <form onSubmit={handleReturnSubmit} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                Reason for Return
              </label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-700 dark:text-slate-350"
              >
                <option>Size Issue (Too Large)</option>
                <option>Size Issue (Too Small)</option>
                <option>Damaged Fabric / Weave tear</option>
                <option>Wrong Color / Accent Shipped</option>
                <option>Others</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                Additional Comments
              </label>
              <textarea
                rows={3}
                placeholder="Explain the thread count or fabric issue..."
                value={returnDesc}
                onChange={(e) => setReturnDesc(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-700 dark:text-slate-350 placeholder-slate-400"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-extrabold uppercase tracking-wider shadow"
            >
              Submit Request
            </button>
          </form>
        </div>
      )}

      {/* Return Request Completed State */}
      {orderStatus === "Return Requested" && (
        <div className="p-5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250/20 dark:border-emerald-900/40 rounded-3xl flex items-start gap-3 select-none">
          <CheckCircle2 className="text-emerald-600 shrink-0" size={20} />
          <div className="space-y-1 text-xs">
            <p className="font-bold text-emerald-800 dark:text-emerald-400">Return Request Under Verification</p>
            <p className="text-slate-500 leading-relaxed font-medium">We have received your return request details. A loom coordinator will contact you shortly to coordinate return cargo dispatch details.</p>
          </div>
        </div>
      )}
    </div>
  );
}
