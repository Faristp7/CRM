"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";

const mockInventory = [
  {
    id: "PRD-101",
    name: "iPhone 15 Pro",
    category: "Smartphone",
    stock: 12,
    price: "₹1,24,000",
    alert: false,
  },
  {
    id: "PRD-102",
    name: "Samsung S24 Ultra",
    category: "Smartphone",
    stock: 8,
    price: "₹1,18,000",
    alert: false,
  },
  {
    id: "PRD-103",
    name: "Tempered Glass Case",
    category: "Accessory",
    stock: 145,
    price: "₹899",
    alert: false,
  },
  {
    id: "PRD-104",
    name: "Original 20W Charger",
    category: "Accessory",
    stock: 4,
    price: "₹1,900",
    alert: true,
  },
];

export default function InventoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
        <p className="text-muted-foreground mt-1">
          Live stock tracking and management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 rounded-3xl border-l-4 border-primary">
          <p className="text-sm font-medium text-muted-foreground">
            Total Value
          </p>
          <h3 className="text-2xl font-bold mt-1">₹42,84,000</h3>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-rose-500">
          <p className="text-sm font-medium text-muted-foreground">
            Low Stock Items
          </p>
          <h3 className="text-2xl font-bold mt-1">12</h3>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-emerald-500">
          <p className="text-sm font-medium text-muted-foreground">
            Categories
          </p>
          <h3 className="text-2xl font-bold mt-1">8</h3>
        </div>
      </div>

      <GenericDataTable
        title="Products & Accessories"
        data={mockInventory}
        columns={[
          { header: "SKU", accessor: "id" },
          { header: "Name", accessor: "name" },
          { header: "Category", accessor: "category" },
          {
            header: "Stock",
            accessor: (item) => (
              <span className={item.alert ? "text-rose-500 font-bold" : ""}>
                {item.stock} {item.alert && "(Low)"}
              </span>
            ),
          },
          { header: "Unit Price", accessor: "price" },
        ]}
      />
    </div>
  );
}
