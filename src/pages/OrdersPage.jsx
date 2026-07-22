import React, { useState } from "react";
import {
  FileText, Printer, Eye, Search, Filter, CheckCircle2, Truck, CreditCard, X
} from "lucide-react";
import { RECENT_ORDERS } from "../data/mockData";
import { Card, Table, Row, Td, Badge, Button, Drawer, Modal } from "../components/common/Primitives";

export function OrdersPage({ notify }) {
  const [filter, setFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [invoiceModalOrder, setInvoiceModalOrder] = useState(null);
  const [shippingModalOrder, setShippingModalOrder] = useState(null);

  const filters = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Return Requested"];

  const filteredOrders = RECENT_ORDERS.filter((o) => {
    if (filter === "All") return true;
    return o.status === filter;
  });

  return (
    <div className="space-y-5">
      <Card noPad>
        {/* Header Controls */}
        <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Order Management</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{filteredOrders.length} orders found</p>
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${filter === f
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="p-5">
          <Table headers={["Order ID", "Customer", "Date", "Items", "Amount", "Payment", "Tracking AWB", "Status", "Actions"]}>
            {filteredOrders.map((o) => (
              <Row key={o.id}>
                <Td className="font-bold text-slate-800 dark:text-slate-200 text-xs">{o.id}</Td>
                <Td>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200 text-xs">{o.customer}</p>
                    <p className="text-[10px] text-slate-400">{o.email}</p>
                  </div>
                </Td>
                <Td className="text-xs">{o.date}</Td>
                <Td className="text-xs font-semibold">{o.items} items</Td>
                <Td className="font-extrabold text-xs">₹{o.amount.toLocaleString("en-IN")}</Td>
                <Td className="text-xs">{o.paymentMethod}</Td>
                <Td className="text-xs font-mono">{o.trackingNo}</Td>
                <Td><Badge status={o.status} /></Td>
                <Td>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setInvoiceModalOrder(o)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                      title="GST Tax Invoice"
                    >
                      <FileText size={15} />
                    </button>
                    <button
                      onClick={() => setShippingModalOrder(o)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                      title="Print Shipping Label"
                    >
                      <Printer size={15} />
                    </button>
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                      title="View Order Details"
                    >
                      <Eye size={15} />
                    </button>
                  </div>
                </Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>

      {/* Order Detail Drawer */}
      {selectedOrder && (
        <Drawer open={!!selectedOrder} title={`Order Summary ${selectedOrder.id}`} onClose={() => setSelectedOrder(null)}>
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
              <div>
                <p className="text-slate-400">Order Status</p>
                <Badge status={selectedOrder.status} />
              </div>
              <div className="text-right">
                <p className="text-slate-400">Order Total</p>
                <p className="font-extrabold text-indigo-600 text-sm">₹{selectedOrder.amount.toLocaleString("en-IN")}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-slate-700 dark:text-slate-300">Customer Details</h5>
              <div className="p-3 rounded-xl border border-slate-200/60 dark:border-slate-700 space-y-1">
                <p className="font-bold text-slate-800 dark:text-slate-100">{selectedOrder.customer}</p>
                <p className="text-slate-400">{selectedOrder.email}</p>
                <p className="text-slate-400">Shipping Address: #42, Indiranagar 100ft Road, Bengaluru 560038</p>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-slate-700 dark:text-slate-300">Shipment Tracking</h5>
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck size={18} />
                  <div>
                    <p className="font-bold">BlueDart Express</p>
                    <p className="text-[10px] font-mono">AWB: {selectedOrder.trackingNo}</p>
                  </div>
                </div>
                <Button variant="primary" size="sm" onClick={() => notify(`Tracking update dispatched for ${selectedOrder.trackingNo}`)}>
                  Track
                </Button>
              </div>
            </div>

            <div className="pt-4 flex gap-2">
              <Button variant="emerald" className="flex-1 justify-center" onClick={() => { setSelectedOrder(null); notify(`Order ${selectedOrder.id} marked as Shipped`); }}>
                Update Status
              </Button>
              <Button variant="outline" onClick={() => setSelectedOrder(null)}>Close</Button>
            </div>
          </div>
        </Drawer>
      )}

      {/* Invoice Modal Preview */}
      {invoiceModalOrder && (
        <Modal open={!!invoiceModalOrder} title={`Tax Invoice — ${invoiceModalOrder.id}`} onClose={() => setInvoiceModalOrder(null)}>
          <div className="space-y-4 text-xs font-mono">
            <div className="flex justify-between border-b pb-3 dark:border-slate-700">
              <div>
                <h4 className="font-bold text-sm text-indigo-600 font-sans">UNGAL JAULEE HERITAGE PVT LTD</h4>
                <p>GSTIN: 29AABCU9603R1ZM</p>
                <p>Guindy Industrial Estate, Chennai</p>
              </div>
              <div className="text-right">
                <p className="font-bold">INVOICE #{invoiceModalOrder.id.replace("#", "")}</p>
                <p>Date: {invoiceModalOrder.date}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="font-bold">Billed To: {invoiceModalOrder.customer}</p>
              <p>Email: {invoiceModalOrder.email}</p>
              <p>Payment Method: {invoiceModalOrder.paymentMethod}</p>
            </div>
            <div className="border-t border-b py-2 space-y-1 dark:border-slate-700">
              <div className="flex justify-between font-bold">
                <span>Description (HSN 5208)</span>
                <span>Amount</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Handloom Textile Goods ({invoiceModalOrder.items} items)</span>
                <span>₹{(invoiceModalOrder.amount * 0.95).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>CGST (2.5%) + SGST (2.5%)</span>
                <span>₹{(invoiceModalOrder.amount * 0.05).toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-sm text-slate-800 dark:text-slate-100">
              <span>Total Payable Amount</span>
              <span>₹{invoiceModalOrder.amount.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-end gap-2 pt-3 font-sans">
              <Button variant="outline" onClick={() => setInvoiceModalOrder(null)}>Close</Button>
              <Button variant="primary" icon={Printer} onClick={() => { setInvoiceModalOrder(null); notify("Invoice printed successfully!"); }}>Print Invoice</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Shipping Label Modal Preview */}
      {shippingModalOrder && (
        <Modal open={!!shippingModalOrder} title="Print Courier Shipping Label" onClose={() => setShippingModalOrder(null)}>
          <div className="p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl space-y-3 text-xs font-mono">
            <div className="flex justify-between border-b pb-2 dark:border-slate-700">
              <span className="font-bold text-sm font-sans">COURIER AIRWAY BILL</span>
              <span className="font-bold text-indigo-600">BLUEDART EXPRESS</span>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-sans">SHIP TO:</p>
              <p className="font-bold text-sm">{shippingModalOrder.customer}</p>
              <p>#42, Indiranagar 100ft Road, Bengaluru 560038</p>
              <p>Ph: +91 98450 12345</p>
            </div>
            <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-xl text-center">
              <p className="font-bold tracking-widest text-lg">{shippingModalOrder.trackingNo}</p>
              <p className="text-[9px] text-slate-400">||| | ||||| || |||||||| | |||</p>
            </div>
            <div className="flex justify-between text-[10px]">
              <span>ORDER: {shippingModalOrder.id}</span>
              <span>TYPE: {shippingModalOrder.paymentMethod}</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setShippingModalOrder(null)}>Cancel</Button>
            <Button variant="primary" icon={Printer} onClick={() => { setShippingModalOrder(null); notify("Shipping label sent to thermal printer!"); }}>Print Thermal Label</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
