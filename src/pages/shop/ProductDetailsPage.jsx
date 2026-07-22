import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { 
  ArrowLeft, Heart, ShoppingBag, Layers, ShieldCheck, Sparkles, 
  Share2, ChevronRight, Award, Trash2, HelpCircle, Star, Info,
  Truck, CheckCircle, Scroll, Calendar, Ruler, X, ThumbsUp, Camera, Check,
  AlertCircle
} from "lucide-react";
import { ProductCard } from "../../components/shop/ProductCard";
import { RenderImageOrEmoji } from "../../components/common/Primitives";

export function ProductDetailsPage() {
  const { id } = useParams();
  const { products, mode, addToCart, wishlist, toggleWishlist, showToast, user } = useStore();
  const navigate = useNavigate();

  // Find product
  const product = useMemo(() => {
    return products.find(p => p.id === id);
  }, [products, id]);

  // States
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("specs"); // 'specs' | 'care' | 'shipping'
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [enquiryMeters, setEnquiryMeters] = useState(100);
  const [enquiryNotes, setEnquiryNotes] = useState("");
  const [enquiryBusiness, setEnquiryBusiness] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");

  const stockLevel = useMemo(() => {
    const charSum = (selectedColor + selectedSize).split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return (charSum % 85) + 5; // dynamic pseudo stock
  }, [selectedColor, selectedSize]);

  // Pattern variants
  const patternOptions = product.category === "Sarees"
    ? ["Zari Border", "Temple Border", "Floral Motif", "Plain Weave"]
    : ["Solid", "Stripes", "Checks", "Dobby"];
  const [selectedPattern, setSelectedPattern] = useState("");

  // Initialize variant defaults when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.color ? product.color.split(" & ")[0] : "");
      setSelectedSize(product.size || "");
      setSelectedPattern(patternOptions[0] || "");
      setQuantity(1);
      setGalleryIndex(0);

      // Save to Recently Viewed
      const viewed = JSON.parse(localStorage.getItem("uj-recently-viewed") || "[]");
      const nextViewed = [product.id, ...viewed.filter(vId => vId !== product.id)].slice(0, 4);
      localStorage.setItem("uj-recently-viewed", JSON.stringify(nextViewed));
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="p-4 bg-[#F8FAFC] dark:bg-slate-800 rounded-full mb-4 text-slate-500">
          <Info size={32} />
        </div>
        <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-slate-100">Product Weave Not Found</h3>
        <p className="text-xs text-slate-500 mt-2 max-w-[280px]">The product ID may be invalid or it has been temporarily retired from our loom schedules.</p>
        <Link to="/shop" className="mt-6 px-5 py-2.5 bg-brand-green-950 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow">
          <ArrowLeft size={14} /> Back to Catalog
        </Link>
      </div>
    );
  }

  // Get recently viewed details
  const recentlyViewedIds = typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("uj-recently-viewed") || "[]").filter(vId => vId !== product.id)
    : [];
  const recentlyViewed = products.filter(p => recentlyViewedIds.includes(p.id));

  // Get related products (same category)
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  // Get similar fabrics (same composition)
  const similarFabrics = products.filter(p => p.fabric === product.fabric && p.id !== product.id).slice(0, 4);

  // Gallery mock textures
  const galleryAssets = [
    { label: "Full View", item: product.img },
    { label: "Warp Weave Close-up", item: "🧵" },
    { label: "Organic Dyer Shade", item: "🎨" },
    { label: "Loom Preparation", item: "⚙️" }
  ];

  // Colors available (mock variants)
  const colorOptions = product.category === "Sarees" 
    ? ["Maroon", "Royal Gold", "Magenta Pink", "Emerald Green"]
    : ["Sky Blue", "Charcoal Grey", "Olive Green", "Indigo Blue"];

  // Sizes available (mock variants)
  const sizeOptions = product.category === "Sarees" 
    ? ["Free Size (6.2m)"]
    : ["S", "M", "L", "XL", "XXL"];

  const finalUnitPrice = product.price;
  const subtotal = finalUnitPrice * quantity;
  const isFavorited = wishlist.includes(product.id);

  const handleAddToCartSubmit = () => {
    addToCart(product, quantity, {
      color: selectedColor,
      size: selectedSize
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Product link copied to clipboard!");
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomPos({ x, y });
  };

  // Upgraded Reviews State with verified badges, helpful counters, and photo options
  const [reviewsList, setReviewsList] = useState([
    { id: "rev-1", name: "Meera Krishnan", rating: 5, date: "15 Jul 2026", comment: "The warp count on this cotton is excellent. Pre-washed shrinkage is nonexistent. Very authentic handloom look.", verified: true, helpful: 14, photos: [] },
    { id: "rev-2", name: "Rajesh S.", rating: 4, date: "02 Jul 2026", comment: "Sourced 40 meters in bulk for our shirting store. GSM consistency is highly uniform. HSN 5208 invoices were generated instantly.", verified: true, helpful: 8, photos: [] },
    { id: "rev-3", name: "Anjali M.", rating: 5, date: "28 Jun 2026", comment: "Absolutely beautiful Kanchipuram weave. The zari border shine has a premium gloss.", verified: true, helpful: 3, photos: [] }
  ]);

  // Reviews Filtering and Form states
  const [ratingFilter, setRatingFilter] = useState("all"); // 'all' | 5 | 4 | 3 | 2 | 1
  const [sortOrder, setSortOrder] = useState("helpful"); // 'helpful' | 'recent'
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [uploadedPhotos, setUploadedPhotos] = useState([]); // Array of { name: '...', url: '...' }

  const handleHelpfulClick = (id) => {
    setReviewsList(prev => prev.map(rev => {
      if (rev.id === id) {
        return { ...rev, helpful: rev.helpful + 1 };
      }
      return rev;
    }));
    showToast("Helpful vote recorded!");
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    const mockPhotos = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file)
    }));
    setUploadedPhotos([...uploadedPhotos, ...mockPhotos]);
    showToast("Photo uploaded successfully!");
  };

  const handleRemoveUploadedPhoto = (idx) => {
    setUploadedPhotos(prev => prev.filter((_, i) => i !== idx));
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) {
      showToast("Please fill out your name and review remarks.");
      return;
    }

    const newRev = {
      id: "rev-" + Date.now(),
      name: newReviewName,
      rating: newReviewRating,
      date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
      comment: newReviewComment,
      verified: true, // We presume order details writing review verifies buyer
      helpful: 0,
      photos: uploadedPhotos.map(p => p.url)
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewReviewName("");
    setNewReviewRating(5);
    setNewReviewComment("");
    setUploadedPhotos([]);
    setShowReviewForm(false);
    showToast("Thank you! Your feedback will be loomed on the catalog.");
  };

  // Filtered & Sorted Reviews
  const processedReviews = useMemo(() => {
    let result = [...reviewsList];
    if (ratingFilter !== "all") {
      result = result.filter(r => r.rating === parseInt(ratingFilter));
    }
    if (sortOrder === "helpful") {
      result.sort((a, b) => b.helpful - a.helpful);
    } else {
      result.sort((a, b) => b.id.localeCompare(a.id));
    }
    return result;
  }, [reviewsList, ratingFilter, sortOrder]);

  return (
    <div className="space-y-16 pb-20 animate-fade-in">
      
      {/* Back button */}
      <Link 
        to="/shop" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 uppercase tracking-widest"
      >
        <ArrowLeft size={14} /> Back to Weaving Catalog
      </Link>

      {/* Main product configuration view */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image gallery zoom */}
        <div className="w-full lg:w-1/2 space-y-4 select-none">
          <div 
            className="aspect-[4/5] bg-gradient-to-tr from-brand-sand-50 to-brand-sand-100 dark:from-slate-800 dark:to-slate-900 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 flex items-center justify-center text-8xl relative overflow-hidden cursor-crosshair group shadow-sm"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-10" />
            
            {/* Animated main emoji display */}
            <div 
              className="z-10 transition-transform duration-200 pointer-events-none filter drop-shadow-lg flex items-center justify-center"
              style={
                isZoomed 
                  ? { 
                      transform: "scale(2)",
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                    } 
                  : {}
              }
            >
              <RenderImageOrEmoji src={galleryAssets[galleryIndex].item} alt={product.name} className="w-64 h-64 object-contain" />
            </div>

            {isZoomed && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-[9px] font-bold uppercase tracking-wider text-brand-gold-500">
                Zoom Magnifier Lens Active
              </div>
            )}
          </div>

          {/* Gallery Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {galleryAssets.map((asset, idx) => (
              <button
                key={idx}
                onClick={() => setGalleryIndex(idx)}
                className={`aspect-square bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center text-3xl border transition-all ${
                  galleryIndex === idx 
                    ? "border-brand-gold-500 ring-2 ring-brand-gold-500/20 bg-[#F1F5F9]" 
                    : "border-slate-200 dark:border-slate-800 hover:bg-[#F8FAFC]"
                }`}
                aria-label={`View ${asset.label}`}
              >
                <RenderImageOrEmoji src={asset.item} alt={asset.label} className="w-10 h-10 object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Customizer & Action items */}
        <div className="flex-1 w-full space-y-6">
          
          {/* Header Title */}
          <div>
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">{product.brand}</span>
                <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">{product.name}</h1>
                <p className="text-xs text-slate-400 mt-0.5 font-semibold">SKU: {product.sku} • HSN Classification: {product.hsn}</p>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={handleShare}
                  className="p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="Share Link"
                >
                  <Share2 size={16} />
                </button>
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2.5 rounded-2xl border transition-all ${
                    isFavorited 
                      ? "bg-rose-500 border-rose-500 text-white" 
                      : "border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500"
                  }`}
                  aria-label="Wishlist Item"
                >
                  <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
                </button>
              </div>
            </div>

            {/* Certifications Badge row */}
            <div className="flex gap-2 mt-4 items-center">
              <span className="bg-brand-gold-500/10 text-brand-gold-600 dark:text-brand-gold-500 border border-brand-gold-500/20 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded flex items-center gap-1">
                <ShieldCheck size={10} /> Certified Origin
              </span>
              <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded">
                GOTS Certified yarn
              </span>
            </div>
          </div>

          {/* Pricing segment */}
          <div className="p-5 bg-[#F8FAFC] dark:bg-slate-800 rounded-3xl border border-brand-sand-200 dark:border-slate-800 space-y-3">
            <div className="flex justify-between items-end flex-wrap gap-2">
              <div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">
                  Retail Price / meter
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-extrabold font-mono text-slate-800 dark:text-slate-100">
                    ₹{finalUnitPrice.toLocaleString("en-IN")}
                  </span>
                  {product.discount > 0 && (
                    <span className="text-sm text-slate-400 line-through">
                      ₹{Math.round(product.price / (1 - (product.discount || 0) / 100)).toLocaleString("en-IN")}
                    </span>
                  )}
                  {product.discount > 0 && (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-emerald-600 font-bold block">Inclusive of all taxes</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Min. cut: 1 meter</span>
              </div>
            </div>

            {/* Subtotal Preview */}
            {quantity > 1 && (
              <div className="pt-3 border-t border-brand-sand-200 dark:border-slate-700 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">{quantity} meters × ₹{finalUnitPrice.toLocaleString("en-IN")}</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100 font-mono">₹{(finalUnitPrice * quantity).toLocaleString("en-IN")}</span>
              </div>
            )}
          </div>

          {/* Configurator options: Color, Pattern, Size */}
          <div className="space-y-5">

            {/* Color switcher */}
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Color / Shade — <span className="text-brand-gold-600 dark:text-brand-gold-400">{selectedColor}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map(col => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all uppercase tracking-wider ${
                      selectedColor === col
                        ? "bg-brand-green-950 border-brand-green-950 text-white"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-brand-green-950 hover:text-[#0F172A]"
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Pattern Variants */}
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Pattern Variant — <span className="text-brand-gold-600 dark:text-brand-gold-400">{selectedPattern}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {patternOptions.map(pt => (
                  <button
                    key={pt}
                    onClick={() => setSelectedPattern(pt)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                      selectedPattern === pt
                        ? "bg-brand-gold-500 border-brand-gold-500 text-white"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-brand-gold-500 hover:text-brand-gold-600"
                    }`}
                  >
                    {pt}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Switcher & size chart link */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Size / Cut Length</span>
                <button
                  onClick={() => setShowSizeChart(true)}
                  className="text-[10px] font-bold text-brand-gold-600 dark:text-brand-gold-500 hover:underline uppercase tracking-wider flex items-center gap-1"
                >
                  <Ruler size={12} /> Size Chart
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map(sz => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all ${
                      selectedSize === sz
                        ? "bg-brand-green-950 border-brand-green-950 text-white"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:border-brand-green-950 hover:text-[#0F172A]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Stock by Variant */}
          <div className="flex items-center gap-1.5 text-[10px] font-bold select-none text-slate-400 uppercase tracking-wider">
            <span>Weave Availability:</span>
            <span className={stockLevel > 20 ? "text-emerald-600 font-extrabold" : "text-brand-gold-600 font-extrabold"}>
              ● {stockLevel > 20 ? `In Stock (${stockLevel} meters)` : `Low Stock (${stockLevel} meters - looming scheduled)`}
            </span>
          </div>

          {/* Add-to-cart operations */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex gap-3 items-stretch">
              {/* Meters counter */}
              <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shrink-0 select-none">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3.5 py-3 text-slate-400 hover:text-[#0F172A] text-sm font-bold transition-colors"
                  aria-label="Decrease meters"
                >
                  −
                </button>
                <div className="px-3 text-center">
                  <span className="text-sm font-extrabold font-mono text-slate-800 dark:text-white min-w-[28px] block">{quantity}</span>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block">meters</span>
                </div>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3.5 py-3 text-slate-400 hover:text-[#0F172A] text-sm font-bold transition-colors"
                  aria-label="Increase meters"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCartSubmit}
                className="flex-1 py-3.5 bg-brand-green-950 hover:bg-[#1E293B] text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-[0.98]"
              >
                <ShoppingBag size={14} />
                <span>Add to Bag</span>
              </button>
            </div>

            {/* Fabric Enquiry Button */}
            <button
              onClick={() => setShowEnquiryModal(true)}
              className="w-full py-3 border-2 border-brand-gold-500 text-brand-gold-600 dark:text-brand-gold-400 dark:border-brand-gold-500 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-brand-gold-500 hover:text-white transition-all"
            >
              <Scroll size={14} />
              Request Custom Cut / Fabric Enquiry
            </button>
          </div>

        </div>

      </div>

      {/* Tabs segment: Specifications / Care / Shipping */}
      <section className="bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        <div className="flex border-b border-slate-100 dark:border-slate-700 gap-6 select-none overflow-x-auto">
          {[
            { id: "specs", label: "Fabric Specifications" },
            { id: "care", label: "Fabric Care" },
            { id: "shipping", label: "Shipping & HSN" }
          ].map(t => (
            <button 
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`pb-3.5 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${
                activeTab === t.id 
                  ? "border-brand-green-950 text-brand-green-950 dark:border-brand-gold-500 dark:text-brand-gold-500" 
                  : "border-transparent text-slate-400 hover:text-slate-650"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="pt-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
          
          {activeTab === "specs" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-semibold">
              <div className="space-y-1 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-2xl">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Material Composition</span>
                <p className="text-slate-800 dark:text-white font-bold text-sm">{product.fabric}</p>
              </div>
              <div className="space-y-1 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-2xl">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Weave Density weight</span>
                <p className="text-slate-800 dark:text-white font-bold text-sm">{product.gsm} GSM</p>
              </div>
              <div className="space-y-1 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-2xl">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Weave Pattern style</span>
                <p className="text-slate-800 dark:text-white font-bold text-sm">{product.weaveType}</p>
              </div>
              {product.threadCount && (
                <div className="space-y-1 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-2xl">
                  <span className="text-slate-400 uppercase tracking-widest text-[9px]">Thread Count Warp</span>
                  <p className="text-slate-800 dark:text-white font-bold text-sm">{product.threadCount}</p>
                </div>
              )}
              <div className="space-y-1 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-2xl">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Bolt Width cut</span>
                <p className="text-slate-800 dark:text-white font-bold text-sm">{product.category === "Sarees" ? "Standard Saree Width" : "54 Inches standard"}</p>
              </div>
              <div className="space-y-1 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-2xl">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Origin Location</span>
                <p className="text-slate-800 dark:text-white font-bold text-sm">Loomed in South India cooperative centers</p>
              </div>
            </div>
          )}

          {activeTab === "care" && (
            <div className="space-y-4 max-w-xl">
              <h4 className="font-serif text-sm font-bold text-slate-800 dark:text-slate-100">Preserving Weave flexibilities</h4>
              <p className="text-xs leading-relaxed text-slate-500">Traditional handlooms are dyed with organic materials and woven in delicate loom counts. Follow these care routines to retain color depth and fiber structures:</p>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li><strong className="text-slate-800 dark:text-slate-200">First Wash:</strong> Dry clean highly recommended for silk collections. Pre-wash cold separate for cotton handlooms.</li>
                <li><strong className="text-slate-800 dark:text-slate-200">Detergents:</strong> Do not bleach. Use pH-neutral organic laundry liquid blocks.</li>
                <li><strong className="text-slate-800 dark:text-slate-200">Drying:</strong> Dry flat inside-out in shaded patios. Do not tumble dry.</li>
                <li><strong className="text-slate-800 dark:text-slate-200">Ironing:</strong> Warm iron inside-out under a wet cloth mesh.</li>
              </ul>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-semibold">
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl space-y-2">
                <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-xs">HSN Code & Tax</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">Products conform under HSN Chapter 5208 (woven cotton fabric) or Chapter 5007 (woven silk fabrics). All retail invoices include itemized GST breakdowns.</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl space-y-2">
                <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-xs">Retail Delivery</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">Dispatched within 2–3 working days. Free shipping on orders above ₹999. Carefully folded and tissue-wrapped for premium delivery experience.</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl space-y-2">
                <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-xs">Returns & Exchanges</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">7-day hassle-free returns on unused, uncut fabrics. Cut-to-order fabrics are non-returnable unless defective. Contact support within 48 hours of delivery.</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl space-y-2">
                <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-xs">Custom Cut Orders</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">Request any specific meter length using our Fabric Enquiry form. Custom cuts starting from 1 meter, packed and labeled individually.</p>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Ratings & Reviews Console */}
      <section className="space-y-6">
        <div className="flex justify-between items-end select-none">
          <div>
            <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Buyer feedback statistics</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100">Ratings & Customer Reviews</h2>
          </div>
          <button
            onClick={() => setShowReviewForm(true)}
            className="px-4 py-2 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Camera size={14} /> Write Product Review
          </button>
        </div>

        {/* Analytics Summary */}
        <div className="bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row gap-8 shadow-sm">
          
          {/* Average rating */}
          <div className="text-center md:border-r border-slate-100 dark:border-slate-700 md:pr-10 shrink-0 select-none flex flex-col justify-center">
            <p className="text-4xl font-extrabold font-sans text-slate-800 dark:text-white">4.8</p>
            <div className="flex gap-0.5 text-brand-gold-500 justify-center mt-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" className="text-brand-gold-500 fill-brand-gold-500" />)}
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">Based on {reviewsList.length} local reviews</p>
          </div>

          {/* Rating Bars progress */}
          <div className="flex-1 space-y-2 font-semibold">
            {[
              { stars: 5, pct: 85 },
              { stars: 4, pct: 10 },
              { stars: 3, pct: 3 },
              { stars: 2, pct: 1 },
              { stars: 1, pct: 1 }
            ].map(r => (
              <div key={r.stars} className="flex items-center gap-3 text-xs select-none">
                <span className="w-3 text-slate-400 font-mono">{r.stars}</span>
                <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                  <div className="h-full bg-brand-gold-500 rounded-full" style={{ width: `${r.pct}%` }} />
                </div>
                <span className="w-8 text-right text-slate-400 text-[10px]">{r.pct}%</span>
              </div>
            ))}
          </div>

          {/* Sentiment / Feature Metrics */}
          <div className="md:border-l border-slate-100 dark:border-slate-700 md:pl-10 space-y-3 shrink-0 justify-center flex flex-col min-w-[200px] text-xs font-semibold text-slate-500 select-none">
            <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-bold">Fabric Characteristics</span>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between mb-1"><span>Weave Quality</span><span className="font-bold text-slate-700 dark:text-slate-400">4.9 / 5</span></div>
                <div className="h-1 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden"><div className="h-full bg-brand-green-950 dark:bg-brand-gold-500 rounded-full" style={{ width: "98%" }} /></div>
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Color Fastness</span><span className="font-bold text-slate-700 dark:text-slate-400">4.8 / 5</span></div>
                <div className="h-1 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden"><div className="h-full bg-brand-green-950 dark:bg-brand-gold-500 rounded-full" style={{ width: "96%" }} /></div>
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Value for Money</span><span className="font-bold text-slate-700 dark:text-slate-400">4.7 / 5</span></div>
                <div className="h-1 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden"><div className="h-full bg-brand-green-950 dark:bg-brand-gold-500 rounded-full" style={{ width: "94%" }} /></div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Sort Controllers */}
        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-brand-sand-100 dark:border-slate-750 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 select-none font-semibold text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="text-[9px] uppercase tracking-widest font-bold">Filter star:</span>
            <div className="flex gap-1.5">
              {["all", "5", "4", "3"].map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setRatingFilter(val)}
                  className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all ${
                    ratingFilter === val
                      ? "bg-brand-green-950 border-brand-green-950 text-white dark:ring-2 dark:ring-brand-gold-500"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {val === "all" ? "All Stars" : `${val} Stars`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[9px] uppercase tracking-widest font-bold">Sort:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-655 dark:text-slate-400 outline-none text-[11px] font-bold"
            >
              <option value="helpful">Most Helpful Reviews</option>
              <option value="recent">Most Recent Reviews</option>
            </select>
          </div>
        </div>

        {/* Customer reviews list */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 px-6 sm:px-8">
          {processedReviews.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400 select-none">
              <AlertCircle size={20} className="mx-auto text-slate-300 mb-1.5" />
              <span>No matching reviews loomed. Change your filters.</span>
            </div>
          ) : (
            processedReviews.map(r => (
              <div key={r.id} className="py-6 space-y-3.5">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-800 dark:text-white text-xs">{r.name}</span>
                      
                      {/* Verified Badge */}
                      {r.verified && (
                        <span className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30 text-[8px] font-extrabold uppercase px-2 py-0.2 rounded-lg tracking-wider flex items-center gap-0.5 select-none">
                          <ShieldCheck size={9} /> Verified Buyer
                        </span>
                      )}
                    </div>
                    <p className="text-[9px] text-slate-400 font-mono mt-0.5">{r.date}</p>
                  </div>
                  
                  {/* Star rating */}
                  <div className="flex gap-0.5 text-brand-gold-500">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" className="text-brand-gold-500 fill-brand-gold-500" />
                    ))}
                    {[...Array(5 - r.rating)].map((_, i) => (
                      <Star key={i} size={12} className="text-slate-200 dark:text-slate-700" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">"{r.comment}"</p>

                {/* Review Photos closeups */}
                {r.photos && r.photos.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 select-none">
                    {r.photos.map((pUrl, pIdx) => (
                      <div key={pIdx} className="w-14 h-14 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 flex items-center justify-center text-xl shadow-sm">
                        {pUrl.startsWith("blob:") ? "🖼️" : pUrl}
                      </div>
                    ))}
                  </div>
                )}

                {/* Helpful count interaction */}
                <div className="flex justify-between items-center pt-2 select-none text-[10px] font-bold text-slate-400">
                  <button 
                    onClick={() => handleHelpfulClick(r.id)}
                    className="flex items-center gap-1 hover:text-[#0F172A] dark:hover:text-brand-gold-500"
                  >
                    <ThumbsUp size={11} /> Helpful ({r.helpful})
                  </button>
                  <span>Was this review helpful?</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* FAQs Panel */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100">Product FAQs</h2>
        <div className="bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-800 p-6 sm:p-8 divide-y divide-slate-100 dark:divide-slate-800">
          {[
            { q: "Can I request a custom cut length?", a: "Yes! Use our Fabric Enquiry button on the product page to request any specific cut length starting from 1 meter. Our team will confirm availability and dispatch within 2–3 working days." },
            { q: "How do I care for handloom fabrics?", a: "Handlooms are best hand-washed in cold water with pH-neutral detergent. Avoid bleach and tumble dryers. For silk varieties, dry cleaning is recommended for the first 2–3 washes." },
            { q: "Are the dyes organic and skin-safe?", a: "Our heritage collection uses natural vegetable extracts and GOTS-certified dyeing. All synthetic dyes used are AZO-free and conform to Oeko-Tex Standard 100, safe for sensitive skin." },
            { q: "What is the minimum order for retail purchase?", a: "You can purchase as little as 1 meter of any fabric. Some specially woven pieces like Kanchipuram sarees are sold as whole pieces (6.2 meters including blouse piece)." }
          ].map((faq, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <button 
                onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                className="w-full flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-100 text-left py-2 select-none uppercase tracking-wider"
              >
                <span>{faq.q}</span>
                <ChevronRight size={16} className={`transform transition-transform ${activeFAQ === idx ? "rotate-90 text-brand-gold-500" : "text-slate-400"}`} />
              </button>
              
              {activeFAQ === idx && (
                <div className="pt-2 pb-2 text-xs leading-relaxed text-slate-500 dark:text-slate-500 font-medium">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Related Weaves Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100">Related Weaves</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(prd => (
              <ProductCard key={prd.id} product={prd} />
            ))}
          </div>
        </section>
      )}

      {/* Similar Composition Fabrics Slider */}
      {similarFabrics.length > 0 && (
        <section className="space-y-6">
          <div>
            <span className="text-[10px] text-brand-gold-600 dark:text-brand-gold-500 font-extrabold uppercase tracking-widest block">Explore matching compositions</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">Similar Fabrics</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarFabrics.map(prd => (
              <ProductCard key={prd.id} product={prd} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Panel */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100">Recently Viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentlyViewed.map(prd => (
              <ProductCard key={prd.id} product={prd} />
            ))}
          </div>
        </section>
      )}

      {/* Review Form Modal Overlay */}
      {showReviewForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm select-none">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 space-y-5 animate-fade-in">
            <button onClick={() => setShowReviewForm(false)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-650" aria-label="Close form">
              <X size={18} />
            </button>
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">Write Product Review</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 font-bold">Share your weaving feedback</p>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Your Name</label>
                <input 
                  type="text" 
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="e.g. Priya S."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-white outline-none focus:border-brand-gold-500"
                />
              </div>

              {/* Star rating selection */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Weaving Quality Rating</label>
                <div className="flex gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map(starVal => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setNewReviewRating(starVal)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star 
                        size={24} 
                        className={newReviewRating >= starVal ? "text-brand-gold-500 fill-brand-gold-500" : "text-slate-250 dark:text-slate-700"} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comments */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-sans">Review remarks description</label>
                <textarea 
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Explain texture hand feel, color depth after wash, warp count density..."
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500 resize-none"
                />
              </div>

              {/* Photo Upload segment */}
              <div className="space-y-2">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Upload Weave Photos</label>
                <div className="flex items-center gap-3">
                  <label 
                    htmlFor="photo-upload-input"
                    className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer uppercase tracking-wider select-none"
                  >
                    <Camera size={14} /> Choose Files
                  </label>
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    onChange={handlePhotoUpload} 
                    className="hidden" 
                    id="photo-upload-input" 
                  />
                  <span className="text-[10px] text-slate-500">{uploadedPhotos.length} photo(s) selected</span>
                </div>

                {/* Uploaded thumbnails list */}
                {uploadedPhotos.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1.5">
                    {uploadedPhotos.map((photo, idx) => (
                      <div key={idx} className="relative w-12 h-12 rounded-xl border overflow-hidden bg-slate-50 flex items-center justify-center text-xs">
                        🖼️
                        <button
                          type="button"
                          onClick={() => handleRemoveUploadedPhoto(idx)}
                          className="absolute -top-1 -right-1 bg-slate-950/70 hover:bg-slate-950 text-white rounded-full p-0.5"
                          aria-label="Remove photo"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button"
                  onClick={() => setShowReviewForm(false)}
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

      {/* Size Chart Modal Overlay */}
      {showSizeChart && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm select-none">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 space-y-5 animate-fade-in">
            <button onClick={() => setShowSizeChart(false)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-650" aria-label="Close chart">
              <X size={18} />
            </button>
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">Textile Sizing Metric</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Measurement parameters</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-semibold text-slate-600 dark:text-slate-400 text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase text-slate-400">
                    <th className="py-2">Metric Size</th>
                    <th className="py-2">Chest (Inches)</th>
                    <th className="py-2">Sleeve (Inches)</th>
                    <th className="py-2">Length (Inches)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr><td className="py-2.5 font-bold">S</td><td className="py-2.5">38"</td><td className="py-2.5">24.5"</td><td className="py-2.5">28.5"</td></tr>
                  <tr><td className="py-2.5 font-bold">M</td><td className="py-2.5">40"</td><td className="py-2.5">25"</td><td className="py-2.5">29"</td></tr>
                  <tr><td className="py-2.5 font-bold">L</td><td className="py-2.5">42"</td><td className="py-2.5">25.5"</td><td className="py-2.5">29.5"</td></tr>
                  <tr><td className="py-2.5 font-bold">XL</td><td className="py-2.5">44"</td><td className="py-2.5">26"</td><td className="py-2.5">30.5"</td></tr>
                  <tr><td className="py-2.5 font-bold">XXL</td><td className="py-2.5">46"</td><td className="py-2.5">26.5"</td><td className="py-2.5">31"</td></tr>
                </tbody>
              </table>
            </div>

            <div className="bg-[#F8FAFC] dark:bg-slate-800 p-3 rounded-2xl border border-brand-sand-100 text-[10px] leading-relaxed text-slate-500">
              💡 <strong>Saree Sizing Note:</strong> Heritage sarees conform to a standard width of 44 inches and cut length of 6.2 meters (including a matching running blouse piece cut).
            </div>
          </div>
        </div>
      )}

      {/* Fabric Enquiry Modal */}
      {showEnquiryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl animate-fade-in">
            
            {/* Modal Header */}
            <div className="bg-brand-green-950 text-white p-6 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-brand-gold-500/10 rounded-full blur-2xl" />
              <button
                onClick={() => setShowEnquiryModal(false)}
                className="absolute top-4 right-4 p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                aria-label="Close enquiry form"
              >
                <X size={18} />
              </button>
              <span className="text-brand-gold-400 text-[10px] font-extrabold uppercase tracking-widest block mb-1">Fabric Enquiry</span>
              <h3 className="font-serif text-xl font-bold">Custom Cut Request</h3>
              <p className="text-white/70 text-xs mt-1">Tell us your requirements and we'll get back within 24 hours</p>
            </div>

            <div className="p-6 space-y-4">
              {/* Product context */}
              <div className="bg-[#F8FAFC] dark:bg-slate-800 rounded-2xl p-3 flex gap-3 items-center">
                <RenderImageOrEmoji src={product.img} alt={product.name} className="w-10 h-10 object-contain shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1">{product.name}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{product.fabric} • {product.gsm} GSM</p>
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Your Name</label>
                <input
                  type="text"
                  value={enquiryBusiness}
                  onChange={(e) => setEnquiryBusiness(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-white outline-none focus:border-brand-gold-500 transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  value={enquiryEmail}
                  onChange={(e) => setEnquiryEmail(e.target.value)}
                  placeholder="e.g. priya@email.com"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-white outline-none focus:border-brand-gold-500 transition-colors"
                />
              </div>

              {/* Meters Required */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  Required Length — <span className="text-brand-gold-600 dark:text-brand-gold-400">{enquiryMeters} meters</span>
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={50}
                    value={enquiryMeters}
                    onChange={(e) => setEnquiryMeters(parseInt(e.target.value))}
                    className="flex-1 accent-[#0F172A]"
                  />
                  <input
                    type="number"
                    min={1}
                    value={enquiryMeters}
                    onChange={(e) => setEnquiryMeters(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-2 text-xs font-bold text-slate-700 dark:text-white outline-none focus:border-brand-gold-500 text-center"
                  />
                </div>
              </div>

              {/* Preferences / Notes */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest">Special Requirements</label>
                <textarea
                  value={enquiryNotes}
                  onChange={(e) => setEnquiryNotes(e.target.value)}
                  placeholder="Specific color shade, pattern preference, delivery timeline..."
                  rows={3}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-white outline-none focus:border-brand-gold-500 resize-none transition-colors"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowEnquiryModal(false)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl uppercase tracking-wider transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!enquiryBusiness.trim() || !enquiryEmail.trim()) {
                      showToast("Please fill in your name and email.");
                      return;
                    }
                    showToast(`Enquiry sent! We'll contact you at ${enquiryEmail} within 24 hours. 🧵`);
                    setShowEnquiryModal(false);
                    setEnquiryBusiness("");
                    setEnquiryEmail("");
                    setEnquiryNotes("");
                    setEnquiryMeters(5);
                  }}
                  className="flex-1 py-2.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow transition-all active:scale-[0.98]"
                >
                  Send Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
