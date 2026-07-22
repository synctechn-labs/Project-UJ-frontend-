import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS } from "../data/mockData";

const StoreContext = createContext();

// Enrich mock products with textile details: GSM, Thread Count, Weave, B2B Tier Pricing
export const ENRICHED_PRODUCTS = PRODUCTS.map(prd => {
  let gsm = 120;
  let threadCount = null;
  let weaveType = "Plain Weave";
  let minOrderQtyB2B = 10; // units or meters
  let wholesaleDiscount = 0.30; // 30% off for wholesale

  if (prd.category === "Sarees") {
    gsm = prd.name.includes("Silk") ? 80 : 110;
    threadCount = prd.name.includes("Silk") ? "120s Double Warp" : "80s Handloom";
    weaveType = prd.name.includes("Banarasi") ? "Jacquard Brocade" : "Handloom Pit Loom";
    minOrderQtyB2B = 5; // Sarees bulk MOQ
  } else if (prd.category === "Men's Shirts" || prd.category === "Men's Wear") {
    gsm = prd.fabric.includes("Linen") ? 140 : 160;
    threadCount = "40s Single Count";
    weaveType = prd.fabric.includes("Denim") ? "Twill Weave" : "Plain Weave";
    minOrderQtyB2B = 15;
  } else if (prd.category === "Home Linen") {
    gsm = 220;
    threadCount = "300 TC Satin Weave";
    weaveType = "Sateen Weave";
    minOrderQtyB2B = 10;
  } else if (prd.category === "Fabric Rolls") {
    gsm = 180;
    threadCount = "60s Organic Thread";
    weaveType = "Dobby Weave";
    minOrderQtyB2B = 25; // 25 meters/rolls minimum
  } else if (prd.category === "Kurtis & Ethnic") {
    gsm = 130;
    threadCount = "60s Cambric Cotton";
    weaveType = "Plain Weave / Embroidery";
    minOrderQtyB2B = 10;
  } else if (prd.category === "Kids Wear") {
    gsm = 120;
    threadCount = "40s Combed Cotton";
    weaveType = "Jersey / Knit Weave";
    minOrderQtyB2B = 12;
  }

  return {
    ...prd,
    gsm,
    threadCount,
    weaveType,
    minOrderQtyB2B,
    wholesaleDiscount,
    wholesalePrice: Math.round(prd.price * (1 - wholesaleDiscount)),
    // Tiered bulk discounts
    bulkTiers: [
      { qty: minOrderQtyB2B, discount: 0.30 }, // Base wholesale (30% off)
      { qty: minOrderQtyB2B * 3, discount: 0.35 }, // Tier 2 (35% off)
      { qty: minOrderQtyB2B * 5, discount: 0.40 }  // Tier 3 (40% off)
    ]
  };
});

