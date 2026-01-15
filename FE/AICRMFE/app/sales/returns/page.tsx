"use client";

import { useState } from "react";
import { GenericDataTable } from "@/components/tables/generic-data-table";
import { Plus, RotateCcw } from "lucide-react";
import { mockReturns, ReturnRecord } from "@/mock/data";
import { ReturnDetailsModal } from "@/components/sales/return-details-modal";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ReturnsPage() {
  const [selectedReturn, setSelectedReturn] = useState<ReturnRecord | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    {
      header: "Return ID",
      accessor: "returnId" as keyof ReturnRecord,
      className: "font-mono font-bold text-primary",
    },
    {
      header: "Invoice No",
      accessor: "invoiceNo" as keyof ReturnRecord,
      className: "font-mono",
    },
    { header: "Customer", accessor: "customerName" as keyof ReturnRecord },
    {
      header: "Item(s)",
      accessor: (item: ReturnRecord) => (
        <span className="text-xs">
          {item.items[0]?.name}
          {item.items.length > 1 && ` + ${item.items.length - 1} more`}
        </span>
      ),
    },
    { header: "Reason", accessor: "reason" as keyof ReturnRecord },
    {
      header: "Action",
      accessor: (item: ReturnRecord) => (
        <span className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold">
          {item.action}
        </span>
      ),
    },
    {
      header: "Amount",
      accessor: (item: ReturnRecord) => (
        <span className="font-mono font-bold">
          ₹{item.amount.toLocaleString()}
        </span>
      ),
    },
    {
      header: "Status",
      accessor: (item: ReturnRecord) => (
        <span
          className={cn(
            "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border",
            item.status === "COMPLETED"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              : item.status === "INITIATED"
              ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
              : "bg-rose-500/10 border-rose-500/20 text-rose-400"
          )}
        >
          {item.status}
        </span>
      ),
    },
  ];

  const handleRowClick = (item: ReturnRecord) => {
    setSelectedReturn(item);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Returns & Refunds
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage product returns and customer refunds.
          </p>
        </div>
        <Link href="/sales/returns/new">
          <button className="flex items-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-2xl font-black hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
            <Plus size={20} />
            PROCESS RETURN
          </button>
        </Link>
      </div>

      <GenericDataTable
        title="Recent Returns"
        subtitle="Overview of all returned items and their current status"
        data={mockReturns}
        //@ts-ignore
        columns={columns}
        onRowClick={handleRowClick}
      />

      <ReturnDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        record={selectedReturn}
      />
    </div>
  );
}
