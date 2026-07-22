import React, { useState, useEffect } from "react";
import { useStore } from "../../context/StoreContext";
import { ProductCard } from "../../components/shop/ProductCard";
import { WholesaleCalculator } from "../../components/shop/WholesaleCalculator";
import { RenderImageOrEmoji } from "../../components/common/Primitives";
import { 
  ArrowRight, ShieldCheck, Heart, Sparkles, Layers, Gift, 
  ChevronRight, Award, Scroll, Star, Mail, ArrowLeft, Send, CheckCircle2,
  AlertCircle, ChevronLeft, ThumbsUp
} from "lucide-react";

export function HomePage() {
  const { products, addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Hero slide state
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const heroSlides = [
    {
      badge: "Festive Silk Spotlight",
      title: "The Weaves of Heritage",
      desc: "Immerse in pure Banarasi Katan silk sarees and hand-woven Zari brocades direct from master artisan looms. Authenticity certified by Silk Mark India.",
      img: "🥻",
      cta: "Browse Silk Sarees",
      ctaLink: "/shop?category=Sarees",
      bgGradient: "linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #0f2540 100%)",
      accentColor: "#C5A880"
    },
    {
      badge: "Premium Shirting Flax",
      title: "Modern Organic Linens",
      desc: "Woven from 100% certified French flax. Pre-shrunk, hypoallergenic shirting fabric optimized for hot climates. Retail-friendly cuts from 1 meter.",
      img: "👔",
      cta: "Explore Linen Shirts",
      ctaLink: "/shop?category=Men's Shirts",
      bgGradient: "linear-gradient(135deg, #1E293B 0%, #0F172A 50%, #2d5faf 100%)",
      accentColor: "#A75D45"
    }
  ];

  // Auto transition hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Category filter lists
  const categories = ["All", "Sarees", "Men's Shirts", "Kurtis", "Home Linen"];
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  // New arrivals & Bestsellers subsets
  const newArrivals = products.slice(3, 7);
  const bestSellers = products.slice(0, 4);

  // Testimonials state
  const testimonials = [
    {
      name: "Roshni K. Sen",
      role: "Boutique Owner, Aura Weaves",
      rating: 5,
      comment: "Ungal Jaulee's Banarasi sarees are spectacular. The fabric quality is unmatched and the GST billing was seamless. My customers love the authentic handloom texture."
    },
    {
      name: "Aditya Verma",
      role: "Retail Customer",
      rating: 5,
      comment: "The linen shirts feel exceptionally premium. They are lightweight, wash beautifully, and shrink negligibly. The thread details on the page accurately represent the fabric weight."
    },
    {
      name: "Siddharth Nair",
      role: "Production Head, ChicApparels",
      rating: 5,
      comment: "We source our shirting fabrics in bulk rolls from here. The GSM customizer tool is very accurate. Dispatch was fast and FOB logistics were well coordinated.",
      type: "B2B"
    }
  ];

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterError("");
    setNewsletterSuccess(false);

    if (!newsletterEmail) {
      setNewsletterError("Please enter your email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setNewsletterError("Please provide a valid email format.");
      return;
    }

    setNewsletterSuccess(true);
    setNewsletterEmail("");
  };

  const nextHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  const prevHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      
      {/* 1. Hero Multi-Slide Slider */}
      <section className="relative rounded-[32px] overflow-hidden shadow-2xl border border-brand-navy-800 text-white min-h-[500px] sm:min-h-[600px] flex items-center transition-all duration-300" style={{ background: heroSlides[currentHeroSlide].bgGradient }}>
        
        {/* Decorative diagonal fabric pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C5A880 0, #C5A880 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="absolute right-0 top-0 w-80 h-80 rounded-full blur-3xl" style={{ background: `rgba(200,155,60,0.1)` }} />
        
        {/* Banner Content */}
        <div className="absolute inset-0 p-6 sm:p-12 lg:p-20 flex items-center transition-all duration-500">
          <div className="max-w-2xl z-10 flex flex-col items-start gap-5">
            <span className="text-[10px] font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full border flex items-center gap-1.5" style={{ color: heroSlides[currentHeroSlide].accentColor, borderColor: `${heroSlides[currentHeroSlide].accentColor}30`, background: `${heroSlides[currentHeroSlide].accentColor}15` }}>
              <Sparkles size={11} className="animate-pulse" /> {heroSlides[currentHeroSlide].badge}
            </span>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              {heroSlides[currentHeroSlide].title}
            </h1>
            
            <p className="text-xs sm:text-sm font-medium leading-relaxed max-w-lg" style={{ color: 'rgba(250,249,246,0.8)' }}>
              {heroSlides[currentHeroSlide].desc}
            </p>

            <div className="flex flex-wrap gap-3 mt-4 w-full sm:w-auto">
              <a
                href={heroSlides[currentHeroSlide].ctaLink}
                className="px-5 py-3.5 active:scale-[0.98] font-extrabold text-xs tracking-wider uppercase rounded-2xl flex items-center gap-2 transition-all w-full sm:w-auto justify-center shadow-lg"
                style={{ background: heroSlides[currentHeroSlide].accentColor, color: '#0F172A' }}
              >
                {heroSlides[currentHeroSlide].cta} <ArrowRight size={13} />
              </a>
              <a
                href="/shop"
                className="px-5 py-3.5 border font-extrabold text-xs tracking-wider uppercase rounded-2xl flex items-center gap-2 transition-all w-full sm:w-auto justify-center hover:bg-white/10 text-white/80"
                style={{ borderColor: 'rgba(255,255,255,0.25)' }}
              >
                View All Fabrics
              </a>
            </div>
          </div>
        </div>

        {/* Graphic Icon overlay */}
        <div className="hidden lg:flex absolute right-24 top-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border-2 items-center justify-center p-6 backdrop-blur-md select-none" style={{ borderColor: `${heroSlides[currentHeroSlide].accentColor}30`, background: 'rgba(255,255,255,0.05)' }}>
          <div className="absolute inset-0 rounded-full border border-dashed animate-[spin_100s_linear_infinite]" style={{ borderColor: `${heroSlides[currentHeroSlide].accentColor}40` }} />
          <div className="w-[260px] h-[260px] rounded-full flex flex-col items-center justify-center text-center p-4" style={{ background: 'rgba(0,0,0,0.2)', border: `1px solid ${heroSlides[currentHeroSlide].accentColor}30` }}>
            <span className="text-7xl mb-2">{heroSlides[currentHeroSlide].img}</span>
            <span className="font-serif text-base font-bold text-white">Ungal Jaulee Weaves</span>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold mt-1" style={{ color: heroSlides[currentHeroSlide].accentColor }}>100% Genuine Origin</span>
          </div>
        </div>

        {/* Slide navigation controls */}
        <div className="absolute bottom-6 left-6 sm:left-12 lg:left-20 z-20 flex items-center gap-4">
          <div className="flex gap-2">
            <button 
              onClick={prevHeroSlide}
              className="p-2 border border-white/20 hover:bg-white/10 rounded-full text-white transition-colors"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={nextHeroSlide}
              className="p-2 border border-white/20 hover:bg-white/10 rounded-full text-white transition-colors"
              aria-label="Next Slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex gap-1.5">
            {heroSlides.map((_, index) => (
              <span 
                key={index} 
                onClick={() => setCurrentHeroSlide(index)}
                className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                  currentHeroSlide === index ? "w-6 bg-brand-gold-500" : "w-1.5 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curated Category Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
          <div>
            <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Curated Segments</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Explore Weaving Categories</h2>
          </div>
          <span className="text-xs font-bold text-brand-gold-600 dark:text-brand-gold-500 hover:underline flex items-center gap-0.5 cursor-pointer">
            Browse All Weaves <ChevronRight size={15} />
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Traditional Sarees", desc: "Handloom cotton & pure Katan silk", icon: "/saree.png", bg: "from-amber-50 to-amber-100/50 dark:from-slate-800 dark:to-slate-800" },
            { name: "Men's Apparel", desc: "Organic linen shirts & trousers", icon: "/mens_wear.png", bg: "from-blue-50 to-blue-100/50 dark:from-slate-800 dark:to-slate-850" },
            { name: "Ethnic Kurtis", desc: "Embroidered fit, dupattas & stoles", icon: "/kurti.png", bg: "from-rose-50 to-rose-100/50 dark:from-slate-850 dark:to-slate-800" },
            { name: "Home Linen", desc: "Satin bedsheet sets & pillow cases", icon: "/home_linen.png", bg: "from-emerald-50 to-emerald-100/50 dark:from-slate-800 dark:to-slate-900" }
          ].map((cat, idx) => (
            <div key={idx} className={`p-6 bg-gradient-to-br ${cat.bg} rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer`}>
              <div className="w-12 h-12 mb-4 transform group-hover:scale-110 transition-transform duration-300 overflow-hidden flex items-center justify-center bg-white/40 rounded-xl p-1">
                <RenderImageOrEmoji src={cat.icon} alt={cat.name} className="w-10 h-10 object-contain" />
              </div>
              <h4 className="font-serif font-bold text-sm text-slate-800 dark:text-slate-100 truncate">{cat.name}</h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5 leading-relaxed line-clamp-2">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Seasonal Monsoon Collections Banner */}
      <section className="relative rounded-[32px] overflow-hidden bg-[#F1F5F9] dark:bg-slate-800 p-8 sm:p-12 border border-brand-sand-200 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="absolute right-0 top-0 w-72 h-72 bg-brand-gold-500 opacity-5 rounded-full blur-[80px] -z-10" />
        
        <div className="max-w-xl space-y-4">
          <span className="bg-brand-green-950 text-white text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider w-max block">
            Seasonal Edit
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-green-950 dark:text-white leading-tight">
            The Monsoon Handloom Collection:<br />
            Rain-washed Sages & Warm Earths
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Discover a capsule edit featuring natural vegetable dyes (indigo, myrobalan, madder red) loomed in light 100 GSM counts. Designed to stay dry, comfortable, and elegant throughout the humid season.
          </p>
          <div className="flex gap-4 text-xs font-bold text-brand-green-950 dark:text-brand-gold-500 uppercase tracking-widest pt-2">
            <span>✓ Pre-washed Fabric</span>
            <span>•</span>
            <span>✓ Natural Dyes</span>
            <span>•</span>
            <span>✓ Breathable Weave</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0 z-10">
          <button className="px-6 py-4 bg-brand-green-950 hover:bg-[#1E293B] active:scale-[0.98] text-white text-xs font-extrabold tracking-wider uppercase rounded-2xl transition-all shadow-md">
            Shop Seasonal Edit
          </button>
          <button className="px-6 py-4 border border-slate-350 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-extrabold tracking-wider uppercase rounded-2xl transition-all">
            Download Swatch Guide
          </button>
        </div>
      </section>

      {/* 5. New Arrivals Grid */}
      <section className="space-y-6">
        <div>
          <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Fresh off the loom</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">New Arrivals</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((prd) => (
            <ProductCard key={prd.id} product={prd} />
          ))}
        </div>
      </section>

      {/* 6. Brand Ethos / Weavers Story Column */}
      <section className="bg-brand-green-950 text-white rounded-[32px] p-8 sm:p-12 lg:p-16 border border-[#1E293B] shadow-xl relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-brand-gold-500 opacity-5 rounded-full blur-3xl -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          
          <div className="lg:col-span-2 space-y-6">
            <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block">Our Integrity Story</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Loomed with Care, Sourced with Respect
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-medium">
              Since 1988, Ungal Jaulee has collaborated directly with over 500+ heritage artisan weavers in Tamil Nadu, Andhra Pradesh, and Uttar Pradesh. We bypass intermediate brokers, guaranteeing award-grade fair prices directly to cooperative looms.
            </p>
            <div className="flex gap-4 items-center">
              <Award className="text-brand-gold-500" size={28} />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">India Handloom Brand</p>
                <p className="text-[10px] text-slate-400">Government certified pure artisan fabrics.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div className="p-5 bg-[#1E293B]/40 border border-[#1E293B] rounded-2xl space-y-3">
              <span className="text-brand-gold-500 font-serif text-xl font-bold font-mono">1988</span>
              <h4 className="font-bold text-white uppercase tracking-wider">Foundation</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Launched as a small hand-looming unit in Kanchipuram sourcing local raw silk thread.</p>
            </div>
            <div className="p-5 bg-[#1E293B]/40 border border-[#1E293B] rounded-2xl space-y-3">
              <span className="text-brand-gold-500 font-serif text-xl font-bold font-mono">2005</span>
              <h4 className="font-bold text-white uppercase tracking-wider">B2B Expansion</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Integrated custom weaving schedules supplying premium fabric rolls to garment exporters.</p>
            </div>
            <div className="p-5 bg-[#1E293B]/40 border border-[#1E293B] rounded-2xl space-y-3">
              <span className="text-brand-gold-500 font-serif text-xl font-bold font-mono">2026</span>
              <h4 className="font-bold text-white uppercase tracking-wider">Unified Portal</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Launched the online client storefront merging B2C retail and B2B wholesale pricing.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 8. Interactive Bulk Price Calculator */}
      <section id="wholesale-widget" className="max-w-7xl mx-auto w-full">
        <WholesaleCalculator />
      </section>

      {/* 9. Testimonials Grid */}
      <section className="space-y-6">
        <div>
          <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Verified Reviews</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Customer Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-brand-sand-100 dark:border-slate-700/80 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex gap-0.5 text-brand-gold-500">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className={`text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                  test.type === "B2B" 
                    ? "bg-brand-gold-500/10 text-brand-gold-600 dark:text-brand-gold-500" 
                    : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                }`}>
                  {test.type === "B2B" ? "Wholesale Partner" : "Retail Buyer"}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic font-medium">"{test.comment}"</p>
              <div className="border-t border-slate-100 dark:border-slate-700/60 pt-3">
                <p className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">{test.name}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">{test.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Premium Newsletter Console Card */}
      <section className="bg-brand-green-950 text-white rounded-[32px] p-8 sm:p-12 border border-[#1E293B] shadow-xl relative overflow-hidden text-center max-w-4xl mx-auto">
        <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:20px_20px] opacity-5 pointer-events-none" />
        
        <div className="max-w-xl mx-auto space-y-6 z-10 relative">
          <div className="p-3 bg-[#1E293B]/60 text-brand-gold-500 rounded-2xl w-max mx-auto border border-brand-green-800">
            <Mail size={22} />
          </div>
          
          <div className="space-y-2">
            <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block">Subscribe to our newsletter</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight">Stay updated with fresh loomed collections</h2>
            <p className="text-xs text-white/65 max-w-md mx-auto leading-relaxed">
              Join the Ungal Jaulee digest to receive release updates, weaver stories, and exclusive B2B trade discount campaigns.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input 
              type="email" 
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-4.5 py-3.5 bg-[#1E293B]/60 border border-brand-green-800 rounded-xl text-xs font-semibold outline-none focus:border-brand-gold-500 transition-colors text-white placeholder-slate-400"
            />
            <button 
              type="submit"
              className="px-5 py-3.5 bg-brand-gold-500 hover:bg-brand-gold-600 active:scale-[0.98] text-brand-green-950 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider shrink-0"
            >
              <span>Subscribe</span>
              <Send size={12} />
            </button>
          </form>

          {newsletterError && (
            <div className="text-rose-400 text-xs font-semibold flex items-center gap-1 justify-center mt-2">
              <AlertCircle size={14} /> {newsletterError}
            </div>
          )}

          {newsletterSuccess && (
            <div className="text-emerald-400 text-xs font-semibold flex items-center gap-1 justify-center mt-2">
              <CheckCircle2 size={14} /> Thank you! You have subscribed successfully.
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
