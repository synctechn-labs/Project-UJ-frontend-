import React from "react";
import {
  IndianRupee, DollarSign, ShoppingCart, ShoppingBag, Users, Package,
  AlertTriangle, RotateCcw, ChevronRight, Plus, FileText, Ticket, Megaphone,
  CheckCircle2
} from "lucide-react";
import {
  AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  monthlySales, revenueAnalytics, ordersByStatus, topCategories,
  customerGrowth, PRODUCTS, RECENT_ORDERS, CUSTOMERS
} from "../data/mockData";
import { Card, SectionTitle, Button, KPICard, Table, Row, Td, Badge } from "../components/common/Primitives";

export function DashboardPage({ setActiveTab, notify }) {
  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={IndianRupee} label="Total Revenue" value="₹48.2L" trend="12.4%" trendUp tint="bg-indigo-600" />
        <KPICard icon={DollarSign} label="Today's Revenue" value="₹1.84L" trend="6.1%" trendUp tint="bg-emerald-600" />
        <KPICard icon={ShoppingCart} label="Total Orders" value="9,842" trend="8.9%" trendUp tint="bg-indigo-500" />
        <KPICard icon={ShoppingBag} label="Pending Orders" value="64" trend="2.3%" tint="bg-amber-500" />
        <KPICard icon={Users} label="Customers" value="2,210" trend="14.2%" trendUp tint="bg-emerald-500" />
        <KPICard icon={Package} label="Active Catalog SKUs" value="1,368" trend="3.1%" trendUp tint="bg-indigo-600" />
        <KPICard icon={AlertTriangle} label="Low Stock SKUs" value="18" trend="4 new" tint="bg-amber-600" />
        <KPICard icon={RotateCcw} label="Return Requests" value="27" trend="1.2%" tint="bg-rose-500" />
      </div>

      {/* Main Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <SectionTitle title="Monthly Sales & Revenue" subtitle="Revenue (₹Lakhs) vs order volumes over 7 months" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlySales}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }} />
              <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fill="url(#salesGrad)" name="Sales (₹L)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle title="Orders Breakdown" subtitle="Distribution by order status" />
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={ordersByStatus} dataKey="value" nameKey="name" innerRadius={50} outerRadius={75} paddingAngle={4}>
                {ordersByStatus.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {ordersByStatus.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{s.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Main Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card>
          <SectionTitle title="Weekly Revenue Trend" subtitle="Daily revenue (₹Lakhs)" />
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: "#10b981" }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle title="Top Selling Categories" subtitle="Product volume sold" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topCategories} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Bar dataKey="value" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle title="Customer Growth" subtitle="Registered user acquisition" />
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={customerGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Line type="monotone" dataKey="customers" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Orders Table & Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2" noPad>
          <div className="p-5 pb-0">
            <SectionTitle
              title="Recent Orders"
              action={
                <Button variant="ghost" size="sm" onClick={() => setActiveTab("orders")}>
                  View all <ChevronRight size={13} />
                </Button>
              }
            />
          </div>
          <div className="p-5 pt-0">
            <Table headers={["Order ID", "Customer", "Date", "Items", "Amount", "Status"]}>
              {RECENT_ORDERS.map((o) => (
                <Row key={o.id}>
                  <Td className="font-bold text-slate-800 dark:text-slate-200">{o.id}</Td>
                  <Td>{o.customer}</Td>
                  <Td className="text-xs">{o.date}</Td>
                  <Td className="text-xs font-semibold">{o.items} items</Td>
                  <Td className="font-bold">₹{o.amount.toLocaleString("en-IN")}</Td>
                  <Td><Badge status={o.status} /></Td>
                </Row>
              ))}
            </Table>
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <SectionTitle title="Low Stock Warnings" />
            <div className="space-y-3">
              {PRODUCTS.filter((p) => p.status !== "Active").slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm p-2 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{p.img}</span>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 text-xs">{p.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{p.sku}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${p.stock === 0 ? "text-rose-500" : "text-amber-500"}`}>
                    {p.stock === 0 ? "Out of Stock" : `${p.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionTitle title="Quick Action Center" />
            <div className="grid grid-cols-2 gap-2.5">
              <Button variant="primary" size="sm" icon={Plus} className="justify-center" onClick={() => setActiveTab("products")}>Add Product</Button>
              <Button variant="emerald" size="sm" icon={FileText} className="justify-center" onClick={() => setActiveTab("gst")}>New Invoice</Button>
              <Button variant="ghost" size="sm" icon={Ticket} className="justify-center" onClick={() => setActiveTab("coupons")}>Add Coupon</Button>
              <Button variant="ghost" size="sm" icon={Megaphone} className="justify-center" onClick={() => setActiveTab("marketing")}>New Banner</Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Grid: Recent Customers & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <SectionTitle title="VIP & Recent Customers" action={<Button variant="ghost" size="sm" onClick={() => setActiveTab("customers")}>View Roster</Button>} />
          <div className="space-y-3">
            {CUSTOMERS.slice(0, 5).map((c) => (
              <div key={c.email} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{c.name}</p>
                      <Badge status={c.status} />
                    </div>
                    <p className="text-[11px] text-slate-400">{c.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">₹{c.spent.toLocaleString("en-IN")}</p>
                  <p className="text-[10px] text-slate-400">{c.orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Store System Activity" />
          <div className="space-y-3">
            {[
              { icon: AlertTriangle, text: "5 products identified below reorder threshold", tint: "text-amber-500 bg-amber-50 dark:bg-amber-950/50", time: "10m ago" },
              { icon: ShoppingCart, text: "New wholesale order #TX10248 received", tint: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/50", time: "45m ago" },
              { icon: RotateCcw, text: "Return request RT-3391 awaiting store manager approval", tint: "text-rose-500 bg-rose-50 dark:bg-rose-950/50", time: "2h ago" },
              { icon: CheckCircle2, text: "Payout of ₹2.4L settled to bank account", tint: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50", time: "5h ago" },
            ].map((n, i) => (
              <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/30">
                <div className={`p-2 rounded-lg ${n.tint}`}>
                  <n.icon size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{n.text}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
