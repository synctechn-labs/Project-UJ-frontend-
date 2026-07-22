import React, { useState } from "react";
import { Search, UserPlus, Award, Mail, Phone, MapPin, Eye } from "lucide-react";
import { CUSTOMERS } from "../data/mockData";
import { Card, Table, Row, Td, Badge, Button, Drawer } from "../components/common/Primitives";

export function CustomersPage({ notify }) {
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filtered = CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <Card noPad>
        {/* Header Bar */}
        <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Customer Directory</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{filtered.length} customers shown of 2,210 total</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 w-64">
              <Search size={15} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, city..."
                className="bg-transparent outline-none text-xs w-full text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
              />
            </div>
            <Button variant="primary" size="sm" icon={UserPlus} onClick={() => notify("Add customer form opened")}>
              Add Customer
            </Button>
          </div>
        </div>

        {/* Customer Table */}
        <div className="p-5">
          <Table headers={["Customer", "Contact & City", "Orders", "Lifetime Spent", "Reward Points", "Tier Status", "Joined", "Actions"]}>
            {filtered.map((c) => (
              <Row key={c.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 text-white flex items-center justify-center font-extrabold text-xs shadow-md">
                      {c.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-100 text-xs">{c.name}</p>
                      <p className="text-[10px] text-slate-400">{c.id}</p>
                    </div>
                  </div>
                </Td>
                <Td>
                  <div className="text-xs">
                    <p className="text-slate-600 dark:text-slate-300 font-medium">{c.email}</p>
                    <p className="text-[10px] text-slate-400">{c.phone} · {c.city}</p>
                  </div>
                </Td>
                <Td className="font-bold text-xs">{c.orders} orders</Td>
                <Td className="font-extrabold text-xs text-indigo-600 dark:text-indigo-400">
                  ₹{c.spent.toLocaleString("en-IN")}
                </Td>
                <Td>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                    <Award size={13} /> {c.rewardPoints} pts
                  </span>
                </Td>
                <Td><Badge status={c.status} /></Td>
                <Td className="text-xs">{c.joined}</Td>
                <Td>
                  <button
                    onClick={() => setSelectedCustomer(c)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                  >
                    <Eye size={15} />
                  </button>
                </Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>

      {/* Customer Profile Drawer */}
      {selectedCustomer && (
        <Drawer open={!!selectedCustomer} title="Customer Profile" onClose={() => setSelectedCustomer(null)}>
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-tr from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50">
              <div className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center font-extrabold text-lg shadow-lg">
                {selectedCustomer.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-100">{selectedCustomer.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge status={selectedCustomer.status} />
                  <span className="text-slate-400">Member since {selectedCustomer.joined}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40">
              <div>
                <p className="text-slate-400">Total Spent</p>
                <p className="font-extrabold text-sm text-indigo-600 dark:text-indigo-400">₹{selectedCustomer.spent.toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-slate-400">Reward Balance</p>
                <p className="font-extrabold text-sm text-amber-500">{selectedCustomer.rewardPoints} pts</p>
              </div>
              <div>
                <p className="text-slate-400">Total Orders</p>
                <p className="font-bold">{selectedCustomer.orders} orders</p>
              </div>
              <div>
                <p className="text-slate-400">Primary City</p>
                <p className="font-bold">{selectedCustomer.city}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-slate-700 dark:text-slate-300">Contact Information</h5>
              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-2"><Mail size={14} className="text-slate-400" /> {selectedCustomer.email}</p>
                <p className="flex items-center gap-2"><Phone size={14} className="text-slate-400" /> {selectedCustomer.phone}</p>
                <p className="flex items-center gap-2"><MapPin size={14} className="text-slate-400" /> {selectedCustomer.city}, India</p>
              </div>
            </div>

            <div className="pt-4 flex gap-2">
              <Button variant="primary" className="flex-1 justify-center" onClick={() => { setSelectedCustomer(null); notify(`Reward discount code sent to ${selectedCustomer.email}`); }}>
                Send Discount Code
              </Button>
              <Button variant="outline" onClick={() => setSelectedCustomer(null)}>Close</Button>
            </div>
          </div>
        </Drawer>
      )}
    </div>
  );
}
