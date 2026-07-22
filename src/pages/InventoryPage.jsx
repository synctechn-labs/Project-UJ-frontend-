import React, { useState } from "react";
import { Boxes, AlertTriangle, Package2, ShoppingBag, Plus, ArrowUpRight, ArrowDownRight, Warehouse } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { PRODUCTS, WAREHOUSES } from "../data/mockData";
import { Card, SectionTitle, Button, KPICard, Table, Row, Td, Modal } from "../components/common/Primitives";

export function InventoryPage({ notify }) {
  const [showAdjustModal, setShowAdjustModal] = useState(false);

  const stockData = [
    { name: "In Stock", value: PRODUCTS.filter((p) => p.stock > 10).length, color: "#10b981" },
    { name: "Low Stock", value: PRODUCTS.filter((p) => p.stock > 0 && p.stock <= 10).length, color: "#f59e0b" },
    { name: "Out of Stock", value: PRODUCTS.filter((p) => p.stock === 0).length, color: "#ef4444" },
  ];

  const movements = [
    { p: "Handloom Cotton Saree", w: "Chennai WH-1", type: "Purchase Stock Entry", qty: "+120", date: "20 Jul 2026", ref: "PO-8821" },
    { p: "Linen Formal Shirt", w: "Bengaluru WH-2", type: "Inter-Warehouse Transfer Out", qty: "-30", date: "19 Jul 2026", ref: "TR-4401" },
    { p: "King Size Bedsheet Set", w: "Chennai WH-1", type: "Customer Order Sale", qty: "-14", date: "19 Jul 2026", ref: "ORD-#TX10245" },
    { p: "Silk Blend Dupatta", w: "Mumbai WH-3", type: "Audit Adjustment", qty: "-5", date: "18 Jul 2026", ref: "ADJ-0012" },
    { p: "Banarasi Silk Saree", w: "Delhi WH-4", type: "Supplier Delivery", qty: "+45", date: "17 Jul 2026", ref: "PO-8819" },
  ];

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={Boxes} label="Total Stock Units" value="18,240" trend="+4.2%" trendUp tint="bg-indigo-600" />
        <KPICard icon={AlertTriangle} label="Low Stock SKUs" value="18" trend="Reorder needed" tint="bg-amber-500" />
        <KPICard icon={Package2} label="Out of Stock SKUs" value="6" trend="Action required" tint="bg-rose-500" />
        <KPICard icon={Warehouse} label="Regional Warehouses" value="4" trend="100% Active" trendUp tint="bg-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Movements Log */}
        <Card className="lg:col-span-2" noPad>
          <div className="p-5 pb-0">
            <SectionTitle
              title="Stock Movement Log"
              subtitle="Real-time physical inventory adjustments"
              action={<Button variant="outline" size="sm" icon={Plus} onClick={() => setShowAdjustModal(true)}>Adjust Stock</Button>}
            />
          </div>
          <div className="p-5">
            <Table headers={["Product", "Warehouse", "Movement Type", "Qty", "Date", "Ref ID"]}>
              {movements.map((r, i) => (
                <Row key={i}>
                  <Td className="font-bold text-slate-800 dark:text-slate-200 text-xs">{r.p}</Td>
                  <Td className="text-xs">{r.w}</Td>
                  <Td className="text-xs">{r.type}</Td>
                  <Td className={`font-bold text-xs ${r.qty.startsWith("+") ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500 dark:text-rose-400"}`}>
                    {r.qty}
                  </Td>
                  <Td className="text-xs">{r.date}</Td>
                  <Td className="text-xs font-mono">{r.ref}</Td>
                </Row>
              ))}
            </Table>
          </div>
        </Card>

        {/* Stock Health Donut */}
        <Card>
          <SectionTitle title="Inventory Health Ratio" />
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={stockData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={4}>
                {stockData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {stockData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="text-slate-800 dark:text-slate-100">{s.value} SKUs</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Regional Warehouses Occupancy */}
      <Card>
        <SectionTitle title="Regional Warehouses Status" subtitle="Storage capacities across India" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WAREHOUSES.map((w) => (
            <div key={w.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
              <div className="flex items-center justify-between">
                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-100">{w.name}</h5>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">Online</span>
              </div>
              <p className="text-[10px] text-slate-400">{w.location}</p>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-500">Occupancy</span>
                  <span className="font-bold">{w.occupied}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-600 overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: w.occupied.match(/\d+%/)?.[0] || "70%" }} />
                </div>
              </div>
              <p className="text-[10px] text-slate-400 pt-1">Manager: <span className="font-semibold text-slate-600 dark:text-slate-300">{w.manager}</span></p>
            </div>
          ))}
        </div>
      </Card>

      {/* Modal Stock Adjustment */}
      {showAdjustModal && (
        <Modal open={showAdjustModal} title="Record Inventory Adjustment" onClose={() => setShowAdjustModal(false)}>
          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-500">Target Product</label>
              <select className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium">
                {PRODUCTS.map((p) => (
                  <option key={p.id}>{p.name} ({p.sku})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-500">Warehouse Location</label>
              <select className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium">
                {WAREHOUSES.map((w) => (
                  <option key={w.id}>{w.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-500">Adjustment Type</label>
              <select className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium">
                <option>Purchase Stock Entry (+)</option>
                <option>Audit Stock Reduction (-)</option>
                <option>Inter-Warehouse Transfer (-)</option>
                <option>Damaged Goods Write-off (-)</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-500">Quantity Units</label>
              <input type="number" placeholder="e.g. 50" className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium" />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowAdjustModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => { setShowAdjustModal(false); notify("Stock adjustment saved successfully!"); }}>Save Adjustment</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
