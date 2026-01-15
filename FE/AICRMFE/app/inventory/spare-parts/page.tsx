"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { Wrench } from "lucide-react";
import { mockSpareParts, SparePart } from "@/mock/data";

export default function SparePartsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Spare Parts</h1>
        <p className="text-muted-foreground mt-1">
          Manage technician inventory for repairs.
        </p>
      </div>

      <GenericDataTable<SparePart>
        title="Parts Catalog"
        data={mockSpareParts}
        columns={[
          { header: "SKU", accessor: "id" },
          { header: "Part Name", accessor: "name", className: "font-bold" },
          { header: "Compatible With", accessor: "compatibleModel" },
          {
            header: "Current Stock",
            accessor: "stock",
            className: "text-center font-black",
          },
          {
            header: "Lifetime Usage",
            accessor: "usedCount",
            className: "text-center text-muted-foreground",
          },
        ]}
      />
    </div>
  );
}
