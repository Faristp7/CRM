import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  title: string;
  value: string;
  trend: string;
  isPositive: boolean;
  icon: LucideIcon;
}

export function SummaryCard({
  title,
  value,
  trend,
  isPositive,
  icon: Icon,
}: SummaryCardProps) {
  return (
    <div className="glass-card p-6 rounded-[2rem]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
          <div
            className={cn(
              "flex items-center gap-1 mt-2 text-xs font-medium",
              isPositive ? "text-emerald-400" : "text-rose-400"
            )}
          >
            <span>
              {isPositive ? "+" : ""}
              {trend}
            </span>
            <span className="text-muted-foreground">vs yesterday</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </div>
  );
}
