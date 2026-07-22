import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { Lock, User, Eye, EyeOff, ShieldAlert, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export function AdminLoginPage() {
  const { loginAdmin } = useStore();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Minor delay to simulate authenticating
    setTimeout(() => {
      const success = loginAdmin(username, password);
      setLoading(false);
      if (success) {
        navigate("/admin");
      } else {
        setError("Invalid admin username/email or password.");
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[32px] border border-slate-200/60 dark:border-slate-800/80 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -right-16 -top-16 w-36 h-36 bg-brand-gold-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-36 h-36 bg-brand-navy-950/10 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center space-y-2">
          {/* Logo Icon */}
          <div className="mx-auto w-12 h-12 rounded-2xl bg-brand-navy-900 text-brand-gold-500 flex items-center justify-center shadow-lg border border-brand-navy-800">
            <ShieldAlert size={24} />
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
            Admin Portal
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            Please log in with your credentials to access the console.
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 rounded-2xl text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-2">
            <ShieldAlert size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* Username/Email Input */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Admin Username or Email
              </label>
              <div className="relative flex items-center">
                <User size={16} className="absolute left-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  required
                  placeholder="admin or email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50/50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 dark:focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Password
                </label>
              </div>
              <div className="relative flex items-center">
                <Lock size={16} className="absolute left-4 text-slate-400 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-12 py-3 bg-slate-50/50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold outline-none focus:border-brand-gold-500 dark:focus:border-brand-gold-500 transition-colors text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-brand-navy-900 hover:bg-brand-navy-800 active:scale-[0.99] text-white rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 uppercase tracking-wider shadow-lg shadow-slate-900/10 dark:shadow-none disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Log In to Console"}
          </button>
        </form>

        <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex justify-center">
          <Link
            to="/"
            className="text-[11px] font-bold text-slate-400 hover:text-brand-gold-600 dark:hover:text-brand-gold-500 flex items-center gap-1.5 transition-colors uppercase tracking-widest"
          >
            <ArrowLeft size={12} /> Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
