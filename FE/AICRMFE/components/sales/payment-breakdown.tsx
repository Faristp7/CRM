import React from "react";
import { FormInput } from "@/components/forms/form-elements";
import { cn } from "@/lib/utils";

interface PaymentBreakdownProps {
  totalAmount: number;
  paidAmount: number;
  onPaidAmountChange: (value: number) => void;
  className?: string;
  disabled?: boolean;
}

export function PaymentBreakdown({
  totalAmount,
  paidAmount,
  onPaidAmountChange,
  className,
  disabled,
}: PaymentBreakdownProps) {
  const balanceDue = totalAmount - paidAmount;

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-6", className)}>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-muted-foreground ml-1">
          Total Amount
        </label>
        <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-primary">
          ₹{totalAmount.toLocaleString()}
        </div>
      </div>

      <FormInput
        label="Paid Now (₹)"
        type="number"
        value={paidAmount}
        onChange={(e) => onPaidAmountChange(Number(e.target.value))}
        placeholder="0.00"
        disabled={disabled}
      />

      <div className="space-y-2 md:col-span-2">
        <label className="text-sm font-semibold text-muted-foreground ml-1">
          Balance Due
        </label>
        <div
          className={cn(
            "px-4 py-3 border rounded-xl text-sm font-black flex justify-between items-center",
            balanceDue > 0
              ? "bg-rose-500/10 border-rose-500/20 text-rose-400"
              : balanceDue < 0
              ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
              : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
          )}
        >
          <span>₹{Math.abs(balanceDue).toLocaleString()}</span>
          <span className="text-[10px] uppercase tracking-tighter opacity-70">
            {balanceDue > 0
              ? "Pending"
              : balanceDue < 0
              ? "Overpaid"
              : "Fully Paid"}
          </span>
        </div>
      </div>
    </div>
  );
}
