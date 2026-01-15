"use client";

import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Package,
  AlertOctagon,
} from "lucide-react";
import Link from "next/link";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports Overview</h1>
        <p className="text-muted-foreground mt-1">
          Strategic insights and business performance metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ReportCard
          title="Sales Performance"
          desc="Analyze monthly revenue and popular product categories."
          icon={BarChart3}
          trend="+12%"
          href="/reports/sales"
        />
        <ReportCard
          title="Service Revenue"
          desc="Technician workload, repair turnaround, and profit."
          icon={DollarSign}
          trend="+8%"
          href="/reports/services"
        />
        <ReportCard
          title="Expense Tracker"
          desc="Spare parts cost vs purchase history with suppliers."
          icon={TrendingUp}
          href="/reports/expenses"
        />
        <ReportCard
          title="Inventory Aging"
          desc="Identify slow-moving stock and high-demand accessories."
          icon={Package}
          href="/reports/inventory"
        />
        <ReportCard
          title="Low Stock Warning"
          desc="Currently 12 items are below reorder threshold."
          icon={AlertOctagon}
          urgent
          href="/inventory/products"
        />
      </div>
    </div>
  );
}

function ReportCard({ title, desc, icon: Icon, trend, href, urgent }: any) {
  return (
    <Link href={href}>
      <div
        className={`glass-card p-8 rounded-[2.5rem] h-full border hover:scale-[1.02] transition-all cursor-pointer group ${
          urgent ? "border-rose-500/20 bg-rose-500/5" : "border-white/5"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/20 transition-colors">
            <Icon
              size={24}
              className={
                urgent
                  ? "text-rose-500"
                  : "group-hover:text-primary transition-colors"
              }
            />
          </div>
          {trend && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
              {trend}
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>

        <div className="mt-8 flex items-center text-xs font-bold text-primary group-hover:underline">
          GENERATE FULL REPORT →
        </div>
      </div>
    </Link>
  );
}
