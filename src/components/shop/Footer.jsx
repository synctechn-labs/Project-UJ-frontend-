import React from "react";
import { Link } from "react-router-dom";
import { Award, ShieldCheck, Heart, Truck, RefreshCw, Layers, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(160deg, #0F172A 0%, #1E293B 60%, #0f2540 100%)' }} className="text-white pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Value Props Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10 mb-12">

          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'rgba(200,155,60,0.15)', color: '#C5A880' }}>
              <Award size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-wider text-white uppercase">Certified Authenticity</h4>
              <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'rgba(250,249,246,0.65)' }}>Certified with Silk Mark & Handloom Mark. 100% genuine weaves directly sourced from traditional weaving hubs.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'rgba(200,155,60,0.15)', color: '#C5A880' }}>
              <Truck size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-wider text-white uppercase">Free Shipping</h4>
              <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'rgba(250,249,246,0.65)' }}>Free delivery on all orders above ₹999. Carefully tissue-wrapped and dispatched within 2–3 working days.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'rgba(200,155,60,0.15)', color: '#C5A880' }}>
              <RefreshCw size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-wider text-white uppercase">Easy Returns</h4>
              <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'rgba(250,249,246,0.65)' }}>7-day hassle-free returns on unused fabrics. Contact our support within 48 hours of receiving your order.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'rgba(200,155,60,0.15)', color: '#C5A880' }}>
              <Layers size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-wider text-white uppercase">Artisan Handloom</h4>
              <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'rgba(250,249,246,0.65)' }}>Supporting 500+ master weavers. Every purchase directly supports traditional Indian craftsmanship.</p>
            </div>
          </div>

        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 xl:gap-12 mb-12">

          {/* Brand Column */}
          <div className="lg:col-span-2">
            <span className="font-serif text-2xl font-bold tracking-widest uppercase leading-none block" style={{ color: '#C5A880' }}>
              Ungal Jaulee
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold mt-1 block" style={{ color: 'rgba(250,249,246,0.5)' }}>
              Heritage Weaves · Est. 1988
            </span>
            <p className="text-xs mt-4 leading-relaxed max-w-sm" style={{ color: 'rgba(250,249,246,0.65)' }}>
              A premium textile house specializing in handloom cotton sarees, fine silk blends, and premium apparel linings. Serving retail customers with quality, tradition, and trust.
            </p>

            {/* Contact Info */}
            <div className="mt-5 space-y-2">
              <a href="tel:+914422336699" className="flex items-center gap-2 text-xs hover:text-[#C5A880] transition-colors" style={{ color: 'rgba(250,249,246,0.6)' }}>
                <Phone size={12} /> +91 44 2233 6699
              </a>
              <a href="mailto:care@ungaljaulee.com" className="flex items-center gap-2 text-xs hover:text-[#C5A880] transition-colors" style={{ color: 'rgba(250,249,246,0.6)' }}>
                <Mail size={12} /> care@ungaljaulee.com
              </a>
              <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(250,249,246,0.6)' }}>
                <MapPin size={12} /> Guindy Industrial Estate, Chennai
              </div>
            </div>

            {/* Certification Badges */}
            <div className="flex gap-2 mt-5 items-center flex-wrap">
              {["GOTS Certified", "Handloom Mark", "Silk Mark India"].map(badge => (
                <div key={badge} className="border px-2 py-1 rounded text-[9px] font-bold tracking-widest uppercase" style={{ borderColor: 'rgba(200,155,60,0.3)', background: 'rgba(200,155,60,0.1)', color: '#C5A880' }}>
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Links: Shop */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-white mb-4">Shop</h5>
            <ul className="space-y-2.5 text-xs font-medium">
              {["Handloom Sarees", "Silk Collections", "Men's Linen Shirts", "Ethnic Kurtis", "Home Linen"].map(item => (
                <li key={item}>
                  <Link to="/shop" className="hover:text-[#C5A880] transition-colors" style={{ color: 'rgba(250,249,246,0.65)' }}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Customer Service */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-white mb-4">Customer Care</h5>
            <ul className="space-y-2.5 text-xs font-medium">
              {["Track My Order", "Return & Refund Policy", "Fabric Care Guide", "Size Chart", "Contact Support"].map(item => (
                <li key={item}>
                  <span className="hover:text-[#C5A880] cursor-pointer transition-colors" style={{ color: 'rgba(250,249,246,0.65)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Company */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-white mb-4">Company</h5>
            <ul className="space-y-2.5 text-xs font-medium">
              {["Our Weaver Story", "Sustainability", "Careers at UJ", "Store Locator", "Blog & Lookbook"].map(item => (
                <li key={item}>
                  <span className="hover:text-[#C5A880] cursor-pointer transition-colors" style={{ color: 'rgba(250,249,246,0.65)' }}>{item}</span>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="p-2 rounded-xl border transition-all hover:scale-110" style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(250,249,246,0.6)' }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] font-medium gap-4" style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(250,249,246,0.5)' }}>
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span>© {new Date().getFullYear()} Ungal Jaulee Textiles Pvt Ltd. All rights reserved.</span>
            <span className="flex items-center text-rose-400 gap-0.5">
              <Heart size={10} fill="currentColor" /> Crafted with love in India
            </span>
          </div>
          <div className="flex gap-5 items-center flex-wrap justify-center">
            <Link to="/admin" className="hover:text-[#C5A880] transition-colors uppercase tracking-wider font-semibold" style={{ color: 'rgba(200,155,60,0.7)' }}>
              Admin Portal
            </Link>
            <span>•</span>
            <span className="hover:text-[#C5A880] cursor-pointer transition-colors">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-[#C5A880] cursor-pointer transition-colors">Privacy Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
