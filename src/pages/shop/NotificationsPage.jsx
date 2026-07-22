import React, { useState, useMemo } from "react";
import { useStore } from "../../context/StoreContext";
import { 
  Bell, Tag, Truck, Heart, ShieldCheck, Mail, CheckCheck, 
  Trash2, ChevronRight, Inbox, Info, ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";

export function NotificationsPage() {
  const { 
    notifications, 
    markAsRead, 
    markAllNotificationsAsRead, 
    unreadNotificationsCount 
  } = useStore();

  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'unread' | 'orders' | 'offers'

  // Map categories to visual icons
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Order Updates":
        return <ShieldCheck className="text-brand-green-950 dark:text-brand-gold-500" size={18} />;
      case "Offers":
        return <Tag className="text-emerald-600 dark:text-emerald-400" size={18} />;
      case "Delivery Alerts":
        return <Truck className="text-blue-600 dark:text-blue-400" size={18} />;
      case "Wishlist Price Drops":
        return <Heart className="text-rose-600 dark:text-rose-400 fill-rose-50" size={18} />;
      case "System Announcements":
      default:
        return <Bell className="text-amber-600 dark:text-amber-400" size={18} />;
    }
  };

  // Map category to color badges
  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "Order Updates":
        return "bg-brand-green-950/10 text-brand-green-950 dark:bg-brand-gold-500/10 dark:text-brand-gold-500";
      case "Offers":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400";
      case "Delivery Alerts":
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400";
      case "Wishlist Price Drops":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400";
      case "System Announcements":
      default:
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400";
    }
  };

  // Filtered Notifications
  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      if (activeTab === "unread") {
        return !n.read;
      }
      if (activeTab === "orders") {
        return n.category === "Order Updates" || n.category === "Delivery Alerts";
      }
      if (activeTab === "offers") {
        return n.category === "Offers" || n.category === "Wishlist Price Drops";
      }
      return true;
    });
  }, [notifications, activeTab]);

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* Back button */}
      <Link 
        to="/shop" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-455 hover:text-slate-700 dark:hover:text-slate-200 uppercase tracking-widest"
      >
        <ArrowLeft size={14} /> Back to Catalog
      </Link>

      {/* Page Header */}
      <div className="bg-brand-green-950 text-white rounded-3xl p-6 sm:p-10 border border-[#1E293B] shadow-xl relative overflow-hidden select-none">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block mb-1">Stay updated with looms</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">Notification Center</h1>
            <p className="text-xs text-white/65 mt-2 max-w-lg leading-relaxed font-medium">
              Check delivery statuses, promotional voucher campaigns, wishlist price decreases, and scheduled maintenance announcements.
            </p>
          </div>

          {unreadNotificationsCount > 0 && (
            <button
              onClick={markAllNotificationsAsRead}
              className="px-4.5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-all select-none uppercase tracking-wider shrink-0"
            >
              <CheckCheck size={14} /> Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Tabs segment */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-brand-sand-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center select-none font-semibold text-xs text-slate-500">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", label: "All Alerts" },
            { id: "unread", label: `Unread (${unreadNotificationsCount})` },
            { id: "orders", label: "Order Log" },
            { id: "offers", label: "Promotions" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl border text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? "bg-brand-green-950 border-brand-green-950 text-white dark:ring-2 dark:ring-brand-gold-500"
                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-750 text-slate-500 hover:bg-slate-100/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
          Showing {filteredNotifications.length} items
        </span>
      </div>

      {/* Notification items list container */}
      <div className="bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 overflow-hidden shadow-sm divide-y divide-slate-100 dark:divide-slate-800">
        
        {filteredNotifications.length === 0 ? (
          <div className="py-20 text-center select-none max-w-sm mx-auto space-y-3">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 rounded-full w-fit mx-auto">
              <Inbox size={32} />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-slate-800 dark:text-slate-100">All caught up!</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed font-medium">No alerts matches this filter block. We will loom notifications here as soon as they dispatch.</p>
            </div>
          </div>
        ) : (
          filteredNotifications.map(item => (
            <div
              key={item.id}
              onClick={() => markAsRead(item.id)}
              className={`p-5 flex gap-4 items-start transition-all cursor-pointer select-none ${
                !item.read 
                  ? "bg-brand-green-950/[0.02] dark:bg-brand-gold-500/[0.02] border-l-4 border-l-brand-green-950 dark:border-l-brand-gold-500 pl-4" 
                  : "hover:bg-slate-50/50 dark:hover:bg-slate-900/50 border-l-4 border-l-transparent pl-4"
              }`}
            >
              {/* Category Icon container */}
              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-750 shrink-0">
                {getCategoryIcon(item.category)}
              </div>

              {/* Text specifications */}
              <div className="flex-1 min-w-0 font-semibold text-xs leading-normal">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[8px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-lg ${getCategoryBadgeClass(item.category)}`}>
                        {item.category}
                      </span>
                      {!item.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-500 animate-ping shrink-0" />
                      )}
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm mt-1">{item.title}</h4>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono tracking-widest shrink-0">{item.date}</span>
                </div>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>

              <ChevronRight size={16} className="text-slate-400 shrink-0 self-center" />

            </div>
          ))
        )}

      </div>

    </div>
  );
}
