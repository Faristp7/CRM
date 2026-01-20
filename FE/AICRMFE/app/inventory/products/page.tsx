"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { GenericDataTable } from "@/components/tables/generic-data-table";
import { mockProductInventory, ProductInventory } from "@/mock/inventory/data";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  AVAILABLE: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  RESERVED: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  SOLD: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  RETURNED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

export default function ProductsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const filteredData = mockProductInventory.filter((item) => {
    const matchesSearch =
      item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.imei.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalValue = mockProductInventory.reduce(
    (acc, curr) => acc + curr.costPrice,
    0,
  );
  const availableCount = mockProductInventory.filter(
    (p) => p.status === "AVAILABLE",
  ).length;
  const soldCount = mockProductInventory.filter(
    (p) => p.status === "SOLD",
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Products Inventory
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage IMEI-based devices and track their status.
          </p>
        </div>
        <button
          onClick={() => router.push("/inventory/products/new")}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-2xl font-bold hover:opacity-90 transition-opacity"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 rounded-3xl border-l-4 border-primary">
          <p className="text-sm font-medium text-muted-foreground">
            Total Inventory Value
          </p>
          <h3 className="text-2xl font-bold mt-1">
            ₹{totalValue.toLocaleString()}
          </h3>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-emerald-500">
          <p className="text-sm font-medium text-muted-foreground">
            Available Stock
          </p>
          <h3 className="text-2xl font-bold mt-1">{availableCount}</h3>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-blue-500">
          <p className="text-sm font-medium text-muted-foreground">
            Total Sold
          </p>
          <h3 className="text-2xl font-bold mt-1">{soldCount}</h3>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-white/5 w-fit rounded-xl border border-white/10 mb-4">
        {["ALL", "AVAILABLE", "RESERVED", "SOLD", "RETURNED"].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={cn(
              "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
              statusFilter === status
                ? "bg-primary text-primary-foreground shadow-lg"
                : "text-muted-foreground hover:bg-white/5",
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <GenericDataTable
        title="IMEI Devices"
        data={filteredData}
        onRowClick={(item) => router.push(`/inventory/products/${item.id}`)}
        columns={[
          { header: "Brand", accessor: "brand" },
          { header: "Model", accessor: "model" },
          {
            header: "IMEI",
            accessor: (item) => (
              <code className="text-xs bg-white/5 px-2 py-1 rounded border border-white/10 uppercase tracking-widest">
                {item.imei}
              </code>
            ),
          },
          {
            header: "Cost Price",
            accessor: (item) => `₹${item.costPrice.toLocaleString()}`,
          },
          {
            header: "Selling Price",
            accessor: (item) => `₹${item.sellingPrice.toLocaleString()}`,
          },
          {
            header: "Status",
            accessor: (item) => (
              <span
                className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black border",
                  statusColors[item.status],
                )}
              >
                {item.status}
              </span>
            ),
          },
          { header: "Added Date", accessor: "addedDate" },
        ]}
      />
    </div>
  );
}
