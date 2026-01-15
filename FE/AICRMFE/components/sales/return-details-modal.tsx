import React from "react";
import {
  X,
  Package,
  User,
  Calendar,
  Info,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ReturnRecord } from "@/mock/data";

interface ReturnDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: ReturnRecord | null;
}

export function ReturnDetailsModal({
  isOpen,
  onClose,
  record,
}: ReturnDetailsModalProps) {
  if (!isOpen || !record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass-card max-w-2xl w-full p-8 rounded-[2.5rem] shadow-2xl border border-white/10 animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-start mb-8">
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-[1.25rem] bg-amber-500/10 flex items-center justify-center">
              <RotateCcw className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h3 className="text-2xl font-black">{record.returnId}</h3>
              <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold">
                Invoice: {record.invoiceNo}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-1">
              <User size={10} /> Customer
            </p>
            <p className="text-sm font-bold">{record.customerName}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-1">
              <Calendar size={10} /> Return Date
            </p>
            <p className="text-sm font-bold">{record.date}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-1">
              <Info size={10} /> Status
            </p>
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border",
                record.status === "COMPLETED"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : record.status === "INITIATED"
                  ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-400"
              )}
            >
              {record.status}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/80 border-b border-white/5 pb-2 mb-4">
              Returned Items
            </h4>
            <div className="space-y-3">
              {record.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center"
                >
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <Package size={20} className="text-primary/60" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{item.name}</p>
                      {item.imei && (
                        <p className="text-[10px] font-mono text-muted-foreground">
                          IMEI: {item.imei}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold font-mono">
                      ₹{item.price.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/5">
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-muted-foreground">
                  Reason for Return
                </p>
                <div className="px-4 py-2 bg-white/5 rounded-xl text-sm font-medium border border-white/5">
                  {record.reason}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-muted-foreground">
                  Return Action
                </p>
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-xl text-sm font-black text-primary border border-primary/20">
                  <ShieldCheck size={14} />
                  {record.action}
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col justify-center text-center">
              <p className="text-[10px] uppercase font-black text-muted-foreground mb-2">
                Total Refund Amount
              </p>
              <div className="text-3xl font-black text-primary font-mono tracking-tighter">
                ₹{record.amount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-4 bg-white/5 border border-white/10 text-foreground rounded-[1.25rem] font-bold hover:bg-white/10 transition-colors"
          >
            Close Details
          </button>
          {record.status === "INITIATED" && (
            <button className="flex-1 py-4 bg-primary text-primary-foreground rounded-[1.25rem] font-black hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              Complete Process
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
