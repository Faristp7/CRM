"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Save } from "lucide-react";
import {
  FormGroup,
  FormInput,
  FormSelect,
} from "@/components/forms/form-elements";

export default function NewAccessoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    initialStock: "0",
    costPrice: "",
    sellingPrice: "",
    lowStockThreshold: "10",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.category) newErrors.category = "Category is required";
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
      setTimeout(() => {
        setLoading(false);
        router.push("/inventory/accessories");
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
        <h1 className="text-3xl font-bold tracking-tight">Add New Accessory</h1>
        <p className="text-muted-foreground mt-1">
          Add bulk items like cases, chargers, or audio gear.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-card p-10 rounded-[2.5rem] space-y-10"
      >
        <FormGroup label="Basic Details">
          <FormInput
            label="Accessory Name"
            placeholder="e.g. iPhone 15 Silicone Case"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
          />
          <FormSelect
            label="Category"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            error={errors.category}
            options={[
              { value: "Case", label: "Case" },
              { value: "Charger", label: "Charger" },
              { value: "Audio", label: "Audio" },
              { value: "Cables", label: "Cables" },
              { value: "Screen Protector", label: "Screen Protector" },
              { value: "Other", label: "Other" },
            ]}
          />
        </FormGroup>

        <FormGroup label="Stock & Pricing">
          <FormInput
            label="Initial Stock Quantity"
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
            {loading ? "Saving..." : "Save Accessory"}
          </button>
        </div>
      </form>
    </div>
  );
}
