"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Trash2,
  Edit3,
  Calendar,
  Tag,
  ShieldCheck,
  Receipt,
  User,
  Clock,
} from "lucide-react";
import {
  mockProductInventory,
  mockInventoryTimeline,
  ProductInventory,
} from "@/mock/inventory/data";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  AVAILABLE: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  RESERVED: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  SOLD: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  RETURNED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const product = mockProductInventory.find((p) => p.id === id);
  const timeline = mockInventoryTimeline.filter((t) => t.inventoryId === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-muted-foreground">Product not found</p>
        <button
          onClick={() => router.push("/inventory/products")}
          className="text-primary font-bold"
        >
          Back to Inventory
        </button>
      </div>
    );
  }

  const canEdit = product.status === "AVAILABLE";
  const canDelete = product.status !== "SOLD";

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
          Back to Inventory
        </button>

        <div className="flex gap-3">
          <div className="group relative">
            <button
              disabled={!canEdit}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border transition-all",
                canEdit
                  ? "bg-white/5 border-white/10 hover:bg-white/10"
                  : "opacity-50 cursor-not-allowed border-white/5 text-muted-foreground",
              )}
            >
              <Edit3 size={18} />
              Edit Product
            </button>
            {!canEdit && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/80 border border-white/10 rounded-lg text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Only AVAILABLE products can be edited
              </div>
            )}
          </div>

          <div className="group relative">
            <button
              disabled={!canDelete}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold border transition-all",
                canDelete
                  ? "bg-rose-500/10 border-rose-500/20 text-rose-500 hover:bg-rose-500/20"
                  : "opacity-50 cursor-not-allowed border-white/5 text-muted-foreground",
              )}
            >
              <Trash2 size={18} />
              Delete
            </button>
            {!canDelete && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/80 border border-white/10 rounded-lg text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                SOLD products cannot be deleted
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Product Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden">
            {/* Status Badge */}
            <div
              className={cn(
                "absolute top-10 right-10 px-4 py-1.5 rounded-full text-xs font-black border uppercase tracking-widest",
                statusColors[product.status],
              )}
            >
              {product.status}
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-2">
                  {product.brand}
                </p>
                <h1 className="text-4xl font-bold tracking-tight">
                  {product.model}
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                    IMEI Number
                  </p>
                  <p className="text-xl font-mono tracking-tighter bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 w-fit">
                    {product.imei}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                    Added Date
                  </p>
                  <p className="text-xl font-bold">{product.addedDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <Tag size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase">
                      Cost Price
                    </p>
                    <p className="text-xl font-bold">
                      ₹{product.costPrice.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Tag size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase">
                      Selling Price
                    </p>
                    <p className="text-xl font-bold">
                      ₹{product.sellingPrice.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">
                  Sourcing Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-xs text-muted-foreground mb-1">
                      Supplier
                    </p>
                    <p className="font-bold">{product.supplier || "N/A"}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-xs text-muted-foreground mb-1">
                      Purchase Date
                    </p>
                    <p className="font-bold">{product.purchaseDate || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Linked Sale */}
          {product.status === "SOLD" && (
            <div className="glass-card p-8 rounded-[2rem] border border-blue-500/20 bg-blue-500/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500 shadow-lg shadow-blue-500/10">
                    <Receipt size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight uppercase tracking-tight">
                      Sale Record Linked
                    </h3>
                    <p className="text-sm text-blue-400 font-medium">
                      Invoice ID: {product.linkedSaleId}
                    </p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-colors">
                  View Invoice
                </button>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 py-4 border-t border-blue-500/10">
                <div className="flex items-center gap-2 text-sm text-blue-300">
                  <Calendar size={14} />
                  <span>
                    Sold Date: <strong>{product.soldDate}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-blue-300">
                  <ShieldCheck size={14} />
                  <span>
                    Warranty Till: <strong>{product.warrantyEndDate}</strong>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Timeline */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2rem] h-full">
            <h3 className="text-sm font-black uppercase tracking-[0.1em] mb-8 flex items-center gap-2">
              <Clock size={16} className="text-primary" />
              Inventory Timeline
            </h3>

            <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/5">
              {timeline.map((event) => (
                <div key={event.id} className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-[24px] h-[24px] rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold leading-tight">
                      {event.event}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                      <span>{event.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <User size={10} /> {event.user}
                      </span>
                    </div>
                    {event.notes && (
                      <p className="text-xs text-muted-foreground italic mt-2 bg-white/5 p-3 rounded-xl border border-white/5">
                        "{event.notes}"
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {timeline.length === 0 && (
                <p className="text-sm text-muted-foreground italic text-center py-10">
                  No history available
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