export function StoreProvider({ children }) {
  const mode = "B2C";

  const [cart, setCart] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("uj-cart-items");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [wishlist, setWishlist] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("uj-wishlist-items");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("uj-wishlist-items", JSON.stringify(wishlist));
    }
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast("Removed from wishlist");
        return prev.filter(id => id !== productId);
      }
      showToast("Added to wishlist");
      return [...prev, productId];
    });
  };

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("uj-is-logged-in") === "true";
    }
    return false;
  });

  const [user, setUser] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("uj-user-data");
      if (saved) return JSON.parse(saved);
    }
    return {
      name: "Guest Shopper",
      role: "Retail Customer",
      businessName: null,
      gstin: null,
      tier: null
    };
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("uj-admin-logged-in") === "true";
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("uj-admin-logged-in", isAdminLoggedIn ? "true" : "false");
    }
  }, [isAdminLoggedIn]);

  const [toast, setToast] = useState(null);

  // Dynamic Notifications state
  const [notifications, setNotifications] = useState([
    {
      id: "notif-1",
      category: "Order Updates", // 'Order Updates' | 'Offers' | 'Delivery Alerts' | 'Wishlist Price Drops' | 'System Announcements'
      title: "Loom Weaving Scheduled",
      desc: "Order #TX-89241 warp threads have been loaded on loom. Expected fabric finishing by 25 Jul.",
      date: "Today, 10:30 AM",
      read: false
    },
    {
      id: "notif-2",
      category: "Offers",
      title: "20% Cotton Voucher Active",
      desc: "Save an extra 20% on retail orders with code FEST20. Standard GOTS certifications included.",
      date: "Yesterday",
      read: false
    },
    {
      id: "notif-3",
      category: "Delivery Alerts",
      title: "Cargo Dispatched from Guindy",
      desc: "AWB Delhivery BD92834012 has left regional transit depots. Freight on schedule.",
      date: "20 Jul 2026",
      read: true
    },
    {
      id: "notif-4",
      category: "Wishlist Price Drops",
      title: "Kanchipuram Silk Price Drop",
      desc: "An item on your wishlist (Pure Zari Kanchipuram Silk) has dropped in price by ₹1,200.",
      date: "18 Jul 2026",
      read: false
    },
    {
      id: "notif-5",
      category: "System Announcements",
      title: "Loom Setup Maintenance",
      desc: "Guindy regional looms will undergo structural thread caliber calibrations on 28th July. Loom lead-times may extend by 24h.",
      date: "15 Jul 2026",
      read: true
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast("All notifications marked as read.");
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    localStorage.setItem("uj-is-logged-in", isLoggedIn ? "true" : "false");
    localStorage.setItem("uj-user-data", JSON.stringify(user));
  }, [isLoggedIn, user]);

  useEffect(() => {
    localStorage.setItem("uj-cart-items", JSON.stringify(cart));
  }, [cart]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // toggleMode removed for pure retail focus

  const loginUser = (email, password) => {
    setIsLoggedIn(true);

    const profile = {
      name: "Ananya Rao",
      role: "Retail Customer",
      businessName: null,
      gstin: null,
      tier: null,
      email: email
    };

    setUser(profile);
    showToast(`Logged in successfully as ${profile.name}`);
    return profile;
  };

  const registerUser = (details) => {
    setIsLoggedIn(true);
    const profile = {
      name: details.name,
      role: "Retail Customer",
      businessName: null,
      gstin: null,
      tier: null,
      email: details.email
    };
    
    setUser(profile);
    showToast(`Account registered successfully as ${profile.name}`);
    return profile;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser({
      name: "Guest Shopper",
      role: "Retail Customer",
      businessName: null,
      gstin: null,
      tier: null
    });
    clearCart();
    showToast("Logged out successfully");
  };

  const addToCart = (product, quantity = 1, customSpecs = {}) => {
    const enriched = ENRICHED_PRODUCTS.find(p => p.id === product.id) || product;
    const actualQty = quantity;

    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && JSON.stringify(item.customSpecs) === JSON.stringify(customSpecs));
      if (existing) {
        showToast(`Updated quantity of ${product.name} in cart`);
        return prev.map(item => 
          (item.product.id === product.id && JSON.stringify(item.customSpecs) === JSON.stringify(customSpecs))
            ? { ...item, quantity: item.quantity + actualQty }
            : item
        );
      }
      showToast(`Added ${product.name} to cart`);
      return [...prev, { product: enriched, quantity: actualQty, customSpecs }];
    });
  };

  const removeFromCart = (productId, customSpecs = {}) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && JSON.stringify(item.customSpecs) === JSON.stringify(customSpecs))));
    showToast("Removed item from cart");
  };

  const updateCartQuantity = (productId, quantity, customSpecs = {}) => {
    setCart(prev => prev.map(item => 
      (item.product.id === productId && JSON.stringify(item.customSpecs) === JSON.stringify(customSpecs))
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    showToast("Cart cleared");
  };

  const loginAdmin = (username, password) => {
    const isEmailValid = username === "admin" || username === "priya.sarath@ungaljaulee.com";
    const isPassValid = password === "admin123";
    if (isEmailValid && isPassValid) {
      setIsAdminLoggedIn(true);
      showToast("Admin session authenticated successfully");
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    showToast("Admin session logged out");
  };

  return (
    <StoreContext.Provider value={{
      mode,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      isLoggedIn,
      user,
      loginUser,
      registerUser,
      logout,
      wishlist,
      toggleWishlist,
      toast,
      showToast,
      products: ENRICHED_PRODUCTS,
      notifications,
      markAsRead,
      markAllNotificationsAsRead,
      unreadNotificationsCount,
      isAdminLoggedIn,
      loginAdmin,
      logoutAdmin
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
