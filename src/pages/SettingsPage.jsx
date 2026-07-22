import React, { useState } from "react";
import { Settings, Save, Globe, Shield, Bell, DollarSign, Store } from "lucide-react";
import { Card, SectionTitle, Button } from "../components/common/Primitives";

export function SettingsPage({ notify }) {
  const [storeName, setStoreName] = useState("UNGAL JAULEE Heritage Weaves");
  const [gstin, setGstin] = useState("29AABCU9603R1ZM");
  const [currency, setCurrency] = useState("INR (₹)");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    notify("Store settings saved successfully!");
  };

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle title="General Store Profile & Settings" subtitle="Business details, GSTIN, currency, and notifications" />
        <form onSubmit={handleSave} className="space-y-4 text-xs max-w-2xl">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-500">Business / Store Name</label>
              <input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-bold text-sm text-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="font-bold text-slate-500">GSTIN Tax Registration Number</label>
              <input
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-mono text-sm font-bold text-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="font-bold text-slate-500">Primary Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-bold text-xs"
              >
                <option>INR (₹) - Indian Rupee</option>
                <option>USD ($) - US Dollar</option>
                <option>EUR (€) - Euro</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-500">Default Shipping Rate (₹)</label>
              <input
                defaultValue="99"
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-bold text-xs"
              />
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-700">
            <h5 className="font-bold text-slate-700 dark:text-slate-300">Notification Channels</h5>
            <label className="flex items-center gap-2 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="rounded accent-indigo-600"
              />
              Send automated order updates via Email & WhatsApp
            </label>
            <label className="flex items-center gap-2 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={lowStockAlerts}
                onChange={(e) => setLowStockAlerts(e.target.checked)}
                className="rounded accent-indigo-600"
              />
              Notify store manager when SKU stock drops below 10 units
            </label>
          </div>

          <div className="pt-4">
            <Button variant="primary" type="submit" icon={Save}>
              Save Preferences
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
