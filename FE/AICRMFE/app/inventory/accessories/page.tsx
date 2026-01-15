"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { AlertTriangle } from "lucide-react";
import { mockAccessories, Accessory } from "@/mock/data";

export default function AccessoriesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Accessories</h1>
        <p className="text-muted-foreground mt-1">
          Track case, charger, and audio stock levels.
        </p>
      </div>

      <GenericDataTable<Accessory>
        title="Accessory Inventory"
        data={mockAccessories}
        columns={[
          { header: "ID", accessor: "id" },
          { header: "Name", accessor: "name", className: "font-bold" },
          { header: "Category", accessor: "category" },
          {
            header: "Stock",
            accessor: (item) => (
              <div className="flex items-center gap-2">
                <span
                  className={item.stock < 15 ? "text-rose-500 font-bold" : ""}
                >
                  {item.stock}
                </span>
                {item.stock < 15 && (
                  <AlertTriangle size={12} className="text-rose-500" />
                )}
              </div>
            ),
          },
          {
            header: "Price",
            accessor: (item) => `₹${item.price.toLocaleString()}`,
          },
        ]}
      />
    </div>
  );
}
