import React, { useState } from "react";
import { ShieldCheck, Plus, Check, X, Users } from "lucide-react";
import { ROLES, PERMISSIONS } from "../data/mockData";
import { Card, SectionTitle, Button, Table, Row, Td } from "../components/common/Primitives";

export function RolesPage({ notify }) {
  const [rolePermissions, setRolePermissions] = useState({
    "Super Admin": PERMISSIONS.reduce((acc, p) => ({ ...acc, [p]: true }), {}),
    "Admin": PERMISSIONS.reduce((acc, p) => ({ ...acc, [p]: p !== "Roles" }), {}),
    "Inventory Manager": { Dashboard: true, Products: true, Categories: true, Inventory: true, Settings: false },
    "Sales & Order Manager": { Dashboard: true, Orders: true, Customers: true, GST: true, Returns: true },
    "Marketing Manager": { Dashboard: true, Coupons: true, Marketing: true, Blogs: true },
    "Support Executive": { Dashboard: true, Orders: true, Customers: true, Returns: true },
  });

  const togglePermission = (roleName, perm) => {
    setRolePermissions((prev) => ({
      ...prev,
      [roleName]: {
        ...prev[roleName],
        [perm]: !prev[roleName]?.[perm]
      }
    }));
    notify(`Updated ${perm} permission for role "${roleName}"`);
  };

  return (
    <div className="space-y-5">
      <Card noPad>
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Role-Based Access Control (RBAC)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Configure system permissions across 6 operational staff roles</p>
          </div>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => notify("New role wizard launched")}>
            Create Role
          </Button>
        </div>

        {/* Roles Cards */}
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 border-b border-slate-100 dark:border-slate-700">
          {ROLES.map((r) => (
            <div key={r.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/40 space-y-2 border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{r.name}</h4>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400 flex items-center gap-1">
                  <Users size={12} /> {r.users} users
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">{r.description}</p>
            </div>
          ))}
        </div>

        {/* Permission Matrix */}
        <div className="p-5">
          <SectionTitle title="Module Permission Matrix" subtitle="Toggle checkboxes to grant/revoke access" />
          <Table headers={["Module Name", ...ROLES.map((r) => r.name)]}>
            {PERMISSIONS.map((perm) => (
              <Row key={perm}>
                <Td className="font-bold text-xs text-slate-800 dark:text-slate-100">{perm}</Td>
                {ROLES.map((r) => {
                  const isChecked = !!rolePermissions[r.name]?.[perm];
                  return (
                    <Td key={r.name}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => togglePermission(r.name, perm)}
                        disabled={r.name === "Super Admin"}
                        className="rounded accent-indigo-600 w-4 h-4 cursor-pointer disabled:opacity-50"
                      />
                    </Td>
                  );
                })}
              </Row>
            ))}
          </Table>
        </div>
      </Card>
    </div>
  );
}
