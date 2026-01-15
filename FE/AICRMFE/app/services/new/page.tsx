"use client";

import { useState, useEffect } from "react";
import {
  FormInput,
  FormSelect,
  FormGroup,
} from "@/components/forms/form-elements";
import {
  Wrench,
  Calendar,
  ClipboardCheck,
  ShieldCheck,
  Search,
} from "lucide-react";
import { mockCustomers, mockStaff, mockSales } from "@/mock/data";
import { WarrantyBadge } from "@/components/services/warranty-badge";
import { cn } from "@/lib/utils";

const issues = [
  "Screen Cracked",
  "Battery Issue",
  "Water Damage",
  "No Power",
  "Charging Port",
  "Software Bug",
  "Speaker/Mic",
];

export default function NewServicePage() {
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [imei, setImei] = useState("");
  const [warrantyInfo, setWarrantyInfo] = useState<{
    isUnderWarranty: boolean;
    endDate?: string;
    invoiceNo?: string;
  } | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<number | string>("");

  useEffect(() => {
    if (imei.length >= 10) {
      const sale = mockSales.find((s) =>
        s.items.some(
          (item) => item.type === "product" && (item as any).imei === imei
        )
      );

      if (sale) {
        const saleDate = new Date(sale.date);
        const oneYearLater = new Date(saleDate);
        oneYearLater.setFullYear(saleDate.getFullYear() + 1);

        const isUnderWarranty = oneYearLater > new Date();

        setWarrantyInfo({
          isUnderWarranty,
          endDate: oneYearLater.toISOString().split("T")[0],
          invoiceNo: sale.invoiceNo,
        });

        if (isUnderWarranty) {
          setEstimatedCost(0);
        }
      } else {
        setWarrantyInfo(null);
      }
    } else {
      setWarrantyInfo(null);
    }
  }, [imei]);

  const toggleIssue = (issue: string) => {
    setSelectedIssues((prev) =>
      prev.includes(issue) ? prev.filter((i) => i !== issue) : [...prev, issue]
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New Service Job</h1>
        <p className="text-muted-foreground mt-1">
          Register a device for repair or service.
        </p>
      </div>

      <div className="max-w-4xl space-y-8">
        {warrantyInfo && (
          <WarrantyBadge
            isUnderWarranty={warrantyInfo.isUnderWarranty}
            warrantyEndDate={warrantyInfo.endDate}
            invoiceNo={warrantyInfo.invoiceNo}
          />
        )}

        <div className="glass-card p-8 rounded-[2.5rem]">
          <FormGroup label="Customer & Device">
            <FormSelect
              label="Select Customer"
              options={mockCustomers.map((c) => ({
                value: c.id,
                label: `${c.name} (${c.phone})`,
              }))}
            />
            <FormInput
              label="IMEI / Serial"
              placeholder="Enter IMEI to check warranty"
              value={imei}
              onChange={(e) => setImei(e.target.value)}
            />
            <FormInput label="Device Model" placeholder="e.g. iPhone 13 Pro" />
            <FormSelect
              label="Assigned Technician"
              options={mockStaff
                .filter((s) => s.role === "Technician")
                .map((s) => ({ value: s.id, label: s.name }))}
            />
          </FormGroup>

          <div className="mt-12">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary/80 border-b border-white/5 pb-2 mb-6 flex items-center gap-2">
              <ClipboardCheck size={16} /> Issue Checklist
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {issues.map((issue) => (
                <button
                  key={issue}
                  onClick={() => toggleIssue(issue)}
                  className={cn(
                    "px-4 py-3 rounded-xl border text-xs font-bold transition-all text-center",
                    selectedIssues.includes(issue)
                      ? "bg-primary/20 border-primary text-primary"
                      : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/20"
                  )}
                >
                  {issue}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <FormInput
                label="Other Issue Details"
                placeholder="Describe the problem in detail..."
              />
            </div>
          </div>

          <div className="mt-12">
            <FormGroup label="Cost & Timeline">
              <div className="relative">
                <FormInput
                  label="Estimated Cost (₹)"
                  type="number"
                  placeholder="0.00"
                  value={estimatedCost}
                  onChange={(e) => setEstimatedCost(e.target.value)}
                  disabled={warrantyInfo?.isUnderWarranty}
                  className={cn(warrantyInfo?.isUnderWarranty && "opacity-50")}
                />
                {warrantyInfo?.isUnderWarranty && (
                  <div className="absolute right-3 bottom-3 flex items-center gap-1.5 text-[10px] font-black uppercase text-emerald-400">
                    <ShieldCheck size={12} />
                    Warranty Applied
                  </div>
                )}
              </div>
              <FormInput label="Expected Delivery Date" type="date" />
            </FormGroup>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex gap-4">
            <button className="flex-1 py-4 bg-primary text-primary-foreground rounded-[1.5rem] font-black flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              <Wrench size={20} />
              CREATE SERVICE JOB
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-[1.5rem] font-bold hover:bg-white/10 transition-colors">
              Print Job Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
