import {
  LayoutDashboard, Package, FolderTree, Boxes, ShoppingCart, Users, Ticket,
  Megaphone, Newspaper, BarChart3, FileText, RotateCcw, ShieldCheck,
  Settings, IndianRupee, Tag, Eye, ArrowUpRight
} from "lucide-react";

export const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package, badge: "1,368" },
  { key: "categories", label: "Categories", icon: FolderTree },
  { key: "inventory", label: "Inventory", icon: Boxes, badgeAlert: true },
  { key: "orders", label: "Orders", icon: ShoppingCart, badge: "64 pending" },
  { key: "customers", label: "Customers", icon: Users },
  { key: "coupons", label: "Coupons & Offers", icon: Ticket },
  { key: "marketing", label: "Marketing", icon: Megaphone },
  { key: "blogs", label: "Blogs & Content", icon: Newspaper },
  { key: "reports", label: "Reports & Analytics", icon: BarChart3 },
  { key: "gst", label: "GST & Invoices", icon: FileText },
  { key: "returns", label: "Returns & Refunds", icon: RotateCcw, badge: "4 pending" },
  { key: "roles", label: "Role Management", icon: ShieldCheck },
  { key: "settings", label: "Settings", icon: Settings },
];

export const monthlySales = [
  { month: "Jan", sales: 42, orders: 320 },
  { month: "Feb", sales: 55, orders: 410 },
  { month: "Mar", sales: 48, orders: 380 },
  { month: "Apr", sales: 63, orders: 470 },
  { month: "May", sales: 71, orders: 520 },
  { month: "Jun", sales: 66, orders: 495 },
  { month: "Jul", sales: 82, orders: 610 },
];

export const revenueAnalytics = [
  { day: "Mon", revenue: 1.2 },
  { day: "Tue", revenue: 1.9 },
  { day: "Wed", revenue: 1.5 },
  { day: "Thu", revenue: 2.4 },
  { day: "Fri", revenue: 2.1 },
  { day: "Sat", revenue: 3.2 },
  { day: "Sun", revenue: 2.8 },
];

export const ordersByStatus = [
  { name: "Delivered", value: 540, color: "#10b981" },
  { name: "Shipped", value: 180, color: "#6366f1" },
  { name: "Processing", value: 120, color: "#f59e0b" },
  { name: "Pending", value: 64, color: "#94a3b8" },
  { name: "Cancelled", value: 28, color: "#ef4444" },
];

export const topCategories = [
  { name: "Sarees", value: 320 },
  { name: "Kurtis", value: 268 },
  { name: "Men's Shirts", value: 210 },
  { name: "Kids Wear", value: 160 },
  { name: "Home Linen", value: 118 },
];

export const customerGrowth = [
  { month: "Jan", customers: 1200 },
  { month: "Feb", customers: 1340 },
  { month: "Mar", customers: 1460 },
  { month: "Apr", customers: 1610 },
  { month: "May", customers: 1790 },
  { month: "Jun", customers: 1990 },
  { month: "Jul", customers: 2210 },
];

