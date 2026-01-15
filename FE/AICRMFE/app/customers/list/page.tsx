"use client";

import { GenericDataTable } from "@/components/tables/generic-data-table";
import { UserPlus, Star } from "lucide-react";
import { mockCustomers } from "@/mock/data";
import { useRouter } from "next/navigation";

export default function CustomersListPage() {
  const router = useRouter();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground mt-1">
            Manage relationships and loyalty points.
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
          <UserPlus size={18} />
          New Customer
        </button>
      </div>

      <GenericDataTable
        title="Customer Directory"
        data={mockCustomers}
        onRowClick={(c) => router.push(`/customers/profile/${c.id}`)}
        columns={[
          { header: "Name", accessor: "name", className: "font-bold" },
          { header: "Phone", accessor: "phone" },
          {
            header: "Visits",
            accessor: "totalVisits",
            className: "text-center",
          },
          {
            header: "Total Spend",
            accessor: (item: any) => `₹${item.totalSpend.toLocaleString()}`,
            className: "font-black text-primary",
          },
          { header: "Last Visit", accessor: "lastVisit" },
          {
            header: "Points",
            accessor: (item: any) => (
              <div className="flex items-center gap-1 text-amber-400 font-bold">
                <Star size={12} fill="currentColor" />
                {item.loyaltyPoints}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
