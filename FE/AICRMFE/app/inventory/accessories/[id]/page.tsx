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
} from "lucide-react";
import { mockAccessoryInventory } from "@/mock/inventory/data";
import { cn } from "@/lib/utils";

export default function AccessoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const accessory = mockAccessoryInventory.find((a) => a.id === id);

  if (!accessory) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-muted-foreground">Accessory not found</p>
        <button
          onClick={() => router.push("/inventory/accessories")}
          className="text-primary font-bold"
        >
          Back to Inventory
        </button>
      </div>
    );
  }

  const IsLowStock = accessory.stock <= accessory.lowStockThreshold;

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
          Back to Accessories
        </button>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border bg-white/5 border-white/10 hover:bg-white/10 transition-all">
            <Edit3 size={18} />
            Edit Item
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border bg-rose-500/10 border-rose-500/20 text-rose-500 hover:bg-rose-500/20 transition-all">
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Accessory Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden">
            <div className="space-y-6">
              <div>
                <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-2">
                  {accessory.category}
                </p>
                <h1 className="text-4xl font-bold tracking-tight">
                  {accessory.name}
                </h1>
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
                      Current Stock
                    </p>
                    <p
                      className={cn(
                        "text-2xl font-bold",
                        IsLowStock && "text-rose-500",
                      )}
                    >
                      {accessory.stock} Units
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
                      At {accessory.lowStockThreshold} Units
                    </p>
                  </div>
                </div>
              </div>

              {IsLowStock && (
                <div className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500">
                  <AlertTriangle size={20} />
                  <p className="text-sm font-bold uppercase tracking-tight">
                    Warning: Stock is below threshold. Refill recommended.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">
                    Pricing Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-[10px] text-muted-foreground uppercase mb-1">
                        Cost Price
                      </p>
                      <p className="font-bold">
                        ₹{accessory.costPrice.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-[10px] text-muted-foreground uppercase mb-1">
                        Selling Price
                      </p>
                      <p className="font-bold">
                        ₹{accessory.sellingPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">
                    Quick Stats
                  </h3>
                  <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-primary/70 uppercase mb-1">
                        Profit Per Unit
                      </p>
                      <p className="text-lg font-bold text-primary">
                        ₹
                        {(
                          accessory.sellingPrice - accessory.costPrice
                        ).toLocaleString()}
                      </p>
                    </div>
                    <TrendingUp size={24} className="text-primary/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-[2rem] border border-white/5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                <History size={16} className="text-primary" />
                Recent Stock Movements
              </h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white/[0.02] rounded-xl flex items-center justify-between border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 text-xs font-bold">
                    +10
                  </div>
                  <div className="text-sm">
                    <p className="font-bold">Restocked</p>
                    <p className="text-[10px] text-muted-foreground uppercase italic tracking-wider">
                      2 days ago • Shibin Joseph
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-white/[0.02] rounded-xl flex items-center justify-between border border-white/5 opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-500 text-xs font-bold">
                    -2
                  </div>
                  <div className="text-sm">
                    <p className="font-bold">Sale: INV-2024-002</p>
                    <p className="text-[10px] text-muted-foreground uppercase italic tracking-wider">
                      5 days ago • Sarah J
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Meta */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2rem]">
            <h3 className="text-sm font-black uppercase tracking-widest mb-6">
              Product Metadata
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground font-medium">
                  Internal ID
                </span>
                <code className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10 uppercase tracking-widest font-mono">
                  {accessory.id}
                </code>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground font-medium">
                  Added On
                </span>
                <span className="font-bold">{accessory.addedDate}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground font-medium">
                  Margin %
                </span>
                <span className="font-bold text-emerald-500">
                  {Math.round(
                    ((accessory.sellingPrice - accessory.costPrice) /
                      accessory.costPrice) *
                      100,
                  )}
                  %
                </span>
              </div>
            </div>

            <div className="mt-10 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-3">
                Bulk Actions
              </p>
              <button className="w-full py-3 bg-primary text-primary-foreground rounded-xl mb-3 text-sm font-bold hover:opacity-90 transition-opacity decoration-none">
                Refill Stock
              </button>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
                Print Labels
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