export const PRODUCTS = [
  { id: "PRD-1001", name: "Handloom Cotton Saree", sku: "SAR-CTN-001", category: "Sarees", brand: "UNGAL JAULEE Heritage", fabric: "100% Pure Cotton", color: "Maroon & Gold", size: "Free", stock: 84, price: 1899, discount: 10, status: "Active", img: "/saree.png", hsn: "5208" },
  { id: "PRD-1002", name: "Linen Formal Shirt", sku: "SHT-LIN-014", category: "Men's Wear", brand: "Urban Weave", fabric: "Pure Linen", color: "Sky Blue", size: "L", stock: 6, price: 1299, discount: 0, status: "Low Stock", img: "/mens_wear.png", hsn: "6205" },
  { id: "PRD-1003", name: "Embroidered Anarkali Kurti", sku: "KUR-EMB-027", category: "Kurtis & Ethnic", brand: "UNGAL JAULEE Heritage", fabric: "Georgette", color: "Emerald Green", size: "M", stock: 42, price: 2199, discount: 15, status: "Active", img: "/kurti.png", hsn: "6204" },
  { id: "PRD-1004", name: "Kids Printed Frock", sku: "KID-FRK-009", category: "Kids Wear", brand: "Little Loom", fabric: "Cotton Blend", color: "Sunshine Yellow", size: "6-7Y", stock: 0, price: 799, discount: 5, status: "Out of Stock", img: "/kids_wear.png", hsn: "6209" },
  { id: "PRD-1005", name: "King Size Bedsheet Set", sku: "HOM-BED-002", category: "Home Linen", brand: "Cozy Nest", fabric: "300 TC Cotton Satin", color: "Indigo Blue", size: "King", stock: 130, price: 2599, discount: 20, status: "Active", img: "/home_linen.png", hsn: "6302" },
  { id: "PRD-1006", name: "Men's Denim Jacket", sku: "JKT-DNM-031", category: "Men's Wear", brand: "Urban Weave", fabric: "Heavy Denim", color: "Dark Wash Blue", size: "XL", stock: 18, price: 2999, discount: 0, status: "Active", img: "/mens_wear.png", hsn: "6201" },
  { id: "PRD-1007", name: "Silk Blend Dupatta", sku: "DUP-SLK-005", category: "Kurtis & Ethnic", brand: "UNGAL JAULEE Heritage", fabric: "Chanderi Silk Blend", color: "Royal Gold", size: "Free", stock: 9, price: 899, discount: 0, status: "Low Stock", img: "/kurti.png", hsn: "6214" },
  { id: "PRD-1008", name: "Formal Trousers", sku: "TRS-FML-018", category: "Men's Wear", brand: "Urban Weave", fabric: "Poly-Viscose", color: "Charcoal Grey", size: "34", stock: 55, price: 1499, discount: 12, status: "Active", img: "/mens_wear.png", hsn: "6203" },
  { id: "PRD-1009", name: "Banarasi Silk Saree", sku: "SAR-SLK-088", category: "Sarees", brand: "UNGAL JAULEE Heritage", fabric: "Katan Silk", color: "Magenta Pink", size: "Free", stock: 15, price: 6499, discount: 5, status: "Active", img: "/saree.png", hsn: "5007" },
  { id: "PRD-1010", name: "Cotton Casual Shorts", sku: "SHT-CAS-004", category: "Men's Wear", brand: "Urban Weave", fabric: "Chino Cotton", color: "Olive Green", size: "32", stock: 68, price: 999, discount: 15, status: "Active", img: "/mens_wear.png", hsn: "6203" },
  { id: "PRD-1011", name: "Raw Silk Fabric Roll", sku: "FAB-SLK-001", category: "Fabric Rolls", brand: "Coop Weaves", fabric: "Raw Silk", color: "Natural Beige", size: "Roll", stock: 45, price: 899, discount: 5, status: "Active", img: "/fabric_roll.png", hsn: "5007" },
  { id: "PRD-1012", name: "Organic Cotton Fabric Roll", sku: "FAB-CTN-002", category: "Fabric Rolls", brand: "EcoLoom", fabric: "100% Organic Cotton", color: "Ivory White", size: "Roll", stock: 120, price: 499, discount: 0, status: "Active", img: "/fabric_roll.png", hsn: "5208" },
  { id: "PRD-1013", name: "Kanchipuram Pure Zari Silk Saree", sku: "SAR-SLK-105", category: "Sarees", brand: "UNGAL JAULEE Heritage", fabric: "Pure Katan Silk", color: "Mustard Gold", size: "Free", stock: 12, price: 8599, discount: 8, status: "Active", img: "/saree.png", hsn: "5007" },
  { id: "PRD-1014", name: "Khadi Cotton Kurta", sku: "SHT-KHD-009", category: "Men's Wear", brand: "Rural Looms", fabric: "100% Khadi Cotton", color: "Natural White", size: "M", stock: 35, price: 1199, discount: 0, status: "Active", img: "/mens_wear.png", hsn: "6205" },
  { id: "PRD-1015", name: "Georgette Straight Fit Kurti", sku: "KUR-GEO-042", category: "Kurtis & Ethnic", brand: "Coop Weaves", fabric: "Premium Georgette", color: "Peach Blossom", size: "S", stock: 28, price: 1699, discount: 10, status: "Active", img: "/kurti.png", hsn: "6204" },
  { id: "PRD-1016", name: "Traditional Boys Veshti Kurta Set", sku: "KID-VES-021", category: "Kids Wear", brand: "Little Loom", fabric: "Pure Cotton", color: "Cream & Gold border", size: "4-5Y", stock: 15, price: 999, discount: 0, status: "Active", img: "/kids_wear.png", hsn: "6209" },
  { id: "PRD-1017", name: "Pure Linen Cushion Cover Set", sku: "HOM-CUS-014", category: "Home Linen", brand: "Cozy Nest", fabric: "Pure Organic Linen", color: "Clay Rust & Beige", size: "16x16", stock: 95, price: 699, discount: 15, status: "Active", img: "/home_linen.png", hsn: "6302" },
  { id: "PRD-1018", name: "Premium Twill Cotton Denim Roll", sku: "FAB-DNM-008", category: "Fabric Rolls", brand: "EcoLoom", fabric: "100% Cotton Twill", color: "Indigo Dark", size: "Roll", stock: 30, price: 799, discount: 0, status: "Active", img: "/fabric_roll.png", hsn: "5208" },
  { id: "PRD-1019", name: "Banarasi Brocade Lehenga Panel", sku: "KUR-BRO-053", category: "Kurtis & Ethnic", brand: "UNGAL JAULEE Heritage", fabric: "Silk Brocade", color: "Royal Blue & Zari", size: "Free", stock: 8, price: 4599, discount: 5, status: "Low Stock", img: "/kurti.png", hsn: "6204" },
  { id: "PRD-1020", name: "Cotton Waffle Bath Towel Set", sku: "HOM-TWL-003", category: "Home Linen", brand: "Cozy Nest", fabric: "Waffle Weave Cotton", color: "Sage Green", size: "Standard", stock: 150, price: 1099, discount: 20, status: "Active", img: "/home_linen.png", hsn: "6302" },
];

