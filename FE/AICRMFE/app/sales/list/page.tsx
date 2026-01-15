"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { Plus, Download } from "lucide-react";
import { mockSales, Sale } from "@/mock/data";
import Link from "next/link";

export default function SalesListPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales History</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all customer transactions.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
            <Download size={18} />
            Export CSV
          </button>
          <Link href="/sales/new">
            <button className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
              <Plus size={18} />
              Create Invoice
            </button>
          </Link>
        </div>
      </div>

      <GenericDataTable<Sale>
        title="Recent Transactions"
        data={mockSales}
        columns={[
          {
            header: "Invoice No",
            accessor: "invoiceNo",
            className: "font-mono text-primary",
          },
          { header: "Date", accessor: "date" },
          { header: "Customer", accessor: "customerName" },
          {
            header: "Product",
            accessor: (item) => item.items[0]?.name || "N/A",
          },
          { header: "Mode", accessor: "paymentMode" },
          {
            header: "Amount",
            accessor: (item) => `₹${item.totalAmount.toLocaleString()}`,
            className: "font-black",
          },
          {
            header: "Status",
            accessor: (item) => (
              <span
                className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  item.status === "Paid"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : item.status === "Pending"
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                }`}
              >
                {item.status}
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
