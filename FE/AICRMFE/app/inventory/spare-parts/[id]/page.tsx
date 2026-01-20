"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Trash2,
  Edit3,
  Package,
  Tag,
  AlertTriangle,
  History,
  TrendingUp,
  Wrench,
  Settings,
} from "lucide-react";
import { mockSparePartInventory } from "@/mock/inventory/data";
import { cn } from "@/lib/utils";

export default function SparePartDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const part = mockSparePartInventory.find((p) => p.id === id);

  if (!part) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-muted-foreground">Spare Part not found</p>
        <button
          onClick={() => router.push("/inventory/spare-parts")}
          className="text-primary font-bold"
        >
          Back to Spare Parts
        </button>
      </div>
    );
  }

  const IsLowStock = part.stock <= part.lowStockThreshold;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Spare Parts
        </button>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border bg-white/5 border-white/10 hover:bg-white/10 transition-all">
            <Edit3 size={18} />
            Edit Part
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border bg-rose-500/10 border-rose-500/20 text-rose-500 hover:bg-rose-500/20 transition-all">
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Part Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden">
            {/* Icon Background Decoration */}
            <div className="absolute -right-20 -bottom-20 opacity-[0.03] rotate-12">
              <Wrench size={400} />
            </div>

            <div className="space-y-6 relative z-10">
              <div>
                <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-2">
                  Technician Spare Parts
                </p>
                <h1 className="text-4xl font-bold tracking-tight">
                  {part.name}
                </h1>
                <div className="flex flex-wrap gap-2 mt-4">
                  {part.compatibleModels.map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs border border-white/10 font-bold text-muted-foreground"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-white/5">
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg",
                      IsLowStock
                        ? "bg-rose-500/20 text-rose-500 shadow-rose-500/10"
                        : "bg-emerald-500/20 text-emerald-500 shadow-emerald-500/10",
                    )}
                  >
                    <Package size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase">
                      Inventory Stock
                    </p>
                    <p
                      className={cn(
                        "text-2xl font-bold",
                        IsLowStock && "text-rose-500",
                      )}
                    >
                      {part.stock} Units
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/10">
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase">
                      Low Stock Alert
                    </p>
                    <p className="text-2xl font-bold">
                      At {part.lowStockThreshold} Units
                    </p>
                  </div>
                </div>
              </div>

              {IsLowStock && (
                <div className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500">
                  <AlertTriangle size={20} />
                  <p className="text-sm font-bold uppercase tracking-tight">
                    Supply Alert: Critical stock levels. Reorder immediately.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">
                    Financials
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-[10px] text-muted-foreground uppercase mb-1">
                        Cost Price
                      </p>
                      <p className="font-bold">
                        ₹{part.costPrice.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-[10px] text-muted-foreground uppercase mb-1">
                        Repair Price
                      </p>
                      <p className="font-bold">
                        ₹{part.sellingPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">
                    Efficiency
                  </h3>
                  <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-emerald-500 uppercase mb-1">
                        Estimated Margin
                      </p>
                      <p className="text-lg font-bold text-emerald-500">
                        ₹{(part.sellingPrice - part.costPrice).toLocaleString()}
                      </p>
                    </div>
                    <TrendingUp size={24} className="text-emerald-500/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Settings size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold">Technical Specifications</h3>
                <p className="text-sm text-muted-foreground">
                  Verified compatibility and installation notes.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-3">
                  Model Compatibility
                </p>
                <ul className="space-y-2">
                  {part.compatibleModels.map((m) => (
                    <li key={m} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-3">
                  Usage Policy
                </p>
                <p className="text-sm text-muted-foreground italic">
                  "Ensure technician calibration after installation. Component
                  testing required before final assembly."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Meta */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2rem]">
            <h3 className="text-sm font-black uppercase tracking-widest mb-6">
              Part Metadata
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground font-medium">
                  SKU ID
                </span>
                <code className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10 uppercase tracking-widest font-mono">
                  {part.id}
                </code>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground font-medium">
                  Added On
                </span>
                <span className="font-bold">{part.addedDate}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground font-medium">
                  Auto-Refill
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase border border-emerald-500/20">
                  Active
                </span>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/5 space-y-3">
              <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-2">
                Technician Tools
              </p>
              <button className="w-full py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
                Assign to Job
              </button>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
                Check Supplier Availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
