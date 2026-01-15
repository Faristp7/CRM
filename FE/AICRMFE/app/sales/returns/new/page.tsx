"use client";

import { useState, useMemo } from "react";
import {
  FormInput,
  FormSelect,
  FormGroup,
} from "@/components/forms/form-elements";
import {
  Search,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Package,
  ArrowLeft,
  ChevronRight,
  Info,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { mockSales } from "@/mock/data";
import { ReturnItemSelector } from "@/components/sales/return-item-selector";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ReturnStep = "SEARCH" | "ITEMS" | "DETAILS" | "CONFIRM" | "COMPLETED";

export default function NewReturnPage() {
  const [step, setStep] = useState<ReturnStep>("SEARCH");
  const [invoiceNo, setInvoiceNo] = useState("");
  const [foundSale, setFoundSale] = useState<any>(null);
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>(
    {}
  );
  const [refundAmount, setRefundAmount] = useState<number>(0);
  const [reason, setReason] = useState("Defective");
  const [action, setAction] = useState("Refund");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const searchInvoice = () => {
    const sale = mockSales.find(
      (s) => s.invoiceNo.toLowerCase() === invoiceNo.toLowerCase()
    );
    if (sale) {
      if (sale.status === "Pending") {
        setError("Cannot return items from a pending or cancelled invoice.");
        return;
      }
      setFoundSale(sale);
      setStep("ITEMS");
      setError(null);
    } else {
      setError("Invoice not found. Please check the number.");
    }
  };

  const handleToggleItem = (id: string) => {
    const item = foundSale.items.find((i: any) => i.id === id);
    setSelectedItems((prev) => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = 1;
      }
      return next;
    });
  };

  const handleUpdateQuantity = (id: string, qty: number) => {
    setSelectedItems((prev) => ({ ...prev, [id]: qty }));
  };

  const totalRefundableAmount = useMemo(() => {
    if (!foundSale) return 0;
    return Object.entries(selectedItems).reduce((acc, [id, qty]) => {
      const item = foundSale.items.find((i: any) => i.id === id);
      return acc + (item?.price || 0) * qty;
    }, 0);
  }, [selectedItems, foundSale]);

  const goToDetails = () => {
    if (Object.keys(selectedItems).length === 0) {
      setError("Please select at least one item to return.");
      return;
    }
    setRefundAmount(totalRefundableAmount);
    setStep("DETAILS");
    setError(null);
  };

  const goToConfirm = () => {
    if (refundAmount > totalRefundableAmount) {
      setError("Refund amount cannot exceed the total refundable amount.");
      return;
    }
    setStep("CONFIRM");
    setError(null);
  };

  const handleSubmitReturn = async () => {
    setIsSubmitting(true);
    setError(null);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setStep("COMPLETED");
  };

  if (step === "COMPLETED") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="w-24 h-24 rounded-[2.5rem] bg-emerald-500/10 flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400" />
        </div>
        <div>
          <h1 className="text-4xl font-black tracking-tight">
            Return Successful!
          </h1>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            The return has been processed. The inventory status of returned
            IMEIs has been updated to "RETURNED".
          </p>
        </div>
        <div className="flex gap-4 pt-4">
          <Link href="/sales/returns">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              Back to Returns List
            </button>
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-colors"
          >
            New Return
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              if (step === "ITEMS") setStep("SEARCH");
              else if (step === "DETAILS") setStep("ITEMS");
              else if (step === "CONFIRM") setStep("DETAILS");
              else window.history.back();
            }}
            className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Process Return
            </h1>
            <p className="text-muted-foreground mt-1">
              Step{" "}
              {step === "SEARCH"
                ? 1
                : step === "ITEMS"
                ? 2
                : step === "DETAILS"
                ? 3
                : 4}{" "}
              of 4:{" "}
              {step === "SEARCH"
                ? "Lookup Invoice"
                : step === "ITEMS"
                ? "Select Items"
                : step === "DETAILS"
                ? "Return Details"
                : "Confirmation"}
            </p>
          </div>
        </div>

        {step !== "SEARCH" && foundSale && (
          <div className="flex items-center gap-4 px-6 py-3 bg-white/5 border border-white/5 rounded-2xl">
            <div className="text-right">
              <p className="text-[10px] font-black uppercase text-muted-foreground">
                Invoice
              </p>
              <p className="text-sm font-bold font-mono text-primary">
                {foundSale.invoiceNo}
              </p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-right">
              <p className="text-[10px] font-black uppercase text-muted-foreground">
                Customer
              </p>
              <p className="text-sm font-bold">{foundSale.customerName}</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 text-rose-400 text-sm font-bold animate-in slide-in-from-top-2">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

      {step === "SEARCH" && (
        <div className="max-w-xl mx-auto py-12">
          <div className="glass-card p-10 rounded-[2.5rem] text-center space-y-8">
            <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8 text-primary" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black">Search Invoice</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Enter the invoice number from the customer's receipt to begin
                the return process.
              </p>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="e.g. INV-2024-001"
                value={invoiceNo}
                onChange={(e) => setInvoiceNo(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && searchInvoice()}
                className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-xl font-mono text-center focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-muted-foreground/20"
              />
              <button
                onClick={searchInvoice}
                className="w-full py-5 bg-primary text-primary-foreground rounded-2xl font-black flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              >
                FIND INVOICE
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {(step === "ITEMS" || step === "DETAILS" || step === "CONFIRM") &&
        foundSale && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="lg:col-span-2 space-y-8">
              {step === "ITEMS" && (
                <div className="glass-card p-8 rounded-[2.5rem]">
                  <ReturnItemSelector
                    items={foundSale.items.map((i: any) => ({
                      ...i,
                      alreadyReturned: i.id === "REJECTED_MOCK_ID", // Simulate some items already returned
                    }))}
                    selectedItems={selectedItems}
                    onToggleItem={handleToggleItem}
                    onUpdateQuantity={handleUpdateQuantity}
                  />

                  <div className="mt-12 flex justify-end">
                    <button
                      onClick={goToDetails}
                      className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                    >
                      CONTINUE TO DETAILS
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {step === "DETAILS" && (
                <div className="glass-card p-8 rounded-[2.5rem] space-y-12">
                  <FormGroup label="Return Reason & Action">
                    <FormSelect
                      label="Reason for Return"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      options={[
                        {
                          value: "Defective",
                          label: "Defective / Not Working",
                        },
                        {
                          value: "Customer Return",
                          label: "Customer Change of Mind",
                        },
                        { value: "Wrong Item", label: "Wrong Item Delivered" },
                        { value: "Other", label: "Other / Mis-sold" },
                      ]}
                    />
                    <FormSelect
                      label="Desired Action"
                      value={action}
                      onChange={(e) => setAction(e.target.value)}
                      options={[
                        { value: "Refund", label: "Full/Partial Refund" },
                        { value: "Exchange", label: "Product Exchange" },
                        { value: "Store Credit", label: "Issue Store Credit" },
                      ]}
                    />
                  </FormGroup>

                  <div className="space-y-4">
                    <h3 className="text-sm font-black uppercase tracking-widest text-primary/80 border-b border-white/5 pb-2">
                      Financial Adjustment
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <FormInput
                        label="Refund / Assessment Amount (₹)"
                        type="number"
                        value={refundAmount}
                        onChange={(e) =>
                          setRefundAmount(Number(e.target.value))
                        }
                        error={
                          refundAmount > totalRefundableAmount
                            ? "Exceeds refundable limit"
                            : ""
                        }
                      />
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col justify-center">
                        <p className="text-[10px] uppercase font-black text-muted-foreground mb-1">
                          Max Refundable
                        </p>
                        <p className="text-xl font-bold">
                          ₹{totalRefundableAmount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-8 border-t border-white/5">
                    <button
                      onClick={goToConfirm}
                      className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                    >
                      PREVIEW SUMMARY
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {step === "CONFIRM" && (
                <div className="glass-card p-10 rounded-[2.5rem] space-y-10 animate-in zoom-in-95 duration-500">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-amber-500/10 flex items-center justify-center mx-auto text-amber-500">
                      <AlertCircle size={32} />
                    </div>
                    <h2 className="text-3xl font-black">Final Confirmation</h2>
                    <p className="text-muted-foreground">
                      Please review the return details before finalizing.
                    </p>
                  </div>

                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5 space-y-6">
                    <div className="grid grid-cols-2 gap-12">
                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] uppercase font-black text-muted-foreground">
                            Reason
                          </p>
                          <p className="font-bold">{reason}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-black text-muted-foreground">
                            Action
                          </p>
                          <p className="font-bold text-primary">{action}</p>
                        </div>
                      </div>
                      <div className="text-right flex flex-col justify-center">
                        <p className="text-[10px] uppercase font-black text-muted-foreground mb-1">
                          Refund Amount
                        </p>
                        <p className="text-4xl font-black text-primary font-mono tracking-tighter">
                          ₹{refundAmount.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                      <p className="text-xs text-amber-500 font-bold leading-relaxed flex items-start gap-3">
                        <ShieldCheck size={18} className="shrink-0" />
                        Returned IMEI products will be marked as "RETURNED" in
                        inventory and cannot be resold as new.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <button
                      onClick={handleSubmitReturn}
                      disabled={isSubmitting}
                      className="w-full py-5 bg-primary text-primary-foreground rounded-2xl font-black flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                    >
                      {isSubmitting ? (
                        <span className="animate-pulse">
                          PROCESSING RETURN...
                        </span>
                      ) : (
                        <>
                          <CheckCircle2 size={20} />
                          CONFIRM & FINALISE
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setStep("DETAILS")}
                      className="w-full py-4 text-muted-foreground font-bold hover:text-foreground transition-colors"
                    >
                      Go Back & Edit
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="glass-card p-8 rounded-[2.5rem] sticky top-24 space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Return Summary</h3>
                </div>

                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {Object.keys(selectedItems).length === 0 ? (
                    <div className="py-12 text-center">
                      <Package className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground italic">
                        No items selected
                      </p>
                    </div>
                  ) : (
                    Object.entries(selectedItems).map(([id, qty]) => {
                      const item = foundSale.items.find(
                        (i: any) => i.id === id
                      );
                      return (
                        <div
                          key={id}
                          className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-start group"
                        >
                          <div className="flex gap-3">
                            <div className="mt-1 text-primary">
                              {item.type === "product" ? (
                                <ShieldCheck size={14} />
                              ) : (
                                <Package size={14} />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-bold leading-tight">
                                {item.name}
                              </p>
                              <p className="text-[10px] text-muted-foreground mt-1">
                                {qty} x ₹{item.price.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold">
                            ₹{(item.price * qty).toLocaleString()}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="space-y-3 pt-6 border-t border-white/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground text-[10px] uppercase tracking-widest font-black">
                      Total Market Value
                    </span>
                    <span className="font-bold">
                      ₹{totalRefundableAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-2xl font-black pt-4 text-primary">
                    <span className="tracking-tighter uppercase text-xs mt-2 self-start opacity-70">
                      Refund Total
                    </span>
                    <span className="font-mono">
                      ₹{refundAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {step === "ITEMS" && Object.keys(selectedItems).length > 0 && (
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl text-[10px] font-black uppercase text-primary tracking-widest text-center animate-pulse">
                    Ready to proceed
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
