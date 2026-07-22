import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, Lock, User, Building, FileText, CheckCircle2, AlertTriangle, 
  ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck, Sparkles, LogIn,
  KeyRound, Clock, MessageSquareShare, Chrome
} from "lucide-react";

export function AuthPage() {
  const { loginUser, registerUser, isLoggedIn, showToast } = useStore();
  const navigate = useNavigate();

  // If already logged in, redirect to home page immediately
  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  // Auth States: 'login' | 'register' | 'forgot' | 'reset' | 'otp' | 'verify-email'
  const [authState, setAuthState] = useState("login");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Register states
  const [regMode, setRegMode] = useState("B2C"); // 'B2C' or 'B2B'
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [gstin, setGstin] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // OTP states
  const [otpCode, setOtpCode] = useState(["", "", "", "", "", ""]);
  const [otpTimer, setOtpTimer] = useState(59);

  // Password reset states
  const [newPassword, setNewPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);

  // OTP Timer Countdown Effect
  useEffect(() => {
    let interval;
    if (authState === "otp" && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [authState, otpTimer]);

  // Handle password strength calculation
  useEffect(() => {
    let score = 0;
    if (newPassword.length > 5) score++;
    if (/[A-Z]/.test(newPassword)) score++;
    if (/[0-9]/.test(newPassword)) score++;
    if (/[^A-Za-z0-9]/.test(newPassword)) score++;
    setPasswordStrength(score);
  }, [newPassword]);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!email || !password) {
      setErrorMsg("Please enter both email and password.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      try {
        loginUser(email, password);
        navigate("/");
      } catch (err) {
        setErrorMsg("Failed to authenticate. Please check your credentials.");
      }
    }, 1500); // Simulate network latency
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!name || !email || !password || !confirmPassword) {
      setErrorMsg("All fields are required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    if (regMode === "B2B") {
      if (!businessName) {
        setErrorMsg("Company Business Name is required for wholesale verification.");
        return;
      }
      if (!gstin || gstin.length < 15) {
        setErrorMsg("Please enter a valid 15-character GSTIN code.");
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      
      // Navigate to OTP verification instead of instant login to show the flow
      setSuccessMsg("Registration initiated. We have sent an OTP code to your registered email.");
      setAuthState("otp");
      setOtpTimer(59);
    }, 1500);
  };

  const handleForgot = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!email) {
      setErrorMsg("Please enter your registered email address.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg("We've sent password reset instructions to " + email);
      setAuthState("verify-email");
    }, 1200);
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    setErrorMsg("");
    
    const code = otpCode.join("");
    if (code.length < 6) {
      setErrorMsg("Please enter the full 6-digit verification code.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Completes registration
      if (name) {
        registerUser({
          mode: regMode,
          name,
          email,
          businessName: regMode === "B2B" ? businessName : null,
          gstin: regMode === "B2B" ? gstin : null
        });
      } else {
        // Came from password forgot flow
        setAuthState("reset");
      }
    }, 1200);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (newPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (passwordStrength < 3) {
      setErrorMsg("Please choose a stronger password matching requirements.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast("Password updated successfully. Please log in.");
      setAuthState("login");
      setEmail("");
      setPassword("");
    }, 1500);
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtpCode([...otpCode.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input automatically
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    enter: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.25 } }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-6 sm:py-12">
      <div className="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-100 dark:border-slate-800 shadow-2xl flex flex-col lg:flex-row min-h-[600px] transition-all duration-300">
        
        {/* Left Panel: Aesthetic textile showcase (Desktop only) */}
        <div className="hidden lg:flex w-1/2 bg-brand-green-950 text-white p-12 flex-col justify-between relative overflow-hidden select-none">
          {/* Radial grid decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
          <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-brand-gold-500/10 rounded-full blur-[80px]" />
          
          <div className="z-10">
            <span className="font-serif text-2xl font-bold tracking-widest text-brand-gold-500 uppercase leading-none block">
              Ungal Jaulee
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-white/70 mt-1 block">
              Heritage Weaves
            </span>
          </div>

          <div className="z-10 space-y-4 my-auto">
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-white leading-tight">
              A legacy of looms,<br />
              <span className="text-brand-gold-500 italic">trusted by industry</span>
            </h2>
            <p className="text-xs text-white/65 leading-relaxed max-w-sm">
              Register a retail shopper account for seamless home textile buying, or unlock wholesale rates, GSM customization, and credit invoicing with a verified B2B trade account.
            </p>
          </div>

          <div className="z-10 space-y-4 pt-6 border-t border-[#1E293B]">
            <div className="flex gap-3 items-center">
              <ShieldCheck className="text-brand-gold-500 shrink-0" size={18} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">100% Handloom Certified origin</span>
            </div>
            <div className="flex gap-3 items-center">
              <Sparkles className="text-brand-gold-500 shrink-0" size={18} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">Custom Weave & Dye Consultation</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Interactive dynamic form portal */}
        <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            
            {/* LOGIN STATE */}
            {authState === "login" && (
              <motion.div
                key="login"
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100">Welcome Back</h3>
                  <p className="text-xs text-slate-400 mt-1">Please sign in to access your dashboard and shopping catalog.</p>
                </div>

                {errorMsg && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  {/* Email Address */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Registered Email</label>
                    <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-3 focus-within:border-brand-gold-500 transition-colors">
                      <Mail size={16} className="text-slate-400 mr-2.5" />
                      <input 
                        type="email" 
                        placeholder="buyer@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Password</label>
                      <button 
                        type="button" 
                        onClick={() => setAuthState("forgot")}
                        className="text-[10px] font-bold text-brand-gold-600 dark:text-brand-gold-500 hover:underline uppercase tracking-wider"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-3 focus-within:border-brand-gold-500 transition-colors">
                      <Lock size={16} className="text-slate-400 mr-2.5" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white mr-2"
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  {/* Remember and Check */}
                  <div className="flex justify-between items-center pt-1.5">
                    <label className="flex items-center gap-2 select-none cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-slate-300 dark:border-slate-800 accent-brand-green-950 w-4 h-4"
                      />
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Keep me signed in</span>
                    </label>
                  </div>

                  {/* Tip banner for B2B testing */}
                  <div className="bg-[#F8FAFC] dark:bg-slate-800/40 border border-brand-sand-100 dark:border-slate-800 p-3 rounded-2xl text-[10px] text-slate-500 font-medium">
                    💡 **Wholesale Demo Note**: Enter an email containing **"wholesale"** or **"b2b"** (e.g. `wholesale@store.com`) to sign in instantly with a bulk verified buyer account.
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-brand-green-950/20 active:scale-[0.98] disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <LogIn size={14} />
                        <span>Sign In</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Social Login Divider */}
                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-brand-sand-100 dark:border-slate-800" />
                  </div>
                  <span className="relative bg-white dark:bg-slate-900 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Or login with</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 flex justify-center items-center gap-2 transition-all">
                    <Chrome size={14} /> Google
                  </button>
                  <button className="py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 flex justify-center items-center gap-2 transition-all">
                    <span></span> Apple ID
                  </button>
                </div>

                <p className="text-center text-xs text-slate-500 font-semibold">
                  Don't have an account?{" "}
                  <button 
                    onClick={() => setAuthState("register")} 
                    className="text-brand-gold-600 dark:text-brand-gold-500 font-bold hover:underline"
                  >
                    Create Account
                  </button>
                </p>
              </motion.div>
            )}

            {/* REGISTER STATE */}
            {authState === "register" && (
              <motion.div
                key="register"
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="space-y-5"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100">Create Account</h3>
                  <p className="text-xs text-slate-400 mt-1">Join Ungal Jaulee to explore fine textiles and manage orders.</p>
                </div>

                {/* Account Type Selector Tabs */}
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl select-none">
                  <button 
                    type="button"
                    onClick={() => setRegMode("B2C")}
                    className={`flex-1 text-center py-2 text-[10px] font-bold tracking-wider rounded-xl uppercase transition-all ${
                      regMode === "B2C" 
                        ? "bg-white dark:bg-brand-green-950 text-brand-green-950 dark:text-brand-gold-500 shadow" 
                        : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    Retail Customer
                  </button>
                  <button 
                    type="button"
                    onClick={() => setRegMode("B2B")}
                    className={`flex-1 text-center py-2 text-[10px] font-bold tracking-wider rounded-xl uppercase transition-all ${
                      regMode === "B2B" 
                        ? "bg-white dark:bg-brand-green-950 text-white dark:text-brand-gold-500 shadow" 
                        : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    Wholesale B2B Partner
                  </button>
                </div>

                {errorMsg && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleRegister} className="space-y-3.5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Full Name</label>
                    <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-brand-gold-500 transition-colors">
                      <User size={15} className="text-slate-400 mr-2" />
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email Address</label>
                    <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-brand-gold-500 transition-colors">
                      <Mail size={15} className="text-slate-400 mr-2" />
                      <input 
                        type="email" 
                        placeholder="john@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Conditional B2B Trade fields */}
                  {regMode === "B2B" && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="space-y-3.5"
                    >
                      {/* Business Name */}
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Registered Business Name</label>
                        <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-brand-gold-500 transition-colors">
                          <Building size={15} className="text-slate-400 mr-2" />
                          <input 
                            type="text" 
                            placeholder="Verma Textiles & Co."
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                          />
                        </div>
                      </div>

                      {/* GSTIN */}
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">15-Digit GSTIN Code</label>
                        <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-brand-gold-500 transition-colors">
                          <FileText size={15} className="text-slate-400 mr-2" />
                          <input 
                            type="text" 
                            placeholder="27AAACV4120H1Z5"
                            value={gstin}
                            onChange={(e) => setGstin(e.target.value)}
                            className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white font-mono uppercase"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Password & Confirm */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Password</label>
                      <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-brand-gold-500 transition-colors">
                        <Lock size={15} className="text-slate-400 mr-2" />
                        <input 
                          type="password" 
                          placeholder="••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Confirm Password</label>
                      <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-brand-gold-500 transition-colors">
                        <Lock size={15} className="text-slate-400 mr-2" />
                        <input 
                          type="password" 
                          placeholder="••••••"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-lg active:scale-[0.98] disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Continue Registration</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center text-xs text-slate-500 font-semibold">
                  Already have an account?{" "}
                  <button 
                    onClick={() => setAuthState("login")} 
                    className="text-brand-gold-600 dark:text-brand-gold-500 font-bold hover:underline"
                  >
                    Login
                  </button>
                </p>
              </motion.div>
            )}

            {/* FORGOT PASSWORD STATE */}
            {authState === "forgot" && (
              <motion.div
                key="forgot"
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="space-y-6"
              >
                <button 
                  onClick={() => setAuthState("login")}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-slate-700 uppercase tracking-wider"
                >
                  <ArrowLeft size={12} /> Back to Sign In
                </button>

                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <KeyRound size={22} className="text-brand-gold-500" /> Reset Password
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Provide your email address, and we'll forward instructions to verify your identity.</p>
                </div>

                {errorMsg && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleForgot} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Registered Email</label>
                    <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-3 focus-within:border-brand-gold-500 transition-colors">
                      <Mail size={16} className="text-slate-400 mr-2.5" />
                      <input 
                        type="email" 
                        placeholder="buyer@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-lg active:scale-[0.98] disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span>Request Verification Code</span>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* OTP VERIFICATION STATE */}
            {authState === "otp" && (
              <motion.div
                key="otp"
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Clock size={22} className="text-brand-gold-500" /> Verify OTP
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">We've dispatched a 6-digit confirmation key to <strong>{email}</strong>.</p>
                </div>

                {errorMsg && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-3 rounded-2xl flex items-start gap-2.5 text-xs border border-emerald-200 dark:border-emerald-900">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                <form onSubmit={handleOtpVerify} className="space-y-6">
                  {/* OTP Code Blocks */}
                  <div className="flex justify-between gap-2.5">
                    {otpCode.map((data, index) => (
                      <input
                        key={index}
                        type="text"
                        name="otp"
                        maxLength="1"
                        value={data}
                        onChange={(e) => handleOtpChange(e.target, index)}
                        onFocus={(e) => e.target.select()}
                        className="w-12 h-12 bg-slate-50 dark:bg-slate-900 border border-brand-sand-200 dark:border-slate-800 rounded-2xl text-center text-sm font-extrabold focus:border-brand-gold-500 outline-none transition-colors text-slate-800 dark:text-white"
                      />
                    ))}
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-lg active:scale-[0.98] disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span>Complete Verification</span>
                    )}
                  </button>

                  <div className="text-center text-xs font-semibold text-slate-500">
                    {otpTimer > 0 ? (
                      <span>Resend code in <strong className="font-mono text-brand-gold-600 dark:text-brand-gold-500">{otpTimer}s</strong></span>
                    ) : (
                      <button 
                        type="button" 
                        onClick={() => {
                          setOtpTimer(59);
                          setSuccessMsg("A new verification code has been dispatched.");
                        }} 
                        className="text-brand-gold-600 dark:text-brand-gold-500 font-bold hover:underline"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>
                </form>
              </motion.div>
            )}

            {/* RESET PASSWORD STATE */}
            {authState === "reset" && (
              <motion.div
                key="reset"
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100">Configure New Password</h3>
                  <p className="text-xs text-slate-400 mt-1">Please enter a robust password to update your account access credentials.</p>
                </div>

                {errorMsg && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 p-3 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-200 dark:border-rose-900">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleResetPassword} className="space-y-4">
                  {/* New Password */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">New Password</label>
                    <div className="relative flex items-center border border-brand-sand-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900 px-3.5 py-3 focus-within:border-brand-gold-500 transition-colors">
                      <Lock size={16} className="text-slate-400 mr-2.5" />
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full text-xs font-semibold bg-transparent border-0 outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Password Strength Indicator */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span>Password Strength</span>
                      <span className={
                        passwordStrength === 4 ? "text-emerald-500" :
                        passwordStrength === 3 ? "text-blue-500" :
                        passwordStrength === 2 ? "text-amber-500" : "text-rose-500"
                      }>
                        {passwordStrength === 4 ? "Very Strong" :
                         passwordStrength === 3 ? "Strong" :
                         passwordStrength === 2 ? "Fair" : "Weak"}
                      </span>
                    </div>
                    <div className="flex gap-1 h-1.5 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className={`h-full transition-all duration-300 rounded ${
                        passwordStrength >= 1 ? "bg-rose-500 w-1/4" : "w-0"
                      }`} />
                      <div className={`h-full transition-all duration-300 rounded ${
                        passwordStrength >= 2 ? "bg-amber-500 w-1/4" : "w-0"
                      }`} />
                      <div className={`h-full transition-all duration-300 rounded ${
                        passwordStrength >= 3 ? "bg-blue-500 w-1/4" : "w-0"
                      }`} />
                      <div className={`h-full transition-all duration-300 rounded ${
                        passwordStrength >= 4 ? "bg-emerald-500 w-1/4" : "w-0"
                      }`} />
                    </div>
                    <p className="text-[9px] text-slate-400 leading-relaxed font-semibold uppercase tracking-wider">
                      Require at least 6 characters, uppercase, numbers, and symbols.
                    </p>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-lg active:scale-[0.98] disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span>Update Password</span>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* EMAIL VERIFICATION / SUCCESS NOTICE */}
            {authState === "verify-email" && (
              <motion.div
                key="verify-email"
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                className="space-y-6 text-center py-6"
              >
                <div className="p-4 bg-[#F8FAFC] dark:bg-slate-800 text-brand-green-950 dark:text-brand-gold-500 rounded-full w-16 h-16 mx-auto flex items-center justify-center border border-brand-sand-100 dark:border-slate-700 shadow-sm">
                  <Mail size={28} />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100">Verification Sent</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-500 leading-relaxed max-w-sm mx-auto">
                    We've forwarded a validation dispatch to <strong>{email}</strong>. Kindly examine your inbox or check your junk filters to complete authentication.
                  </p>
                </div>

                {successMsg && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-3 rounded-2xl text-xs max-w-xs mx-auto border border-emerald-200 dark:border-emerald-900">
                    {successMsg}
                  </div>
                )}

                <div className="space-y-3 pt-4">
                  <button 
                    onClick={() => {
                      setSuccessMsg("A new verification link has been forwarded.");
                      setTimeout(() => setSuccessMsg(""), 3000);
                    }}
                    className="w-full max-w-xs py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-md mx-auto"
                  >
                    Resend Verification Link
                  </button>
                  
                  <button 
                    onClick={() => {
                      setAuthState("login");
                      setErrorMsg("");
                      setSuccessMsg("");
                    }} 
                    className="text-xs font-bold text-slate-400 hover:text-slate-650 uppercase tracking-widest block mx-auto"
                  >
                    Back to Sign In
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