export const RECENT_ORDERS = [
  { id: "#TX10245", customer: "Ananya Rao", email: "ananya.rao@mail.com", date: "20 Jul 2026", items: 3, amount: 4599, status: "Delivered", paymentMethod: "UPI", trackingNo: "AWB9921041" },
  { id: "#TX10246", customer: "Karthik Iyer", email: "karthik.iyer@mail.com", date: "20 Jul 2026", items: 1, amount: 1299, status: "Processing", paymentMethod: "Credit Card", trackingNo: "AWB9921042" },
  { id: "#TX10247", customer: "Priya Sharma", email: "priya.sharma@mail.com", date: "19 Jul 2026", items: 2, amount: 3198, status: "Shipped", paymentMethod: "Net Banking", trackingNo: "AWB9921043" },
  { id: "#TX10248", customer: "Mohammed Faiz", email: "faiz.m@mail.com", date: "19 Jul 2026", items: 4, amount: 6299, status: "Pending", paymentMethod: "COD", trackingNo: "AWB9921044" },
  { id: "#TX10249", customer: "Divya Menon", email: "divya.menon@mail.com", date: "18 Jul 2026", items: 1, amount: 899, status: "Cancelled", paymentMethod: "UPI", trackingNo: "—" },
  { id: "#TX10250", customer: "Rahul Verma", email: "rahul.verma@mail.com", date: "18 Jul 2026", items: 2, amount: 2599, status: "Delivered", paymentMethod: "Credit Card", trackingNo: "AWB9921045" },
  { id: "#TX10251", customer: "Sneha Kulkarni", email: "sneha.k@mail.com", date: "17 Jul 2026", items: 5, amount: 8950, status: "Return Requested", paymentMethod: "UPI", trackingNo: "AWB9921046" },
];

