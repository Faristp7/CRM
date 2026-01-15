import { SummaryCard } from "@/components/cards/summary-card";
import { SalesServiceChart } from "@/components/charts/sales-service-chart";
import { TopProductsTable } from "@/components/tables/top-products-table";
import { EarningsWidget } from "@/components/charts/earnings-widget";
import { VisitorInsights } from "@/components/charts/visitor-insights";
import { BaggageClaim, BadgeIndianRupee, CircleDot, Users } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, here&apos;s what&apos;s happening today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Today's Sales"
          value="₹84,200"
          trend="12.5%"
          isPositive={true}
          icon={BadgeIndianRupee}
        />
        <SummaryCard
          title="Total Orders"
          value="154"
          trend="8.1%"
          isPositive={true}
          icon={BaggageClaim}
        />
        <SummaryCard
          title="Products Sold"
          value="45"
          trend="3.2%"
          isPositive={false}
          icon={CircleDot}
        />
        <SummaryCard
          title="New Customers"
          value="18"
          trend="24.1%"
          isPositive={true}
          icon={Users}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <SalesServiceChart />
        </div>
        <div className="lg:col-span-1">
          <EarningsWidget />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <VisitorInsights />
        </div>
        <div className="lg:col-span-2">
          <TopProductsTable />
        </div>
      </div>
    </div>
  );
}
