"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { mockStaff } from "@/mock/data";
import { UserCog, ShieldCheck, Mail, Calendar } from "lucide-react";

export default function StaffPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Staff & Roles</h1>
          <p className="text-muted-foreground mt-1">
            Manage team permissions and access levels.
          </p>
        </div>
        <button className="px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-bold">
          Invite Staff
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <GenericDataTable
            title="Team Members"
            data={mockStaff}
            columns={[
              { header: "Name", accessor: "name", className: "font-bold" },
              { header: "Role", accessor: "role" },
              {
                header: "Status",
                accessor: (item: any) => (
                  <span
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                      item.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-white/5 text-muted-foreground"
                    }`}
                  >
                    {item.status}
                  </span>
                ),
              },
            ]}
          />
        </div>

        <div className="lg:col-span-1">
          <div className="glass-card p-8 rounded-[2rem]">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <ShieldCheck size={20} className="text-primary" />
              Role Permissions
            </h3>
            <div className="space-y-6">
              <PermissionBox
                role="Admin"
                access="Full system control, billing, reports."
              />
              <PermissionBox
                role="Sales"
                access="Create sales, manage customers, inventory."
              />
              <PermissionBox
                role="Technician"
                access="Update service jobs, manage spare parts."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PermissionBox({ role, access }: any) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
      <p className="text-sm font-bold text-primary mb-1">{role}</p>
      <p className="text-xs text-muted-foreground leading-relaxed">{access}</p>
    </div>
  );
}
