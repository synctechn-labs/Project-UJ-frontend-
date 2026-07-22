import React, { useState } from "react";
import { FileText, Printer, Download, CheckCircle2 } from "lucide-react";
import { GST_INVOICES } from "../data/mockData";
import { Card, SectionTitle, Button, Table, Row, Td, Badge, Modal } from "../components/common/Primitives";

export function GSTInvoicesPage({ notify }) {
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  return (
    <div className="space-y-5">
      <Card noPad>
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">GST Compliance & Tax Invoicing</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">HSN Codes (5208, 6205, 6204) & CGST/SGST Tax Breakdown</p>
          </div>
          <Button variant="outline" size="sm" icon={Download} onClick={() => notify("GSTR-1 tax filings exported (JSON/Excel)")}>
            Export GSTR-1
          </Button>
        </div>

        <div className="p-5">
          <Table headers={["Invoice No", "Order ID", "Customer GSTIN", "HSN Code", "Subtotal", "GST Rate", "Tax Amount", "Total (₹)", "Status", "Action"]}>
            {GST_INVOICES.map((inv) => (
              <Row key={inv.id}>
                <Td className="font-bold font-mono text-xs text-indigo-600 dark:text-indigo-400">{inv.id}</Td>
                <Td className="font-bold text-xs">{inv.order}</Td>
                <Td className="font-mono text-xs">{inv.gstin}</Td>
                <Td className="font-mono text-xs">{inv.hsn}</Td>
                <Td className="text-xs">₹{inv.subtotal.toFixed(2)}</Td>
                <Td className="text-xs font-bold text-emerald-600">{inv.gstRate}</Td>
                <Td className="text-xs font-semibold">₹{inv.taxAmount.toFixed(2)}</Td>
                <Td className="font-extrabold text-xs">₹{inv.total.toFixed(2)}</Td>
                <Td><Badge status={inv.status} /></Td>
                <Td>
                  <Button variant="ghost" size="sm" icon={Printer} onClick={() => setSelectedInvoice(inv)}>
                    View Tax Doc
                  </Button>
                </Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>

      {selectedInvoice && (
        <Modal open={!!selectedInvoice} title={`Official GST Invoice — ${selectedInvoice.id}`} onClose={() => setSelectedInvoice(null)}>
          <div className="space-y-4 text-xs font-mono">
            <div className="flex justify-between border-b pb-3 dark:border-slate-700">
              <div>
                <h4 className="font-extrabold text-sm font-sans text-indigo-600">UNGAL JAULEE HERITAGE PVT LTD</h4>
                <p>GSTIN: 29AABCU9603R1ZM</p>
                <p>State Code: 29 (Karnataka / TN)</p>
              </div>
              <div className="text-right">
                <p className="font-bold">{selectedInvoice.id}</p>
                <p>Date: {selectedInvoice.date}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
              <div><p className="font-bold">Customer Name: {selectedInvoice.customer}</p><p>GSTIN: {selectedInvoice.gstin}</p></div>
              <div><p className="font-bold">Order Ref: {selectedInvoice.order}</p><p>Place of Supply: Intra-State</p></div>
            </div>

            <div className="border-t border-b py-2 space-y-1.5 dark:border-slate-700">
              <div className="flex justify-between font-bold">
                <span>HSN {selectedInvoice.hsn} - Textile Apparel</span>
                <span>Value</span>
              </div>
              <div className="flex justify-between">
                <span>Taxable Amount</span>
                <span>₹{selectedInvoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>CGST @ {parseFloat(selectedInvoice.gstRate) / 2}%</span>
                <span>₹{(selectedInvoice.taxAmount / 2).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>SGST @ {parseFloat(selectedInvoice.gstRate) / 2}%</span>
                <span>₹{(selectedInvoice.taxAmount / 2).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-sm text-slate-800 dark:text-slate-100">
              <span>Grand Total (Incl. Taxes)</span>
              <span>₹{selectedInvoice.total.toFixed(2)}</span>
            </div>

            <div className="flex justify-end gap-2 pt-3 font-sans">
              <Button variant="outline" onClick={() => setSelectedInvoice(null)}>Close</Button>
              <Button variant="primary" icon={Printer} onClick={() => { setSelectedInvoice(null); notify("GST Tax Invoice printed!"); }}>Print Invoice</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
