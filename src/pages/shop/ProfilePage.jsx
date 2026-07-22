import React, { useState, useEffect, useMemo } from "react";
import { useStore } from "../../context/StoreContext";
import { ProductCard } from "../../components/shop/ProductCard";
import { Link, useNavigate } from "react-router-dom";
import { 
  User, Settings, Lock, CreditCard, Eye, EyeOff, 
  Trash2, ShieldCheck, Award, LogOut, KeyRound, CheckCircle2, AlertCircle 
} from "lucide-react";

export function ProfilePage() {
  const { user, isLoggedIn, logout, products, showToast } = useStore();
  const navigate = useNavigate();

  // Active Tab State
  const [activeTab, setActiveTab] = useState("profile");

  // Form States
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "ananya.rao@mail.com");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Saved Payments Mock State
  const [savedPayments, setSavedPayments] = useState([
    { id: "pay-1", type: "Card", label: "State Bank of India Debit Card", details: "•••• •••• •••• 5928", expiry: "08/29" },
    { id: "pay-2", type: "UPI", label: "Unified Payments Interface", details: "ananya.rao@okaxis" }
  ]);
  const [newUpi, setNewUpi] = useState("");

  // Sync state if user context updates
  useEffect(() => {
    if (user) {
      setName(user.name);
      if (user.email) setEmail(user.email);
    }
  }, [user]);

  // Redirect to sign in if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/auth");
    }
  }, [isLoggedIn, navigate]);

  // Retrieve recently viewed details
  const recentlyViewed = useMemo(() => {
    if (typeof window === "undefined" || !products) return [];
    try {
      const viewedIds = JSON.parse(localStorage.getItem("uj-recently-viewed") || "[]");
      return products.filter((p) => viewedIds.includes(p.id));
    } catch (e) {
      return [];
    }
  }, [products]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showToast("Please fill all profile inputs.", "error");
      return;
    }
    // Update local storage
    if (typeof window !== "undefined") {
      const updatedUser = { ...user, name, email };
      localStorage.setItem("uj-user-data", JSON.stringify(updatedUser));
      showToast("Profile settings updated successfully");
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast("Please fill all password fields.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast("New passwords do not match.", "error");
      return;
    }
    if (newPassword.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }
    showToast("Password updated successfully");
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleAddUPI = (e) => {
    e.preventDefault();
    if (!newUpi.trim() || !newUpi.includes("@")) {
      showToast("Please provide a valid UPI handle", "error");
      return;
    }
    setSavedPayments(prev => [
      ...prev,
      { id: Date.now().toString(), type: "UPI", label: "Unified Payments Interface", details: newUpi.trim() }
    ]);
    setNewUpi("");
    showToast("Saved new payment method");
  };

  const handleDeletePayment = (id) => {
    setSavedPayments(prev => prev.filter(p => p.id !== id));
    showToast("Payment method deleted");
  };

  if (!isLoggedIn) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 animate-fade-in select-none">
      {/* Profile Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500/10 rounded-full blur-[80px]" />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-brand-gold-500/10 border border-brand-gold-500/30 flex items-center justify-center text-brand-gold-500 text-3xl font-extrabold shadow-inner shrink-0">
              {user.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  {user.name}
                </h1>
                <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-brand-gold-500 text-slate-900">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Registered Email: {email}
              </p>
            </div>
          </div>
          
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="px-5 py-3 border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 text-xs font-bold uppercase tracking-wider rounded-2xl flex items-center gap-1.5 transition-all w-full sm:w-auto justify-center"
          >
            <LogOut size={13} /> Sign Out Session
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Navigation Sidebar Tabs */}
        <aside className="w-full lg:w-64 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-4 space-y-1.5 shrink-0 shadow-sm">
          {[
            { id: "profile", label: "My Profile", icon: User },
            { id: "settings", label: "Account Settings", icon: Settings },
            { id: "password", label: "Security & Credentials", icon: Lock },
            { id: "payments", label: "Saved Payments", icon: CreditCard },
            { id: "viewed", label: "Recently Viewed", icon: KeyRound }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all tracking-wide ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                <Icon size={15} className={isActive ? "text-brand-gold-500" : "text-slate-400"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Details Card Panel */}
        <div className="flex-1 w-full bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60">
                  Profile Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-semibold text-slate-650 dark:text-slate-350">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 block uppercase">Full Name</span>
                  <p className="text-slate-800 dark:text-slate-100 text-sm font-bold">{user.name}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 block uppercase">Account Type</span>
                  <p className="text-slate-800 dark:text-slate-100 text-sm font-bold">{user.role}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 block uppercase">Contact Email</span>
                  <p className="text-slate-800 dark:text-slate-100 text-sm font-bold">{email}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 block uppercase">Status / Tier</span>
                  <p className="text-slate-800 dark:text-slate-100 text-sm font-bold flex items-center gap-1">
                    <Award size={14} className="text-brand-gold-600" /> Premium Retail Customer
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-750/80 p-5 flex items-start gap-3">
                <ShieldCheck className="text-brand-gold-600 shrink-0" size={20} />
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-slate-850 dark:text-slate-100">GOTS & Silk Mark Protection</p>
                  <p className="text-slate-500 leading-relaxed font-medium">Your retail shopper profile entitles you to weaver cooperative traceability logs and Silk Mark certification labels on all purchased silk sarees.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60">
                  Update Account Settings
                </h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                    Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-extrabold transition-all uppercase tracking-wider shadow"
              >
                Save Details
              </button>
            </form>
          )}

          {activeTab === "password" && (
            <form onSubmit={handleChangePassword} className="space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60">
                  Change Password
                </h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                    Current Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full px-4 py-3 pr-12 bg-slate-50/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-4 text-slate-400"
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                    New Password
                  </label>
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450">
                    Confirm New Password
                  </label>
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-extrabold transition-all uppercase tracking-wider shadow"
              >
                Change Credentials
              </button>
            </form>
          )}

          {activeTab === "payments" && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60">
                  Saved Payment Methods
                </h3>
              </div>

              {/* Payments List */}
              <div className="space-y-3">
                {savedPayments.map((method) => (
                  <div
                    key={method.id}
                    className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-750 flex justify-between items-center text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-slate-500">
                        <CreditCard size={16} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-850 dark:text-slate-100">{method.label}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {method.details} {method.expiry && `• Expires ${method.expiry}`}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeletePayment(method.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add UPI Form */}
              <form onSubmit={handleAddUPI} className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex flex-col sm:flex-row gap-2 items-end">
                <div className="flex-1 space-y-1.5 w-full">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450 block">
                    Add UPI Handle
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. mobile@upi"
                    value={newUpi}
                    onChange={(e) => setNewUpi(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-extrabold uppercase tracking-wider shadow shrink-0 w-full sm:w-auto"
                >
                  Save Method
                </button>
              </form>
            </div>
          )}

          {activeTab === "viewed" && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-700/60">
                  Recently Viewed Fabrics
                </h3>
              </div>

              {recentlyViewed.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recentlyViewed.map((prd) => (
                    <div
                      key={prd.id}
                      className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 rounded-2xl flex gap-3 hover:shadow transition-shadow group"
                    >
                      <span className="text-4xl p-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shrink-0">
                        {prd.img}
                      </span>
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="text-[9px] text-brand-gold-600 font-extrabold uppercase tracking-wider block">
                          {prd.brand}
                        </p>
                        <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 truncate group-hover:text-brand-gold-600 transition-colors">
                          {prd.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          ₹{prd.price.toLocaleString("en-IN")}
                        </p>
                        <Link
                          to={`/product/${prd.id}`}
                          className="text-[10px] font-bold text-slate-900 dark:text-brand-gold-500 hover:underline block mt-1.5 uppercase tracking-wider"
                        >
                          View Parameters
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-550 dark:text-slate-450 leading-relaxed font-medium">
                  You haven't browsed any product parameters in this session yet. Explore the catalog to trace active loom schedules.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
