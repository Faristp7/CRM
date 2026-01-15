import React from "react";
import { Check, Info, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface InvoiceItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: "product" | "accessory";
  imei?: string;
  alreadyReturned?: boolean;
}

interface ReturnItemSelectorProps {
  items: InvoiceItem[];
  selectedItems: Record<string, number>;
  onToggleItem: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
  className?: string;
}

export function ReturnItemSelector({
  items,
  selectedItems,
  onToggleItem,
  onUpdateQuantity,
  className,
}: ReturnItemSelectorProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-sm font-black uppercase tracking-widest text-primary/80 border-b border-white/5 pb-2 mb-4">
        Select Items to Return
      </h3>
      <div className="space-y-3">
        {items.map((item) => {
          const isSelected = !!selectedItems[item.id];
          const returnQty = selectedItems[item.id] || 0;
          const isDisabled = item.alreadyReturned;

          return (
            <div
              key={item.id}
              className={cn(
                "p-4 rounded-2xl border transition-all flex items-center justify-between group relative",
                isSelected
                  ? "bg-primary/10 border-primary/30 shadow-lg shadow-primary/5"
                  : isDisabled
                  ? "bg-white/5 border-white/5 opacity-50 cursor-not-allowed"
                  : "bg-white/5 border-white/10 hover:border-white/20 cursor-pointer"
              )}
              onClick={() => !isDisabled && onToggleItem(item.id)}
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                    isSelected
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-white/20 group-hover:border-white/40"
                  )}
                >
                  {isSelected && <Check size={14} strokeWidth={4} />}
                </div>
                <div>
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.imei
                      ? `IMEI: ${item.imei}`
                      : `${item.quantity} available`}{" "}
                    • ₹{item.price.toLocaleString()}
                  </p>
                </div>
              </div>

              {isSelected && item.type === "accessory" && (
                <div
                  className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.id, Math.max(1, returnQty - 1))
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-black w-4 text-center">
                    {returnQty}
                  </span>
                  <button
                    onClick={() =>
                      onUpdateQuantity(
                        item.id,
                        Math.min(item.quantity, returnQty + 1)
                      )
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              )}

              {isDisabled && (
                <div className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-[10px] font-black uppercase text-rose-400 tracking-wider">
                  Returned
                </div>
              )}

              {!isDisabled && item.type === "product" && (
                <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-[10px] font-black uppercase text-amber-500 tracking-wider group-hover:bg-amber-500/20 transition-colors">
                  <Info size={10} />
                  IMEI Restricted
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