export const CUSTOMERS = [
  { id: "CUST-501", name: "Ananya Rao", email: "ananya.rao@mail.com", phone: "+91 98450 12345", city: "Bengaluru", orders: 14, spent: 42890, rewardPoints: 1240, joined: "Mar 2024", status: "VIP" },
  { id: "CUST-502", name: "Karthik Iyer", email: "karthik.iyer@mail.com", phone: "+91 98840 67890", city: "Chennai", orders: 3, spent: 5980, rewardPoints: 180, joined: "Jun 2026", status: "Regular" },
  { id: "CUST-503", name: "Priya Sharma", email: "priya.sharma@mail.com", phone: "+91 98110 54321", city: "New Delhi", orders: 22, spent: 68420, rewardPoints: 2450, joined: "Nov 2023", status: "VIP" },
  { id: "CUST-504", name: "Mohammed Faiz", email: "faiz.m@mail.com", phone: "+91 97400 98765", city: "Hyderabad", orders: 8, spent: 19870, rewardPoints: 560, joined: "Jan 2025", status: "Regular" },
  { id: "CUST-505", name: "Divya Menon", email: "divya.menon@mail.com", phone: "+91 94470 11223", city: "Kochi", orders: 1, spent: 899, rewardPoints: 20, joined: "Jul 2026", status: "New" },
  { id: "CUST-506", name: "Rahul Verma", email: "rahul.verma@mail.com", phone: "+91 98200 44556", city: "Mumbai", orders: 6, spent: 14200, rewardPoints: 410, joined: "Feb 2025", status: "Regular" },
];

export const CATEGORIES = [
  { id: "CAT-1", name: "Sarees", sub: ["Cotton", "Silk", "Handloom", "Banarasi", "Printed"], products: 320, active: true, featured: true, image: "/saree.png" },
  { id: "CAT-2", name: "Men's Wear", sub: ["Shirts", "Trousers", "Jackets", "Ethnic Kurta", "Shorts"], products: 410, active: true, featured: true, image: "/mens_wear.png" },
  { id: "CAT-3", name: "Kurtis & Ethnic", sub: ["Anarkali", "Straight Fit", "Dupattas", "Lehengas"], products: 380, active: true, featured: false, image: "/kurti.png" },
  { id: "CAT-4", name: "Kids Wear", sub: ["Frocks", "Boys Sets", "Infant Suits", "Traditional"], products: 160, active: true, featured: false, image: "/kids_wear.png" },
  { id: "CAT-5", name: "Home Linen", sub: ["Bedsheets", "Curtains", "Cushion Covers", "Towels"], products: 118, active: true, featured: false, image: "/home_linen.png" },
  { id: "CAT-6", name: "Fabric Rolls", sub: ["Raw Silk", "Organic Cotton", "Chiffon", "Velvet"], products: 95, active: true, featured: false, image: "/fabric_roll.png" },
];

export const COUPONS = [
  { code: "FEST20", type: "Percentage", value: "20%", minPurchase: "₹999", usage: "412 / 1000", expiry: "31 Aug 2026", status: "Active" },
  { code: "FLAT150", type: "Flat", value: "₹150", minPurchase: "₹799", usage: "890 / 900", expiry: "05 Aug 2026", status: "Active" },
  { code: "FREESHIP", type: "Free Shipping", value: "—", minPurchase: "₹499", usage: "1240 / ∞", expiry: "No Expiry", status: "Active" },
  { code: "WELCOME10", type: "Percentage", value: "10%", minPurchase: "None", usage: "2110 / 5000", expiry: "Expired", status: "Expired" },
  { code: "SILKDISCOUNT", type: "Percentage", value: "25%", minPurchase: "₹2,499", usage: "145 / 500", expiry: "15 Sep 2026", status: "Active" },
];

export const RETURNS = [
  { id: "RT-3391", order: "#TX10201", customer: "Sneha Kulkarni", reason: "Size Issue (Too Large)", status: "Pending", refund: "₹1,299", date: "21 Jul 2026" },
  { id: "RT-3392", order: "#TX10188", customer: "Arjun Nair", reason: "Damaged Fabric Tear", status: "Approved", refund: "₹2,599", date: "20 Jul 2026" },
  { id: "RT-3393", order: "#TX10175", customer: "Meera Pillai", reason: "Wrong Item Shipped", status: "Refunded", refund: "₹899", date: "19 Jul 2026" },
  { id: "RT-3394", order: "#TX10160", customer: "Vikram Singh", reason: "Not as Described in Image", status: "Rejected", refund: "₹1,899", date: "18 Jul 2026" },
];

