import React, { useState } from "react";
import { Ticket, Plus, Tag, Calendar, Percent } from "lucide-react";
import { COUPONS } from "../data/mockData";
import { Card, SectionTitle, Button, Table, Row, Td, Badge, Modal } from "../components/common/Primitives";

export function CouponsPage({ notify }) {
  const [coupons, setCoupons] = useState(COUPONS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCoupon, setNewCoupon] = useState({ code: "", type: "Percentage", value: "15%", minPurchase: "₹999", expiry: "30 Sep 2026" });

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!newCoupon.code) return;
    const created = {
      ...newCoupon,
      code: newCoupon.code.toUpperCase(),
      usage: "0 / 1000",
      status: "Active"
    };
    setCoupons([created, ...coupons]);
    setShowAddModal(false);
    notify(`Coupon "${created.code}" created!`);
    setNewCoupon({ code: "", type: "Percentage", value: "15%", minPurchase: "₹999", expiry: "30 Sep 2026" });
  };

  return (
    <div className="space-y-5">
      <Card noPad>
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Coupons & Promotional Offers</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Manage store discounts and promo codes</p>
          </div>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddModal(true)}>
            Create Coupon
          </Button>
        </div>

        <div className="p-5">
          <Table headers={["Coupon Code", "Discount Type", "Discount Value", "Min Purchase", "Usage Limit", "Expiry Date", "Status"]}>
            {coupons.map((c) => (
              <Row key={c.code}>
                <Td className="font-bold font-mono text-indigo-600 dark:text-indigo-400 text-xs">{c.code}</Td>
                <Td className="text-xs">{c.type}</Td>
                <Td className="font-extrabold text-xs text-slate-800 dark:text-slate-100">{c.value}</Td>
                <Td className="text-xs">{c.minPurchase}</Td>
                <Td className="text-xs font-semibold">{c.usage}</Td>
                <Td className="text-xs">{c.expiry}</Td>
                <Td><Badge status={c.status} /></Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>

      {/* Add Coupon Modal */}
      {showAddModal && (
        <Modal open={showAddModal} title="Create Promotional Coupon" onClose={() => setShowAddModal(false)}>
          <form onSubmit={handleAddCoupon} className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-500">Coupon Code</label>
              <input
                required
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                placeholder="e.g. DIWALI25"
                className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-bold uppercase"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-500">Discount Type</label>
                <select
                  value={newCoupon.type}
                  onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                >
                  <option>Percentage</option>
                  <option>Flat Discount</option>
                  <option>Free Shipping</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-500">Discount Value</label>
                <input
                  value={newCoupon.value}
                  onChange={(e) => setNewCoupon({ ...newCoupon, value: e.target.value })}
                  placeholder="e.g. 25% or ₹250"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
            </div>
            <div>
              <label className="font-bold text-slate-500">Min Purchase Requirement</label>
              <input
                value={newCoupon.minPurchase}
                onChange={(e) => setNewCoupon({ ...newCoupon, minPurchase: e.target.value })}
                placeholder="e.g. ₹1,499"
                className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
              />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Activate Coupon</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
