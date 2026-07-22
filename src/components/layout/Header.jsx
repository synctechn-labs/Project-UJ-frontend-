import React, { useState } from "react";
import {
  Search, Bell, Sun, Moon, Menu, ChevronDown, CheckCircle2,
  AlertTriangle, ShoppingCart, RotateCcw, Store, Sparkles
} from "lucide-react";

export function Header({ dark, setDark, mobileOpen, setMobileOpen, notify }) {
  const [showNotifs, setShowNotifs] = useState(false);
  const [store, setStore] = useState("UNGAL JAULEE Heritage (Main)");

  const notifications = [
    { id: 1, icon: AlertTriangle, text: "5 products low on stock in Chennai WH-1", tint: "text-amber-500 bg-amber-50 dark:bg-amber-950/50", time: "10m ago" },
    { id: 2, icon: ShoppingCart, text: "New bulk order #TX10248 received (₹6,299)", tint: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/50", time: "45m ago" },
    { id: 3, icon: RotateCcw, text: "Return request RT-3391 awaiting approval", tint: "text-rose-500 bg-rose-50 dark:bg-rose-950/50", time: "2h ago" },
    { id: 4, icon: CheckCircle2, text: "GST Invoice #INV-2026-0891 generated", tint: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50", time: "5h ago" },
  ];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8 py-3.5 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu size={20} />
        </button>

        {/* Global Search */}
        <div className="relative hidden sm:flex items-center w-64 md:w-80">
          <Search size={16} className="absolute left-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search products, orders, SKUs... (Ctrl+K)"
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-indigo-500 dark:focus:border-indigo-500 outline-none text-slate-700 dark:text-slate-200 placeholder:text-slate-400 transition-all"
          />
        </div>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Store Selector */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <Store size={14} className="text-indigo-600 dark:text-indigo-400" />
          <span>{store}</span>
          <ChevronDown size={13} className="text-slate-400" />
        </div>

        {/* AI Assistant Banner */}
        <button
          onClick={() => notify("UNGAL JAULEE AI Analytics Assistant ready!")}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-sm hover:opacity-90 transition-opacity"
        >
          <Sparkles size={13} />
          <span>UNGAL JAULEE AI</span>
        </button>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 transition-colors"
          title="Toggle Theme"
        >
          {dark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl p-4 z-50 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700 mb-3">
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Notifications</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">4 New</span>
              </div>
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div key={n.id} className="flex items-start gap-2.5 text-xs">
                    <div className={`p-2 rounded-lg ${n.tint}`}>
                      <n.icon size={13} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-700 dark:text-slate-200">{n.text}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setShowNotifs(false); notify("All notifications marked as read"); }}
                className="w-full mt-4 py-2 text-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Mark all as read
              </button>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
            PS
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold leading-tight text-slate-800 dark:text-slate-100">Priya Sarath</p>
            <p className="text-[10px] text-slate-400 leading-tight">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
