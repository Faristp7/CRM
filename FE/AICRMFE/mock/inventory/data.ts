export type InventoryStatus = "AVAILABLE" | "RESERVED" | "SOLD" | "RETURNED";

export interface ProductInventory {
  id: string;
  brand: string;
  model: string;
  imei: string;
  costPrice: number;
  sellingPrice: number;
  status: InventoryStatus;
  addedDate: string;
  supplier?: string;
  purchaseDate?: string;
  soldDate?: string;
  linkedSaleId?: string;
  warrantyEndDate?: string;
}

export interface AccessoryInventory {
  id: string;
  name: string;
  category: string;
  stock: number;
  costPrice: number;
  sellingPrice: number;
  lowStockThreshold: number;
  addedDate: string;
}

export interface SparePartInventory {
  id: string;
  name: string;
  compatibleModels: string[];
  stock: number;
  costPrice: number;
  sellingPrice: number;
  lowStockThreshold: number;
  addedDate: string;
}

export interface InventoryTimelineEvent {
  id: string;
  inventoryId: string;
  event: string;
  date: string;
  user: string;
  notes?: string;
}

export const mockProductInventory: ProductInventory[] = [
  {
    id: "PROD-001",
    brand: "Apple",
    model: "iPhone 15 Pro Max - 256GB - Blue",
    imei: "358946616700001",
    costPrice: 125000,
    sellingPrice: 144900,
    status: "AVAILABLE",
    addedDate: "2024-03-01",
    supplier: "Apple India Pvt Ltd",
    purchaseDate: "2024-02-28",
  },
  {
    id: "PROD-002",
    brand: "Samsung",
    model: "Galaxy S24 Ultra - 512GB - Titanium",
    imei: "358946616700002",
    costPrice: 115000,
    sellingPrice: 129999,
    status: "SOLD",
    addedDate: "2024-03-05",
    supplier: "Samsung Electronics",
    purchaseDate: "2024-03-04",
    soldDate: "2024-03-12",
    linkedSaleId: "SL-001",
    warrantyEndDate: "2025-03-12",
  },
  {
    id: "PROD-003",
    brand: "Google",
    model: "Pixel 8 Pro - 128GB - Porcelain",
    imei: "358946616700003",
    costPrice: 95000,
    sellingPrice: 106999,
    status: "RESERVED",
    addedDate: "2024-03-08",
    supplier: "Google Store",
    purchaseDate: "2024-03-07",
  },
  {
    id: "PROD-004",
    brand: "Apple",
    model: "iPhone 15 - 128GB - Pink",
    imei: "358946616700004",
    costPrice: 72000,
    sellingPrice: 79900,
    status: "AVAILABLE",
    addedDate: "2024-03-10",
    supplier: "Apple India Pvt Ltd",
    purchaseDate: "2024-03-09",
  },
  {
    id: "PROD-005",
    brand: "Xiaomi",
    model: "Redmi Note 13 Pro+ - 256GB",
    imei: "358946616700005",
    costPrice: 28000,
    sellingPrice: 33999,
    status: "RETURNED",
    addedDate: "2024-03-01",
    supplier: "Xiaomi India",
    purchaseDate: "2024-02-28",
  },
];

export const mockAccessoryInventory: AccessoryInventory[] = [
  {
    id: "ACC-001",
    name: "Apple 20W USB-C Power Adapter",
    category: "Charger",
    stock: 45,
    costPrice: 1500,
    sellingPrice: 1900,
    lowStockThreshold: 10,
    addedDate: "2024-03-01",
  },
  {
    id: "ACC-002",
    name: "MagSafe Silicone Case - Midnight",
    category: "Case",
    stock: 8,
    costPrice: 3500,
    sellingPrice: 4900,
    lowStockThreshold: 10,
    addedDate: "2024-03-02",
  },
  {
    id: "ACC-003",
    name: "Samsung 45W Travel Adapter",
    category: "Charger",
    stock: 20,
    costPrice: 2800,
    sellingPrice: 3499,
    lowStockThreshold: 5,
    addedDate: "2024-03-05",
  },
];

export const mockSparePartInventory: SparePartInventory[] = [
  {
    id: "SPARE-001",
    name: "iPhone 15 Pro Max Display Unit",
    compatibleModels: ["iPhone 15 Pro Max"],
    stock: 5,
    costPrice: 22000,
    sellingPrice: 28500,
    lowStockThreshold: 2,
    addedDate: "2024-03-01",
  },
  {
    id: "SPARE-002",
    name: "Samsung S24 Ultra Battery",
    compatibleModels: ["Galaxy S24 Ultra"],
    stock: 12,
    costPrice: 3500,
    sellingPrice: 5500,
    lowStockThreshold: 5,
    addedDate: "2024-03-05",
  },
  {
    id: "SPARE-003",
    name: "Type-C Charging Port Connector",
    compatibleModels: ["Universal", "iPhone 15 Series", "S24 Series"],
    stock: 45,
    costPrice: 450,
    sellingPrice: 1200,
    lowStockThreshold: 10,
    addedDate: "2024-03-01",
  },
];

export const mockInventoryTimeline: InventoryTimelineEvent[] = [
  {
    id: "EV-001",
    inventoryId: "PROD-001",
    event: "Product Received",
    date: "2024-03-01 10:30 AM",
    user: "Shibin Joseph",
    notes: "Batch receipt from Apple India.",
  },
  {
    id: "EV-002",
    inventoryId: "PROD-002",
    event: "Product Received",
    date: "2024-03-05 11:00 AM",
    user: "Shibin Joseph",
  },
  {
    id: "EV-003",
    inventoryId: "PROD-002",
    event: "Sold to Customer",
    date: "2024-03-12 04:45 PM",
    user: "Sarah J",
    notes: "Invoice #INV-2024-001",
  },
];
