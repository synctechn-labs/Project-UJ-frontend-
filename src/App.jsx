import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useStore } from "./context/StoreContext";

// Shop Components & Pages
import { Header as ShopHeader } from "./components/shop/Header";
import { Footer as ShopFooter } from "./components/shop/Footer";
import { HomePage } from "./pages/shop/HomePage";
import { AuthPage } from "./pages/shop/AuthPage";
import { ShopPage } from "./pages/shop/ShopPage";
import { ProductDetailsPage } from "./pages/shop/ProductDetailsPage";
import { WishlistPage } from "./pages/shop/WishlistPage";
import { CartPage } from "./pages/shop/CartPage";
import { CheckoutPage } from "./pages/shop/CheckoutPage";
import { AddressManagementPage } from "./pages/shop/AddressManagementPage";
import { PaymentPage } from "./pages/shop/PaymentPage";
import { OrderTrackingPage } from "./pages/shop/OrderTrackingPage";
import { NotificationsPage } from "./pages/shop/NotificationsPage";
import { SearchPage } from "./pages/shop/SearchPage";
import { CategoriesPage } from "./pages/shop/CategoriesPage";
import { CategoryDetailsPage } from "./pages/shop/CategoryDetailsPage";
import { ProfilePage } from "./pages/shop/ProfilePage";
import { OrderDetailPage } from "./pages/shop/OrderDetailPage";
import { NotFoundPage } from "./pages/shop/NotFoundPage";

// Admin layout components
import { Sidebar } from "./components/layout/Sidebar";
import { Header as AdminHeader } from "./components/layout/Header";
import { Toast as AdminToast } from "./components/common/Primitives";

// Admin Page modules
import { DashboardPage } from "./pages/DashboardPage";
import { ProductsPage } from "./pages/ProductsPage";
import { CategoriesPage as AdminCategoriesPage } from "./pages/CategoriesPage";
import { InventoryPage } from "./pages/InventoryPage";
import { OrdersPage } from "./pages/OrdersPage";
import { CustomersPage } from "./pages/CustomersPage";
import { CouponsPage } from "./pages/CouponsPage";
import { MarketingPage } from "./pages/MarketingPage";
import { BlogsPage } from "./pages/BlogsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { GSTInvoicesPage } from "./pages/GSTInvoicesPage";
import { ReturnsPage } from "./pages/ReturnsPage";
import { RolesPage } from "./pages/RolesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";

export default function App() {
  const { toast, isAdminLoggedIn } = useStore();
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");

  // Sync dark mode state
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  if (isAdminPath) {
    if (!isAdminLoggedIn) {
      return <AdminLoginPage />;
    }
    return <AdminLayout dark={dark} setDark={setDark} />;
  }

  return (
    <div className={`min-h-screen flex flex-col bg-[#F8FAFC] text-[#1F2937] dark:bg-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 ${dark ? "dark" : ""}`}>
      {/* Consumer Shop Header */}
      <ShopHeader />

      {/* Consumer Shop Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/addresses" element={<AddressManagementPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/orders" element={<OrderTrackingPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:slug" element={<CategoryDetailsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Consumer Shop Footer */}
      <ShopFooter />

      {/* Store context global toast alert */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <div className="flex items-center gap-3 bg-[#0F172A] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#1E293B]">
            <span className="w-2 h-2 rounded-full bg-[#C5A880] flex-shrink-0"></span>
            <span className="text-xs font-semibold tracking-wide">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Encapsulated Admin Dashboard layout (preserving exact state-switching implementation from original App.jsx)
function AdminLayout({ dark, setDark }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const notify = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardPage setActiveTab={setActiveTab} notify={notify} />;
      case "products":
        return <ProductsPage notify={notify} />;
      case "categories":
        return <AdminCategoriesPage notify={notify} />;
      case "inventory":
        return <InventoryPage notify={notify} />;
      case "orders":
        return <OrdersPage notify={notify} />;
      case "customers":
        return <CustomersPage notify={notify} />;
      case "coupons":
        return <CouponsPage notify={notify} />;
      case "marketing":
        return <MarketingPage notify={notify} />;
      case "blogs":
        return <BlogsPage notify={notify} />;
      case "reports":
        return <ReportsPage notify={notify} />;
      case "gst":
        return <GSTInvoicesPage notify={notify} />;
      case "returns":
        return <ReturnsPage notify={notify} />;
      case "roles":
        return <RolesPage notify={notify} />;
      case "settings":
        return <SettingsPage notify={notify} />;
      default:
        return <DashboardPage setActiveTab={setActiveTab} notify={notify} />;
    }
  };

  return (
    <div className={`min-h-screen flex bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 ${dark ? "dark" : ""}`}>
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <AdminHeader
          dark={dark}
          setDark={setDark}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          notify={notify}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {renderActivePage()}
        </main>
      </div>

      {/* Global Toast Notification */}
      <AdminToast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
