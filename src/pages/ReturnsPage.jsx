import React, { useState } from "react";
import { RotateCcw, Check, X, Eye } from "lucide-react";
import { RETURNS } from "../data/mockData";
import { Card, Table, Row, Td, Badge, Button } from "../components/common/Primitives";

export function ReturnsPage({ notify }) {
  const [returnList, setReturnList] = useState(RETURNS);

  const updateStatus = (id, newStatus) => {
    setReturnList((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
    notify(`Return ${id} status updated to "${newStatus}"`);
  };

  return (
    <div className="space-y-5">
      <Card noPad>
        <div className="p-5 border-b border-slate-100 dark:border-slate-700">
          <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Returns & Refund Approvals</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Inspect return reasons, damage reports, and issue customer refunds</p>
        </div>

        <div className="p-5">
          <Table headers={["Return ID", "Order ID", "Customer Name", "Reason Description", "Requested Date", "Refund Amount", "Status", "Actions"]}>
            {returnList.map((r) => (
              <Row key={r.id}>
                <Td className="font-bold font-mono text-xs text-indigo-600 dark:text-indigo-400">{r.id}</Td>
                <Td className="font-bold text-xs">{r.order}</Td>
                <Td className="text-xs font-medium">{r.customer}</Td>
                <Td className="text-xs text-slate-500">{r.reason}</Td>
                <Td className="text-xs">{r.date}</Td>
                <Td className="font-extrabold text-xs">{r.refund}</Td>
                <Td><Badge status={r.status} /></Td>
                <Td>
                  {r.status === "Pending" ? (
                    <div className="flex items-center gap-1.5">
                      <Button variant="emerald" size="sm" icon={Check} onClick={() => updateStatus(r.id, "Approved")}>
                        Approve
                      </Button>
                      <Button variant="danger" size="sm" icon={X} onClick={() => updateStatus(r.id, "Rejected")}>
                        Reject
                      </Button>
                    </div>
                  ) : r.status === "Approved" ? (
                    <Button variant="primary" size="sm" icon={RotateCcw} onClick={() => updateStatus(r.id, "Refunded")}>
                      Issue Refund
                    </Button>
                  ) : (
                    <span className="text-xs text-slate-400 font-semibold">Completed</span>
                  )}
                </Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>
    </div>
  );
}
