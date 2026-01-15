"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";

const data = [
  { month: "Jan", visitors: 2400 },
  { month: "Feb", visitors: 1398 },
  { month: "Mar", visitors: 9800 },
  { month: "Apr", visitors: 3908 },
  { month: "May", visitors: 4800 },
  { month: "Jun", visitors: 3800 },
  { month: "Jul", visitors: 4300 },
];

export function VisitorInsights() {
  return (
    <div className="glass-card p-6 rounded-[2rem] h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Visitor Insights
          </h3>
          <p className="text-xl font-bold">
            12,450{" "}
            <span className="text-xs font-normal text-muted-foreground ml-2">
              Total this month
            </span>
          </p>
        </div>
      </div>

      <div className="w-full h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="month" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                border: "none",
                borderRadius: "8px",
                backgroundColor: "rgba(0,0,0,0.8)",
              }}
              labelStyle={{ display: "none" }}
            />
            <Line
              type="monotone"
              dataKey="visitors"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 6,
                fill: "white",
                stroke: "hsl(var(--primary))",
                strokeWidth: 2,
              }}
            />
            <ReferenceDot
              x="Mar"
              y={9800}
              r={4}
              fill="white"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground uppercase">
            Peak Performance
          </p>
          <p className="text-sm font-bold">March 2024</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-muted-foreground uppercase">
            Retention
          </p>
          <p className="text-sm font-bold">78%</p>
        </div>
      </div>
    </div>
  );
}
