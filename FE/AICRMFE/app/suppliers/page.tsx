"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { mockSuppliers, Supplier } from "@/mock/data";

export default function SuppliersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Suppliers</h1>
        <p className="text-muted-foreground mt-1">
          Manage vendor relationships and outstanding dues.
        </p>
      </div>

      <GenericDataTable<Supplier>
        title="Preferred Vendors"
        data={mockSuppliers}
        columns={[
          { header: "ID", accessor: "id" },
          { header: "Supplier Name", accessor: "name", className: "font-bold" },
          { header: "Contact Details", accessor: "contact" },
          {
            header: "Outstanding",
            accessor: (item) => `₹${item.outstandingAmount.toLocaleString()}`,
            className: "font-black text-rose-400",
          },
        ]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
            Add Supplier
          </button>
        }
      />
    </div>
  );
}
