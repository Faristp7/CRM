"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Save } from "lucide-react";
import {
  FormGroup,
  FormInput,
  FormSelect,
} from "@/components/forms/form-elements";
import { mockProductInventory } from "@/mock/inventory/data";

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    imei: "",
    costPrice: "",
    sellingPrice: "",
    supplier: "",
    purchaseDate: new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.brand) newErrors.brand = "Brand is required";
    if (!formData.model) newErrors.model = "Model is required";
    if (!formData.imei) {
      newErrors.imei = "IMEI is required";
    } else if (mockProductInventory.some((p) => p.imei === formData.imei)) {
      newErrors.imei = "IMEI already exists in inventory";
    }
    if (!formData.costPrice) newErrors.costPrice = "Cost Price is required";
    if (!formData.sellingPrice) {
      newErrors.sellingPrice = "Selling Price is required";
    } else if (Number(formData.sellingPrice) < Number(formData.costPrice)) {
      newErrors.sellingPrice = "Selling Price cannot be less than Cost Price";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        router.push("/inventory/products");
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

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
          <p className="text-muted-foreground mt-1">
            Register a new IMEI-based device into the inventory.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-card p-10 rounded-[2.5rem] space-y-10"
      >
        <FormGroup label="Device Information">
          <FormInput
            label="Brand"
            placeholder="e.g. Apple"
            value={formData.brand}
            onChange={(e) =>
              setFormData({ ...formData, brand: e.target.value })
            }
            error={errors.brand}
          />
          <FormInput
            label="Model"
            placeholder="e.g. iPhone 15 Pro Max"
            value={formData.model}
            onChange={(e) =>
              setFormData({ ...formData, model: e.target.value })
            }
            error={errors.model}
          />
          <FormInput
            label="IMEI Number"
            placeholder="15-digit unique IMEI"
            value={formData.imei}
            onChange={(e) => setFormData({ ...formData, imei: e.target.value })}
            error={errors.imei}
            maxLength={15}
          />
          <FormSelect
            label="Initial Status"
            defaultValue="AVAILABLE"
            disabled
            options={[{ value: "AVAILABLE", label: "Available" }]}
          />
        </FormGroup>

        <FormGroup label="Pricing & Sourcing">
          <FormInput
            label="Cost Price (₹)"
            type="number"
            placeholder="0.00"
            value={formData.costPrice}
            onChange={(e) =>
              setFormData({ ...formData, costPrice: e.target.value })
            }
            error={errors.costPrice}
          />
          <FormInput
            label="Selling Price (₹)"
            type="number"
            placeholder="0.00"
            value={formData.sellingPrice}
            onChange={(e) =>
              setFormData({ ...formData, sellingPrice: e.target.value })
            }
            error={errors.sellingPrice}
          />
          <FormInput
            label="Supplier (Optional)"
            placeholder="e.g. Apple India"
            value={formData.supplier}
            onChange={(e) =>
              setFormData({ ...formData, supplier: e.target.value })
            }
          />
          <FormInput
            label="Purchase Date"
            type="date"
            value={formData.purchaseDate}
            onChange={(e) =>
              setFormData({ ...formData, purchaseDate: e.target.value })
            }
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
            {loading ? "Saving..." : "Save Product"}
          </button>
        </div>
      </form>
    </div>
  );
}
