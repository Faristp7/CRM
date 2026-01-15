"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { Wrench, CheckCircle2 } from "lucide-react";
import { mockServiceJobs, ServiceJob } from "@/mock/data";
import Link from "next/link";

export default function CompletedServicesPage() {
  const completedJobs = mockServiceJobs.filter(
    (j) => j.status === "Completed" || j.status === "Delivered"
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Completed Repairs
          </h1>
          <p className="text-muted-foreground mt-1">
            Review finalized service jobs and warranties.
          </p>
        </div>
        <Link href="/services/new">
          <button className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
            New Repair
          </button>
        </Link>
      </div>

      <GenericDataTable<ServiceJob>
        title="Delivery History"
        data={completedJobs}
        columns={[
          { header: "Job ID", accessor: "jobId", className: "font-mono" },
          { header: "Device", accessor: "device" },
          { header: "Customer", accessor: "customerName" },
          {
            header: "Delivery Date",
            accessor: (item) => item.deliveryDate || item.expectedDelivery,
          },
          {
            header: "Final Cost",
            accessor: (item) => `₹${item.finalCost?.toLocaleString()}`,
            className: "font-bold text-primary",
          },
          {
            header: "Warranty",
            accessor: (item) => (
              <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                <CheckCircle2 size={12} />
                {item.warrantyTag}
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
