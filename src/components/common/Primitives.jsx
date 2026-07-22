import React from "react";
import {
  TrendingUp, TrendingDown, CheckCircle2, AlertTriangle, X, Package2
} from "lucide-react";

export const statusStyles = {
  Delivered: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800",
  Shipped: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800",
  Processing: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800",
  Pending: "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  Cancelled: "bg-rose-50 text-rose-600 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800",
  "Low Stock": "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800",
  "Out of Stock": "bg-rose-50 text-rose-600 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800",
  Refunded: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800",
  Rejected: "bg-rose-50 text-rose-600 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800",
  Expired: "bg-slate-100 text-slate-500 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700",
  Published: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800",
  Draft: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800",
  Paid: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800",
  VIP: "bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:ring-purple-800",
  Regular: "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  New: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800",
  "Return Requested": "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:ring-orange-800",
};

export function Badge({ status }) {
  const cls = statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset ${cls}`}>
      {status}
    </span>
  );
}

export function Card({ children, dark, className = "", noPad }) {
  return (
    <div
      className={`rounded-2xl border ${
        dark
          ? "bg-slate-800/80 border-slate-700/80 shadow-slate-950/20"
          : "bg-white/90 border-slate-200/80 shadow-slate-200/50"
      } backdrop-blur-md shadow-sm hover:shadow-md transition-all duration-300 ${noPad ? "" : "p-5"} ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Button({ children, variant = "primary", onClick, className = "", icon: Icon, size = "md", disabled }) {
  const base = "inline-flex items-center gap-1.5 font-semibold rounded-xl transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";
  const sizes = size === "sm" ? "px-3 py-1.5 text-xs" : size === "lg" ? "px-5 py-2.5 text-base" : "px-4 py-2 text-sm";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200 dark:shadow-none",
    emerald: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-200 dark:shadow-none",
    ghost: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700/60 dark:text-slate-200 dark:hover:bg-slate-700",
    outline: "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-900/60",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${sizes} ${variants[variant]} ${className}`}>
      {Icon && <Icon size={size === "sm" ? 14 : 16} />} {children}
    </button>
  );
}

export function KPICard({ icon: Icon, label, value, trend, trendUp, tint, dark }) {
  return (
    <Card dark={dark} className="relative overflow-hidden group">
      <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-10 ${tint}`} />
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl ${tint} bg-opacity-15 text-indigo-600 dark:text-indigo-400`}>
          <Icon size={20} />
        </div>
        {trend && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-bold ${trendUp ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500 dark:text-rose-400"}`}>
            {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />} {trend}
          </span>
        )}
      </div>
      <p className="mt-3 text-2xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">{value}</p>
      <p className="text-xs font-medium mt-1 text-slate-500 dark:text-slate-400">{label}</p>
    </Card>
  );
}

export function Table({ headers, children }) {
  return (
    <div className="overflow-x-auto -mx-5">
      <table className="w-full text-sm min-w-[720px]">
        <thead>
          <tr className="border-b border-slate-200/80 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-800/50">
            {headers.map((h) => (
              <th key={h} className="text-left font-bold px-5 py-3 text-xs uppercase tracking-wider text-slate-400 dark:text-slate-400">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">{children}</tbody>
      </table>
    </div>
  );
}

export function Row({ children, onClick, className = "" }) {
  return (
    <tr
      onClick={onClick}
      className={`transition-colors border-b border-slate-100 last:border-0 dark:border-slate-700/40 hover:bg-slate-50/80 dark:hover:bg-slate-700/30 ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </tr>
  );
}

export function Td({ children, className = "" }) {
  return <td className={`px-5 py-3.5 text-slate-600 dark:text-slate-300 ${className}`}>{children}</td>;
}

export function EmptyState({ icon: Icon = Package2, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="p-4 rounded-2xl mb-3 bg-slate-100 dark:bg-slate-700/50 text-slate-400">
        <Icon size={28} />
      </div>
      <p className="font-bold text-slate-700 dark:text-slate-200">{title}</p>
      <p className="text-xs mt-1 text-slate-400 dark:text-slate-500">{subtitle}</p>
    </div>
  );
}

export function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      <div className="flex items-center gap-2.5 bg-slate-900 dark:bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 dark:border-emerald-500">
        <CheckCircle2 size={18} className="text-emerald-400 dark:text-white" />
        <span className="text-sm font-semibold">{message}</span>
        <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, title, body, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-sm rounded-2xl p-6 shadow-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-500">
            <AlertTriangle size={20} />
          </div>
          <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">{title}</h4>
        </div>
        <p className="text-sm mb-5 text-slate-500 dark:text-slate-400 leading-relaxed">{body}</p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Confirm Delete</Button>
        </div>
      </div>
    </div>
  );
}

export function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Drawer({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md h-full p-6 overflow-y-auto shadow-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-l border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100 dark:border-slate-700">
          <h3 className="font-bold text-lg">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function RenderImageOrEmoji({ src, alt = "image", className = "" }) {
  if (src && (src.endsWith('.png') || src.startsWith('/') || src.endsWith('.jpg') || src.endsWith('.jpeg') || src.endsWith('.webp'))) {
    return <img src={src} alt={alt} className={`${className} object-contain`} />;
  }
  return <span className="select-none">{src}</span>;
}
