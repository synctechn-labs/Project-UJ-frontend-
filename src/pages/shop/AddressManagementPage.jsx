import React, { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { 
  MapPin, Plus, Trash2, Edit, Check, ShieldCheck, 
  Building, Landmark, Navigation, ArrowLeft, Info, X
} from "lucide-react";
import { Link } from "react-router-dom";

export function AddressManagementPage() {
  const { mode, showToast } = useStore();

  // Initial Addresses
  const [addresses, setAddresses] = useState([
    {
      id: "addr-1",
      name: "Priya Sarath",
      phone: "9845012345",
      street: "24, Golden Temple Road, Gandhi Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      zip: "600020",
      label: "Home",
      isDefault: true,
      coords: { lat: "13.0827° N", lon: "80.2707° E", hub: "Guindy regional depot" }
    },
    {
      id: "addr-2",
      name: "Verma Wholesale Hub (Depot)",
      phone: "9003198765",
      street: "Plot 10B, SIPCOT Industrial Park",
      city: "Kanchipuram",
      state: "Tamil Nadu",
      zip: "631501",
      label: "Warehouse Depot",
      isDefault: false,
      gstin: "27AAACV4120H1Z5",
      coords: { lat: "12.8342° N", lon: "79.7036° E", hub: "Kanchipuram Loom Hub" }
    }
  ]);

  const [activeAddressId, setActiveAddressId] = useState("addr-1");

  // Form Modal States
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // 'add' | 'edit'
  const [editId, setEditId] = useState(null);

  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formStreet, setFormStreet] = useState("");
  const [formCity, setFormCity] = useState("");
  const [formState, setFormState] = useState("");
  const [formZip, setFormZip] = useState("");
  const [formLabel, setFormLabel] = useState("Home"); // 'Home' | 'Office' | 'Warehouse Depot' | 'Loom Center'
  const [formGstin, setFormGstin] = useState("");

  const [errorMsg, setErrorMsg] = useState("");

  const activeAddress = addresses.find(a => a.id === activeAddressId) || addresses[0];

  const handleOpenAdd = () => {
    setModalMode("add");
    setEditId(null);
    setFormName("");
    setFormPhone("");
    setFormStreet("");
    setFormCity("");
    setFormState("");
    setFormZip("");
    setFormLabel("Home");
    setFormGstin("");
    setErrorMsg("");
    setShowModal(true);
  };

  const handleOpenEdit = (addr, e) => {
    e.stopPropagation();
    setModalMode("edit");
    setEditId(addr.id);
    setFormName(addr.name);
    setFormPhone(addr.phone);
    setFormStreet(addr.street);
    setFormCity(addr.city);
    setFormState(addr.state);
    setFormZip(addr.zip);
    setFormLabel(addr.label);
    setFormGstin(addr.gstin || "");
    setErrorMsg("");
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setErrorMsg("");

    // Validations
    if (!formName || !formPhone || !formStreet || !formCity || !formState || !formZip) {
      setErrorMsg("Please fill in all standard address parameters.");
      return;
    }

    if (!/^\d{10}$/.test(formPhone.replace(/\s+/g, ""))) {
      setErrorMsg("Phone number must be exactly 10 digits.");
      return;
    }

    if (!/^\d{6}$/.test(formZip.replace(/\s+/g, ""))) {
      setErrorMsg("PIN code must be exactly 6 digits.");
      return;
    }

    if (formLabel === "Warehouse Depot" && mode === "B2B") {
      if (!formGstin || formGstin.length < 15) {
        setErrorMsg("Warehouse Depot address types require a valid 15-character GSTIN.");
        return;
      }
    }

    if (modalMode === "add") {
      const newAddr = {
        id: "addr-" + Date.now(),
        name: formName,
        phone: formPhone,
        street: formStreet,
        city: formCity,
        state: formState,
        zip: formZip,
        label: formLabel,
        isDefault: addresses.length === 0, // set default if it's the first address
        gstin: formLabel === "Warehouse Depot" ? formGstin : undefined,
        coords: {
          lat: (12 + Math.random()).toFixed(4) + "° N",
          lon: (79 + Math.random()).toFixed(4) + "° E",
          hub: formLabel === "Warehouse Depot" ? "Loom Industrial Depot" : "Guindy regional depot"
        }
      };

      setAddresses([...addresses, newAddr]);
      setActiveAddressId(newAddr.id);
      showToast("Address saved successfully!");
    } else {
      // Edit mode
      setAddresses(addresses.map(a => {
        if (a.id === editId) {
          return {
            ...a,
            name: formName,
            phone: formPhone,
            street: formStreet,
            city: formCity,
            state: formState,
            zip: formZip,
            label: formLabel,
            gstin: formLabel === "Warehouse Depot" ? formGstin : undefined
          };
        }
        return a;
      }));
      showToast("Address details updated!");
    }

    setShowModal(false);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const addr = addresses.find(a => a.id === id);
    if (addr.isDefault) {
      showToast("Cannot delete your default shipping address. Choose another default first.");
      return;
    }

    setAddresses(addresses.filter(a => a.id !== id));
    if (activeAddressId === id) {
      const remaining = addresses.filter(a => a.id !== id);
      if (remaining.length > 0) {
        setActiveAddressId(remaining[0].id);
      }
    }
    showToast("Address deleted.");
  };

  const handleSetDefault = (id, e) => {
    e.stopPropagation();
    setAddresses(addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    })));
    showToast("Default address updated.");
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* Back to Catalog */}
      <Link 
        to="/shop" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 uppercase tracking-widest"
      >
        <ArrowLeft size={14} /> Back to Catalog
      </Link>

      {/* Page Header */}
      <div className="bg-brand-green-950 text-white rounded-3xl p-6 sm:p-10 border border-[#1E293B] shadow-xl relative overflow-hidden select-none">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-gold-500 opacity-5 rounded-full blur-[80px]" />
        <span className="text-brand-gold-500 text-[10px] font-extrabold uppercase tracking-widest block mb-1">Manage Delivery Sites</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">Address Settings</h1>
        <p className="text-xs text-white/65 mt-2 max-w-lg leading-relaxed font-medium">
          Configure residential shipping addresses and wholesale industrial cargo warehouse locations to streamline order checkouts.
        </p>
      </div>

      {/* Main Grid: Left address list, Right Map placeholder */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Column Address Grid */}
        <div className="w-full lg:w-2/3 space-y-4">
          <div className="flex justify-between items-center select-none">
            <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-lg">Stored Delivery Locations</h3>
            <button 
              onClick={handleOpenAdd}
              className="px-4 py-2.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-extrabold rounded-2xl flex items-center gap-1 transition-all shadow-sm"
            >
              <Plus size={14} /> Add New Address
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addresses.map(addr => (
              <div 
                key={addr.id}
                onClick={() => setActiveAddressId(addr.id)}
                className={`p-5 rounded-[24px] border transition-all duration-300 cursor-pointer flex flex-col justify-between relative gap-4 ${
                  activeAddressId === addr.id
                    ? "bg-white dark:bg-slate-800 border-brand-gold-500 ring-2 ring-brand-gold-500/20 shadow-md"
                    : "bg-white dark:bg-slate-800/80 border-slate-150 dark:border-slate-800 hover:border-brand-gold-300"
                }`}
              >
                {/* Header Labels and Default badge */}
                <div className="flex justify-between items-start gap-2 select-none">
                  <span className="bg-[#F1F5F9] dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-brand-sand-200 dark:border-slate-800 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-lg tracking-wider">
                    {addr.label}
                  </span>
                  
                  {addr.isDefault && (
                    <span className="bg-brand-green-950 text-white dark:bg-brand-gold-500 dark:text-white text-[8px] font-extrabold uppercase px-2.5 py-0.5 rounded-lg tracking-wider">
                      Default Shipping
                    </span>
                  )}
                </div>

                {/* Text parameter details */}
                <div className="space-y-1.5">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">{addr.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">{addr.street}, {addr.city}, {addr.state} - {addr.zip}</p>
                  <p className="text-[10px] text-slate-400 font-mono">Mobile: +91 {addr.phone}</p>
                  {addr.gstin && (
                    <div className="flex items-center gap-1 text-[9px] font-bold text-brand-gold-600 dark:text-brand-gold-500 font-mono bg-brand-gold-500/10 px-2 py-0.5 rounded mt-1 border border-brand-gold-500/10 w-fit">
                      <ShieldCheck size={10} /> GSTIN {addr.gstin}
                    </div>
                  )}
                </div>

                {/* Card footer actions */}
                <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-700/80 select-none">
                  <div className="flex gap-2">
                    <button 
                      onClick={(e) => handleOpenEdit(addr, e)}
                      className="p-1.5 text-slate-400 hover:text-[#0F172A] dark:hover:text-brand-gold-500 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                      aria-label="Edit address"
                    >
                      <Edit size={14} />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(addr.id, e)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                      aria-label="Delete address"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {!addr.isDefault && (
                    <button
                      onClick={(e) => handleSetDefault(addr.id, e)}
                      className="text-[9px] font-extrabold uppercase tracking-wider text-brand-gold-600 dark:text-brand-gold-500 hover:underline"
                    >
                      Set as Default
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Right Column Map Placeholder */}
        <div className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-[32px] border border-brand-sand-100 dark:border-slate-700/80 p-6 shadow-sm space-y-4 sticky top-28 select-none">
          <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-base">Loom Logistics Hub</h3>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 font-medium">Loom carrier dispatch terminal</p>

          {/* Styled Map Container */}
          <div className="aspect-[4/3] bg-gradient-to-tr from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-800 shadow-inner">
            {/* Map Grid Pattern mock lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A880_1px,transparent_1px),linear-gradient(to_bottom,#C5A880_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
            
            {/* Pulsing Marker */}
            <div className="relative z-10 flex flex-col items-center">
              <span className="absolute -top-1.5 w-6 h-6 bg-rose-500 rounded-full animate-ping opacity-75" />
              <MapPin size={24} className="text-rose-500 filter drop-shadow" />
            </div>

            {/* Coordinates label */}
            <div className="absolute bottom-3 left-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-2 rounded-xl border border-white/20 text-[9px] font-bold text-slate-500 font-mono shadow flex justify-between items-center">
              <span>LAT: {activeAddress.coords.lat}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span>LON: {activeAddress.coords.lon}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-1.5 text-xs text-slate-500">
            <span className="font-extrabold uppercase tracking-widest text-[9px] text-brand-gold-600 dark:text-brand-gold-500 flex items-center gap-1">
              <Navigation size={12} /> Sourced Cargo Hub
            </span>
            <p className="font-bold text-slate-800 dark:text-slate-100">{activeAddress.coords.hub}</p>
            <p className="text-[10px] text-slate-400 font-normal">FOB shipping allocations resolved. Courier trucks or freight cargo routes are ready to dispatch to this coordinate cluster.</p>
          </div>
        </div>

      </div>

      {/* Form Modal dialog */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm select-none">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-brand-sand-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-5 animate-fade-in">
            <button 
              onClick={() => setShowModal(false)} 
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-650"
              aria-label="Close form"
            >
              <X size={18} />
            </button>

            <div>
              <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">
                {modalMode === "add" ? "Add Shipping Location" : "Modify Shipping Location"}
              </h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Please define delivery parameters</p>
            </div>

            {errorMsg && (
              <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-650 p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 border border-rose-100">
                <Info size={14} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Name */}
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Contact Name</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                  />
                </div>
                {/* Phone */}
                <div>
                  <label className="block text-[9px] font-bold text-slate-455 uppercase tracking-widest mb-1">Contact Mobile</label>
                  <input 
                    type="text" 
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="9845012345"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-202 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                  />
                </div>
              </div>

              {/* Street Address */}
              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Street Address</label>
                <input 
                  type="text" 
                  value={formStreet}
                  onChange={(e) => setFormStreet(e.target.value)}
                  placeholder="Plot 24, Gandhi Nagar"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* City */}
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">City</label>
                  <input 
                    type="text" 
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    placeholder="Chennai"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                  />
                </div>
                {/* State */}
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">State</label>
                  <input 
                    type="text" 
                    value={formState}
                    onChange={(e) => setFormState(e.target.value)}
                    placeholder="Tamil Nadu"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                  />
                </div>
                {/* ZIP */}
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">PIN Code</label>
                  <input 
                    type="text" 
                    value={formZip}
                    onChange={(e) => setFormZip(e.target.value)}
                    placeholder="600020"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-xs font-semibold text-slate-800 dark:text-white rounded-xl focus:border-brand-gold-500"
                  />
                </div>
              </div>

              {/* Label selector */}
              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Site Address Label</label>
                <div className="flex flex-wrap gap-2">
                  {["Home", "Office", "Warehouse Depot", "Loom Center"].map(lbl => (
                    <button 
                      key={lbl}
                      type="button"
                      onClick={() => setFormLabel(lbl)}
                      className={`px-3.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${
                        formLabel === lbl 
                          ? "bg-brand-green-950 border-brand-green-950 text-white dark:ring-2 dark:ring-brand-gold-500" 
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-455 hover:bg-slate-50"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              {/* B2B Only GST options in Modal Form */}
              {formLabel === "Warehouse Depot" && mode === "B2B" && (
                <div className="p-4 bg-brand-gold-50 dark:bg-slate-900 border border-brand-gold-200/50 rounded-2xl space-y-2 animate-fade-in">
                  <label className="block text-[9px] font-bold text-brand-gold-600 dark:text-brand-gold-500 uppercase tracking-widest">HSN GSTIN number</label>
                  <input 
                    type="text" 
                    placeholder="27AAACV4120H1Z5"
                    value={formGstin}
                    onChange={(e) => setFormGstin(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-gold-500 outline-none text-xs font-semibold font-mono text-slate-800 dark:text-white uppercase rounded-xl"
                  />
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex gap-3 justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-650 dark:text-slate-400 text-xs font-bold rounded-xl uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-brand-green-950 hover:bg-[#1E293B] text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow"
                >
                  Save Address
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
