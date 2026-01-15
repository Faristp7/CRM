import React from "react";
import { ShieldCheck, ShieldAlert, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface WarrantyBadgeProps {
  isUnderWarranty: boolean;
  warrantyEndDate?: string;
  invoiceNo?: string;
  className?: string;
}

export function WarrantyBadge({
  isUnderWarranty,
  warrantyEndDate,
  invoiceNo,
  className,
}: WarrantyBadgeProps) {
  return (
    <div
      className={cn(
        "p-6 rounded-[2rem] border animate-in zoom-in-95 duration-500",
        isUnderWarranty
          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
          : "bg-rose-500/10 border-rose-500/20 text-rose-400",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center",
              isUnderWarranty ? "bg-emerald-500/20" : "bg-rose-500/20"
            )}
          >
            {isUnderWarranty ? (
              <ShieldCheck className="w-6 h-6" />
            ) : (
              <ShieldAlert className="w-6 h-6" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-black">
              {isUnderWarranty ? "Under Warranty" : "Out of Warranty"}
            </h3>
            <p className="text-xs opacity-70 mt-1 uppercase tracking-widest font-bold">
              {isUnderWarranty
                ? "Complimentary Repair Service"
                : "Standard Service Rates Apply"}
            </p>
          </div>
        </div>
        {isUnderWarranty && (
          <div className="text-right">
            <span className="px-3 py-1 bg-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
              FREE SERVICE
            </span>
          </div>
        )}
      </div>

      {isUnderWarranty && (
        <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-black opacity-50 flex items-center gap-1">
              <Calendar size={10} /> Valid Until
            </p>
            <p className="text-sm font-bold">{warrantyEndDate}</p>
          </div>
          {invoiceNo && (
            <div className="space-y-1 text-right">
              <p className="text-[10px] uppercase font-black opacity-50">
                Linked Invoice
              </p>
              <p className="text-sm font-mono font-bold">{invoiceNo}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
