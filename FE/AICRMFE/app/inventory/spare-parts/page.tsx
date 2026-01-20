"use client";

import { useState } from "react";
import { Plus, Wrench, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { GenericDataTable } from "@/components/tables/generic-data-table";
import {
  mockSparePartInventory,
  SparePartInventory,
} from "@/mock/inventory/data";
import { cn } from "@/lib/utils";

export default function SparePartsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = mockSparePartInventory.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.compatibleModels.some((m) =>
        m.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Spare Parts</h1>
          <p className="text-muted-foreground mt-1">
            Manage technician inventory for device repairs.
          </p>
        </div>
        <button
          onClick={() => router.push("/inventory/spare-parts/new")}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-2xl font-bold hover:opacity-90 transition-opacity"
        >
          <Plus size={20} />
          Add Spare Part
        </button>
      </div>

      <GenericDataTable<SparePartInventory>
        title="Parts Catalog"
        data={filteredData}
        onRowClick={(item) => router.push(`/inventory/spare-parts/${item.id}`)}
        columns={[
          { header: "Part Name", accessor: "name", className: "font-bold" },
          {
            header: "Compatible Models",
            accessor: (item) => (
              <div className="flex flex-wrap gap-1">
                {item.compatibleModels.map((m) => (
                  <span
                    key={m}
                    className="px-2 py-0.5 bg-white/5 rounded text-[10px] border border-white/10 uppercase font-medium"
                  >
                    {m}
                  </span>
                ))}
              </div>
            ),
          },
          {
            header: "Stock",
            accessor: (item) => {
              const IsLow = item.stock <= item.lowStockThreshold;
              return (
                <div className="flex items-center gap-2">
                  <span className={IsLow ? "text-rose-500 font-bold" : ""}>
                    {item.stock}
                  </span>
                  {IsLow && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase border border-rose-500/20">
                      <AlertTriangle size={10} />
                      Low
                    </div>
                  )}
                </div>
              );
            },
          },
          {
            header: "Cost Price",
            accessor: (item) => `₹${item.costPrice.toLocaleString()}`,
          },
          {
            header: "Selling Price",
            accessor: (item) => `₹${item.sellingPrice.toLocaleString()}`,
          },
        ]}
      />
    </div>
  );
}
