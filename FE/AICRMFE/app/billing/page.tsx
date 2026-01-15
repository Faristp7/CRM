"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { mockSales, Sale } from "@/mock/data";
import { Wallet, Landmark, CreditCard, Banknote } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Billing & Payments
        </h1>
        <p className="text-muted-foreground mt-1">
          Daily cash summary and pending customer dues.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <BillingStatCard
          title="Cash in Hand"
          value="₹12,450"
          icon={Banknote}
          color="emerald"
        />
        <BillingStatCard
          title="UPI Payments"
          value="₹45,200"
          icon={Landmark}
          color="primary"
        />
        <BillingStatCard
          title="Card Swipes"
          value="₹84,000"
          icon={CreditCard}
          color="amber"
        />
        <BillingStatCard
          title="Total Collected"
          value="₹1,41,650"
          icon={Wallet}
          color="primary"
        />
      </div>

      <div className="space-y-4">
        <div className="flex gap-4 border-b border-white/5 pb-0">
          <button className="px-6 py-3 border-b-2 border-primary text-sm font-bold">
            Invoices
          </button>
          <button className="px-6 py-3 text-muted-foreground hover:text-foreground text-sm font-bold transition-colors">
            Pending Dues
          </button>
          <button className="px-6 py-3 text-muted-foreground hover:text-foreground text-sm font-bold transition-colors">
            Daily Summary
          </button>
        </div>

        <GenericDataTable<Sale>
          title="Recent Billings"
          data={mockSales}
          columns={[
            {
              header: "Invoice No",
              accessor: "invoiceNo",
              className: "font-mono",
            },
            { header: "Customer", accessor: "customerName" },
            {
              header: "Amount",
              accessor: (item) => `₹${item.totalAmount.toLocaleString()}`,
              className: "font-black",
            },
            { header: "Payment Mode", accessor: "paymentMode" },
            { header: "Status", accessor: "status" },
          ]}
        />
      </div>
    </div>
  );
}

function BillingStatCard({ title, value, icon: Icon, color }: any) {
  const colorMap: any = {
    primary: "bg-primary/10 text-primary border-primary/20",
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  };

  return (
    <div
      className={`glass-card p-6 rounded-3xl border ${
        colorMap[color] || colorMap.primary
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 rounded-xl bg-white/5 border border-white/10">
          <Icon size={20} />
        </div>
        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">
          Today
        </p>
      </div>
      <p className="text-xs font-semibold opacity-70 mb-1">{title}</p>
      <h3 className="text-2xl font-black">{value}</h3>
    </div>
  );
}
