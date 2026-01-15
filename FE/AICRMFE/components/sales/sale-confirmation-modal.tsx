import React from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SaleConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  totalAmount: number;
  paidAmount: number;
}

export function SaleConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  totalAmount,
  paidAmount,
}: SaleConfirmationModalProps) {
  if (!isOpen) return null;

  const balanceDue = totalAmount - paidAmount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass-card max-w-md w-full p-8 rounded-[2.5rem] shadow-2xl border border-white/10 animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-primary" />
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        <h3 className="text-2xl font-black mb-2">Complete Sale?</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          You are about to complete this sale. This action will finalize the
          inventory changes and generate an invoice. This action cannot be
          edited later.
        </p>

        <div className="space-y-4 mb-8">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="font-bold font-mono">
                ₹{totalAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Paid Amount</span>
              <span className="font-bold font-mono text-emerald-400">
                ₹{paidAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm pt-3 border-t border-white/5">
              <span className="text-muted-foreground font-bold">
                Balance Due
              </span>
              <span
                className={cn(
                  "font-black font-mono",
                  balanceDue > 0 ? "text-rose-400" : "text-emerald-400"
                )}
              >
                ₹{balanceDue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={onConfirm}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-black flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
          >
            <CheckCircle2 size={18} />
            CONFIRM SALE
          </button>
          <button
            onClick={onClose}
            className="w-full py-4 bg-white/5 border border-white/10 text-foreground rounded-2xl font-bold hover:bg-white/10 transition-colors"
          >
            GO BACK
          </button>
        </div>
      </div>
    </div>
  );
}