export const ROLES = [
  { id: "ROL-1", name: "Super Admin", users: 1, description: "Full system access to all store operations, finance, and settings" },
  { id: "ROL-2", name: "Admin", users: 3, description: "Full access to products, orders, inventory, and marketing" },
  { id: "ROL-3", name: "Inventory Manager", users: 4, description: "Stock adjustments, warehouse transfers, and supplier management" },
  { id: "ROL-4", name: "Sales & Order Manager", users: 2, description: "Order processing, shipping label generation, and returns processing" },
  { id: "ROL-5", name: "Marketing Manager", users: 2, description: "Manage coupons, promotional banners, blogs, and discounts" },
  { id: "ROL-6", name: "Support Executive", users: 6, description: "View customer history, track order status, and log tickets" },
];

export const PERMISSIONS = [
  "Dashboard", "Products", "Categories", "Inventory", "Orders",
  "Customers", "Coupons", "Marketing", "Blogs", "Reports",
  "GST & Invoices", "Returns", "Roles", "Settings"
];

export const BLOGS = [
  { id: "BLOG-101", title: "10 Essential Tips to Care for Handloom Cotton Sarees", category: "Fabric Care", author: "UNGAL JAULEE Editorial", views: 4230, date: "15 Jul 2026", status: "Published" },
  { id: "BLOG-102", title: "Upcoming Festive Fashion Trends for Diwale & Onam 2026", category: "Trends", author: "Meera Sen", views: 8910, date: "10 Jul 2026", status: "Published" },
  { id: "BLOG-103", title: "Understanding Thread Counts: 200 TC vs 300 TC Bedsheets", category: "Home Linen", author: "Rajesh K.", views: 1840, date: "02 Jul 2026", status: "Published" },
  { id: "BLOG-104", title: "Sustainable Weaving: How We Partner with Artisan Weavers", category: "Brand Story", author: "UNGAL JAULEE Heritage", views: 650, date: "20 Jul 2026", status: "Draft" },
];

export const MARKETING = [
  { id: "MKT-01", name: "Monsoon Festive Handloom Sale", channel: "Website Banner + Instagram", impressions: "1.4M", clicks: "48.2K", conversions: 1240, status: "Active" },
  { id: "MKT-02", name: "New Linen Collection Launch SMS Broadcast", channel: "SMS Campaign", impressions: "150K", clicks: "12.5K", conversions: 420, status: "Active" },
  { id: "MKT-03", name: "VIP Customer Loyalty Reward Email Blast", channel: "Email Newsletter", impressions: "2.2K", clicks: "890", conversions: 195, status: "Completed" },
];

export const GST_INVOICES = [
  { id: "INV-2026-0891", order: "#TX10245", customer: "Ananya Rao", gstin: "29AABCU9603R1ZM", hsn: "5208", subtotal: 3897, gstRate: "5%", taxAmount: 194.85, total: 4091.85, status: "Paid", date: "20 Jul 2026" },
  { id: "INV-2026-0892", order: "#TX10246", customer: "Karthik Iyer", gstin: "33AAACG1234F1Z8", hsn: "6205", subtotal: 1159, gstRate: "12%", taxAmount: 139.08, total: 1298.08, status: "Paid", date: "20 Jul 2026" },
  { id: "INV-2026-0893", order: "#TX10247", customer: "Priya Sharma", gstin: "07AAAAA0000A1Z5", hsn: "6204", subtotal: 2710, gstRate: "12%", taxAmount: 325.20, total: 3035.20, status: "Paid", date: "19 Jul 2026" },
];

export const WAREHOUSES = [
  { id: "WH-1", name: "Chennai Main Warehouse", location: "Guindy Industrial Estate, Chennai", capacity: "45,000 units", occupied: "32,400 units (72%)", manager: "Senthil Kumar" },
  { id: "WH-2", name: "Bengaluru Regional Hub", location: "Peenya Industrial Area, Bengaluru", capacity: "30,000 units", occupied: "21,100 units (70%)", manager: "Ramesh Reddy" },
  { id: "WH-3", name: "Mumbai Fulfillment Center", location: "Bhiwandi Logistics Park, Mumbai", capacity: "50,000 units", occupied: "41,800 units (83%)", manager: "Nitin Patil" },
  { id: "WH-4", name: "Delhi NCR Depot", location: "Gurugram Sec-37, Haryana", capacity: "25,000 units", occupied: "14,200 units (56%)", manager: "Amit Saxena" },
];
