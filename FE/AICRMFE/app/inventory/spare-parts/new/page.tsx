"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Save, Plus, X } from "lucide-react";
import {
  FormGroup,
  FormInput,
  FormSelect,
} from "@/components/forms/form-elements";

export default function NewSparePartPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [compatModel, setCompatModel] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    compatibleModels: [] as string[],
    initialStock: "0",
    costPrice: "",
    sellingPrice: "",
    lowStockThreshold: "5",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Part name is required";
    if (formData.compatibleModels.length === 0)
      newErrors.compatibleModels = "At least one compatible model is required";
    if (!formData.costPrice) newErrors.costPrice = "Cost Price is required";
    if (!formData.sellingPrice) {
      newErrors.sellingPrice = "Selling Price is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addModel = () => {
    if (compatModel && !formData.compatibleModels.includes(compatModel)) {
      setFormData({
        ...formData,
        compatibleModels: [...formData.compatibleModels, compatModel],
      });
      setCompatModel("");
    }
  };

  const removeModel = (model: string) => {
    setFormData({
      ...formData,
      compatibleModels: formData.compatibleModels.filter((m) => m !== model),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        router.push("/inventory/spare-parts");
      }, 1000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ChevronLeft
          size={20}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Back to List
      </button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Add New Spare Part
        </h1>
        <p className="text-muted-foreground mt-1">
          Register technician inventory for device component repairs.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-card p-10 rounded-[2.5rem] space-y-10"
      >
        <FormGroup label="Part Specifications">
          <FormInput
            label="Part Name"
            placeholder="e.g. iPhone 15 Display Unit"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
          />
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground ml-1">
              Compatible Models
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. iPhone 15 Pro"
                value={compatModel}
                onChange={(e) => setCompatModel(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addModel())
                }
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all"
              />
              <button
                type="button"
                onClick={addModel}
                className="px-4 bg-primary text-primary-foreground rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.compatibleModels.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1 bg-white/10 rounded-lg text-xs font-bold flex items-center gap-2 border border-white/10"
                >
                  {m}
                  <button
                    type="button"
                    onClick={() => removeModel(m)}
                    className="text-rose-500"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
            {errors.compatibleModels && (
              <p className="text-xs text-rose-400 ml-1">
                {errors.compatibleModels}
              </p>
            )}
          </div>
        </FormGroup>

        <FormGroup label="Inventory & Pricing">
          <FormInput
            label="Initial Stock"
            type="number"
            value={formData.initialStock}
            onChange={(e) =>
              setFormData({ ...formData, initialStock: e.target.value })
            }
          />
          <FormInput
            label="Low Stock Threshold"
            type="number"
            value={formData.lowStockThreshold}
            onChange={(e) =>
              setFormData({ ...formData, lowStockThreshold: e.target.value })
            }
          />
          <FormInput
            label="Cost Price (₹)"
            type="number"
            value={formData.costPrice}
            onChange={(e) =>
              setFormData({ ...formData, costPrice: e.target.value })
            }
            error={errors.costPrice}
          />
          <FormInput
            label="Selling Price (₹)"
            type="number"
            value={formData.sellingPrice}
            onChange={(e) =>
              setFormData({ ...formData, sellingPrice: e.target.value })
            }
            error={errors.sellingPrice}
          />
        </FormGroup>

        <div className="flex justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-8 py-3 rounded-2xl font-bold hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-10 py-3 bg-primary text-primary-foreground rounded-2xl font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Save size={20} />
            {loading ? "Saving..." : "Save Part"}
          </button>
        </div>
      </form>
    </div>
  );
}
