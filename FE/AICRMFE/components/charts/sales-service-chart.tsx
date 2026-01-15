"use client";

import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const data = [
  { name: "Mon", sales: 4000, services: 2400 },
  { name: "Tue", sales: 3000, services: 1398 },
  { name: "Wed", sales: 2000, services: 9800 },
  { name: "Thu", sales: 2780, services: 3908 },
  { name: "Fri", sales: 1890, services: 4800 },
  { name: "Sat", sales: 2390, services: 3800 },
  { name: "Sun", sales: 3490, services: 4300 },
];

export function SalesServiceChart() {
  return (
    <div className="glass-card p-6 rounded-[2rem] h-[400px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold">Activity</h3>
          <p className="text-sm text-muted-foreground">
            Sales vs Services performance
          </p>
        </div>
        <div className="flex gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
          <button className="px-4 py-1.5 text-xs font-medium bg-primary/20 text-primary rounded-lg">
            Sales
          </button>
          <button className="px-4 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground rounded-lg transition-colors">
            Services
          </button>
        </div>
      </div>

      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(255,255,255,0.05)"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.8)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                backdropFilter: "blur(8px)",
              }}
              itemStyle={{ color: "hsl(var(--primary))" }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="hsl(var(--primary))"
              fillOpacity={1}
              fill="url(#colorSales)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
