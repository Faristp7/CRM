"use client";

import { useState, useMemo } from "react";
import {
  FormInput,
  FormSelect,
  FormGroup,
} from "@/components/forms/form-elements";
import {
  ShoppingCart,
  Trash2,
  Plus,
  ReceiptIndianRupee,
  Lock,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { mockCustomers, mockProducts, mockAccessories } from "@/mock/data";
import { PaymentBreakdown } from "@/components/sales/payment-breakdown";
import { SaleConfirmationModal } from "@/components/sales/sale-confirmation-modal";
import { cn } from "@/lib/utils";

type SaleState = "DRAFT" | "SUBMITTING" | "COMPLETED";

export default function NewSalePage() {
  const [saleState, setSaleState] = useState<SaleState>("DRAFT");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [discount, setDiscount] = useState(0);
  const [paidAmount, setPaidAmount] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = useMemo(
    () =>
      selectedItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [selectedItems]
  );
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax - discount;

  const addItem = (item: any, type: "product" | "accessory") => {
    if (type === "product" && selectedItems.some((i) => i.id === item.id)) {
      setError("This IMEI is already added to the sale.");
      return;
    }
    setError(null);
    setSelectedItems([...selectedItems, { ...item, quantity: 1, type }]);
  };

  const removeItem = (id: string) => {
    setSelectedItems(selectedItems.filter((i) => i.id !== id));
  };

  const handleCompleteSale = () => {
    if (!selectedCustomerId) {
      setError("Please select a customer first.");
      return;
    }
    if (selectedItems.length === 0) {
      setError("Please add at least one item to the sale.");
      return;
    }
    setError(null);
    setShowConfirmModal(true);
  };

  const confirmSale = async () => {
    setShowConfirmModal(false);
    setSaleState("SUBMITTING");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSaleState("COMPLETED");
  };

  if (saleState === "COMPLETED") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="w-24 h-24 rounded-[2.5rem] bg-emerald-500/10 flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400" />
        </div>
        <div>
          <h1 className="text-4xl font-black tracking-tight">
            Sale Completed!
          </h1>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            The invoice has been generated and inventory has been updated.
          </p>
        </div>
        <div className="flex gap-4 pt-4">
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            Create Another Sale
          </button>
          <button
            onClick={() => (window.location.href = "/sales/list")}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-colors"
          >
            View Sales List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">New Sale</h1>
          <p className="text-muted-foreground mt-1">
            Create a new customer invoice.
          </p>
        </div>
        {saleState === "SUBMITTING" && (
          <div className="flex items-center gap-3 px-4 py-2 bg-primary/10 border border-primary/20 rounded-xl text-primary text-sm font-bold animate-pulse">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            Finalizing Sale...
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 text-rose-400 text-sm font-bold animate-in slide-in-from-top-2">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div
            className={cn(
              "glass-card p-8 rounded-[2.5rem] transition-opacity duration-300",
              saleState === "SUBMITTING" && "opacity-50 pointer-events-none"
            )}
          >
            <FormGroup label="Customer Information">
              <FormSelect
                label="Select Customer"
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                options={mockCustomers.map((c) => ({
                  value: c.id,
                  label: `${c.name} (${c.phone})`,
                }))}
              />
              <div className="flex items-end pb-1 text-primary hover:underline cursor-pointer text-sm font-bold">
                <Plus size={16} className="mr-1" /> Add New Customer
              </div>
            </FormGroup>

            <div className="mt-12 space-y-8">
              <FormGroup label="Item Selection">
                <FormSelect
                  label="Add Product (IMEI)"
                  options={mockProducts.map((p) => ({
                    value: p.id,
                    label: `${p.model} - ${p.imei}`,
                  }))}
                  onChange={(e) => {
                    const p = mockProducts.find(
                      (prod) => prod.id === e.target.value
                    );
                    if (p)
                      addItem(
                        {
                          id: p.id,
                          name: p.model,
                          price: p.sellingPrice,
                          imei: p.imei,
                        },
                        "product"
                      );
                    e.target.value = "";
                  }}
                />
                <FormSelect
                  label="Add Accessory"
                  options={mockAccessories.map((a) => ({
                    value: a.id,
                    label: `${a.name} (₹${a.price})`,
                  }))}
                  onChange={(e) => {
                    const a = mockAccessories.find(
                      (acc) => acc.id === e.target.value
                    );
                    if (a)
                      addItem(
                        { id: a.id, name: a.name, price: a.price },
                        "accessory"
                      );
                    e.target.value = "";
                  }}
                />
              </FormGroup>
            </div>

            <div className="mt-12">
              <h3 className="text-sm font-black uppercase tracking-widest text-primary/80 border-b border-white/5 pb-2 mb-6">
                Payment Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormGroup label="Method & Discount" className="md:col-span-1">
                  <FormSelect
                    label="Payment Method"
                    options={[
                      { value: "cash", label: "Cash" },
                      { value: "upi", label: "UPI" },
                      { value: "card", label: "Credit/Debit Card" },
                      { value: "split", label: "Split Payment" },
                    ]}
                  />
                  <FormInput
                    label="Discount (₹)"
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                  />
                </FormGroup>

                <div className="md:col-span-1">
                  <PaymentBreakdown
                    totalAmount={total}
                    paidAmount={paidAmount}
                    onPaidAmountChange={setPaidAmount}
                    disabled={saleState === "SUBMITTING"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="glass-card p-8 rounded-[2.5rem] sticky top-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Order Summary</h3>
            </div>

            <div className="space-y-4 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {selectedItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                    <ShoppingCart className="w-5 h-5 text-muted-foreground/40" />
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    Your cart is empty
                  </p>
                </div>
              ) : (
                selectedItems.map((item) => (
                  <div
                    key={`${item.id}-${item.type}`}
                    className="flex items-start justify-between gap-4 group p-3 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                  >
                    <div className="flex gap-3">
                      {item.type === "product" && (
                        <div
                          className="mt-1 text-primary cursor-help"
                          title="Reserved until sale completion"
                        >
                          <Lock size={14} />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold leading-tight">
                          {item.name}
                        </p>
                        {item.imei && (
                          <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                            IMEI: {item.imei}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          1 x ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 opacity-0 group-hover:opacity-100 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                      disabled={saleState === "SUBMITTING"}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-3 pt-6 border-t border-white/5">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground font-medium">
                  Subtotal
                </span>
                <span className="font-bold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground font-medium">
                  GST (18%)
                </span>
                <span className="font-bold">₹{tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground font-medium">
                  Discount
                </span>
                <span className="text-rose-400 font-bold">
                  -₹{discount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-2xl font-black pt-5 border-t border-white/10 text-primary">
                <span>Total</span>
                <span className="font-mono">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleCompleteSale}
              disabled={saleState === "SUBMITTING"}
              className={cn(
                "w-full mt-8 py-5 bg-primary text-primary-foreground rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20",
                saleState === "SUBMITTING"
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:scale-[1.02] active:scale-[0.98]"
              )}
            >
              <ReceiptIndianRupee size={20} />
              {saleState === "SUBMITTING" ? "PROCESSING..." : "COMPLETE SALE"}
            </button>
          </div>
        </div>
      </div>

      <SaleConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmSale}
        totalAmount={total}
        paidAmount={paidAmount}
      />
    </div>
  );
}
