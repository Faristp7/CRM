"use client";

import { useParams } from "next/navigation";
import { mockCustomers, mockSales, mockServiceJobs } from "@/mock/data";
import {
  BadgeIndianRupee,
  Wrench,
  Package,
  Star,
  Calendar,
  Phone,
  Mail,
} from "lucide-react";
import { GenericDataTable } from "@/components/tables/generic-data-table";

export default function CustomerProfilePage() {
  const params = useParams();
  const customer =
    mockCustomers.find((c) => c.id === params.id) || mockCustomers[0];

  const customerSales = mockSales.filter((s) => s.customerId === customer.id);
  const customerJobs = mockServiceJobs.filter(
    (j) => j.customerId === customer.id
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-80 space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] text-center">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-4">
              <span className="text-4xl font-black text-primary">
                {customer.name.charAt(0)}
              </span>
            </div>
            <h2 className="text-2xl font-bold">{customer.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              ID: {customer.id}
            </p>

            <div className="mt-8 space-y-3 text-left">
              <div className="flex items-center gap-3 text-sm text-muted-foreground p-3 rounded-xl bg-white/5 border border-white/5">
                <Phone size={16} className="text-primary" />
                {customer.phone}
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground p-3 rounded-xl bg-white/5 border border-white/5">
                <Mail size={16} className="text-primary" />
                {customer.email}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
              <div className="text-left">
                <p className="text-[10px] uppercase font-black text-muted-foreground">
                  Loyalty
                </p>
                <p className="text-xl font-black text-amber-400 flex items-center gap-1">
                  <Star size={16} fill="currentColor" />{" "}
                  {customer.loyaltyPoints}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase font-black text-muted-foreground">
                  Visits
                </p>
                <p className="text-xl font-black">{customer.totalVisits}</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-[2rem] bg-primary/5 border-primary/10">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Total Customer Value
            </p>
            <h3 className="text-3xl font-black">
              ₹{customer.totalSpend.toLocaleString()}
            </h3>
          </div>
        </div>

        <div className="flex-1 space-y-8">
          <div className="glass-card p-2 rounded-3xl bg-white/5 border border-white/10 flex gap-2 w-fit">
            <button className="px-6 py-2 rounded-2xl bg-white/10 text-sm font-bold">
              Purchase History
            </button>
            <button className="px-6 py-2 rounded-2xl hover:bg-white/5 text-sm font-bold transition-colors">
              Service Jobs
            </button>
          </div>

          <GenericDataTable
            title="Recent Purchases"
            data={customerSales}
            columns={[
              { header: "Invoice", accessor: "invoiceNo" },
              { header: "Date", accessor: "date" },
              {
                header: "Total",
                accessor: (item: any) =>
                  `₹${item.totalAmount.toLocaleString()}`,
              },
              { header: "Payment", accessor: "paymentMode" },
            ]}
          />

          <GenericDataTable
            title="Service History"
            data={customerJobs}
            columns={[
              { header: "Job ID", accessor: "jobId" },
              { header: "Device", accessor: "device" },
              { header: "Status", accessor: "status" },
              {
                header: "Cost",
                accessor: (item: any) =>
                  item.finalCost
                    ? `₹${item.finalCost.toLocaleString()}`
                    : "Pending",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
