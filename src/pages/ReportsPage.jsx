import React from "react";
import { BarChart3, Download, TrendingUp, PieChart as PieIcon } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Card, SectionTitle, Button } from "../components/common/Primitives";

export function ReportsPage({ notify }) {
  const fabricData = [
    { fabric: "Cotton Handloom", sales: 18.4 },
    { fabric: "Katan Silk", sales: 12.8 },
    { fabric: "Linen", sales: 9.2 },
    { fabric: "Georgette", sales: 5.1 },
    { fabric: "Poly-Blend", sales: 2.7 },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-extrabold text-lg text-slate-800 dark:text-slate-100">Reports & Financial Analytics</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Deep-dive into sales metrics by fabric material & regions</p>
        </div>
        <Button variant="outline" size="sm" icon={Download} onClick={() => notify("Annual financial report exported (PDF)")}>
          Download Full Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <SectionTitle title="Sales by Fabric Material (₹Lakhs)" />
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={fabricData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" vertical={false} />
              <XAxis dataKey="fabric" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Bar dataKey="sales" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle title="Geographical Revenue Share" />
          <div className="space-y-3 pt-2 text-xs">
            {[
              { region: "South India (Tamil Nadu, Karnataka, AP, Kerala)", share: "54%", amount: "₹26.0L" },
              { region: "West India (Maharashtra, Gujarat)", share: "22%", amount: "₹10.6L" },
              { region: "North India (Delhi NCR, Punjab, UP)", share: "16%", amount: "₹7.7L" },
              { region: "East & International Shipping", share: "8%", amount: "₹3.9L" },
            ].map((r, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{r.region}</p>
                  <p className="text-[10px] text-slate-400">Volume share {r.share}</p>
                </div>
                <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{r.amount}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
