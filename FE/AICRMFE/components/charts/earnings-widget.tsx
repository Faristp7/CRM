"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const data = [
  { name: "Profit", value: 68 },
  { name: "Cost", value: 32 },
];

const COLORS = ["hsl(var(--primary))", "rgba(255,255,255,0.05)"];

export function EarningsWidget() {
  return (
    <div className="glass-card p-6 rounded-[2rem] flex flex-col items-center justify-center text-center">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">
        Monthly Earnings
      </h3>

      <div className="w-full h-[180px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              startAngle={90}
              endAngle={450}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <p className="text-2xl font-black">68%</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
            Profit Margin
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-3xl font-bold">₹2,84,500</p>
        <p className="text-sm text-emerald-400 mt-1">
          +14.2%{" "}
          <span className="text-muted-foreground text-xs font-normal">
            from last month
          </span>
        </p>
      </div>
    </div>
  );
}
