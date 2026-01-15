"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";

const mockJobs = [
  {
    id: "JOB-781",
    device: "iPhone 13 Pro",
    problem: "Screen Damage",
    status: "In Progress",
    priority: "High",
    customer: "Mike Ross",
  },
  {
    id: "JOB-782",
    device: "Samsung S22",
    problem: "Battery Replacement",
    status: "Completed",
    priority: "Medium",
    customer: "Sarah J",
  },
  {
    id: "JOB-783",
    device: "OnePlus 11",
    problem: "Charging Port",
    status: "In Progress",
    priority: "Low",
    customer: "David K",
  },
  {
    id: "JOB-784",
    device: "MacBook Air",
    problem: "Keyboard Repair",
    status: "Awaiting Parts",
    priority: "Critical",
    customer: "Elena W",
  },
];

export default function ActiveRepairsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Active Repairs</h1>
        <p className="text-muted-foreground mt-1">
          Real-time status of devices in service.
        </p>
      </div>

      <GenericDataTable
        title="Repair Queue"
        data={mockJobs}
        columns={[
          { header: "Job ID", accessor: "id" },
          { header: "Device", accessor: "device" },
          { header: "Problem", accessor: "problem" },
          { header: "Customer", accessor: "customer" },
          {
            header: "Priority",
            accessor: (item) => (
              <span
                className={`font-bold ${
                  item.priority === "Critical"
                    ? "text-rose-500"
                    : item.priority === "High"
                    ? "text-orange-400"
                    : "text-muted-foreground"
                }`}
              >
                {item.priority}
              </span>
            ),
          },
          {
            header: "Status",
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full animate-pulse ${
                    item.status === "Completed"
                      ? "bg-emerald-500"
                      : item.status === "In Progress"
                      ? "bg-primary"
                      : "bg-amber-500"
                  }`}
                />
                <span className="text-xs font-medium">{item.status}</span>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
