export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalVisits: number;
  totalSpend: number;
  lastVisit: string;
  loyaltyPoints: number;
}

export interface Product {
  id: string;
  brand: string;
  model: string;
  imei: string;
  costPrice: number;
  sellingPrice: number;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  category: "Smartphone" | "Tablet" | "Laptop";
}

export interface Accessory {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
}

export interface SparePart {
  id: string;
  name: string;
  compatibleModel: string;
  stock: number;
  usedCount: number;
}

export interface Sale {
  id: string;
  invoiceNo: string;
  date: string;
  customerId: string;
  customerName: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    type: "product" | "accessory";
    imei?: string;
  }>;
  totalAmount: number;
  paymentMode: "Cash" | "UPI" | "Card" | "Split";
  status: "Paid" | "Pending" | "Refunded";
}

export interface ServiceJob {
  id: string;
  jobId: string;
  customerId: string;
  customerName: string;
  device: string;
  imei: string;
  problem: string;
  technician: string;
  status:
    | "Received"
    | "In Progress"
    | "Awaiting Parts"
    | "Completed"
    | "Delivered";
  priority: "Low" | "Medium" | "High" | "Critical";
  estimatedCost: number;
  expectedDelivery: string;
  deliveryDate?: string;
  finalCost?: number;
  warrantyTag?: string;
}

export interface ReturnRecord {
  id: string;
  returnId: string;
  invoiceNo: string;
  customerName: string;
  date: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    type: "product" | "accessory";
    imei?: string;
  }>;
  reason: "Defective" | "Customer Return" | "Wrong Item" | "Other";
  action: "Refund" | "Exchange" | "Store Credit";
  amount: number;
  status: "INITIATED" | "COMPLETED" | "REJECTED";
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  outstandingAmount: number;
}

export interface Staff {
  id: string;
  name: string;
  role: "Admin" | "Sales" | "Technician";
  status: "Active" | "Inactive";
}

export const mockCustomers: Customer[] = [
  {
    id: "C-001",
    name: "Rahul Verman",
    phone: "+91 98765 43210",
    email: "rahul@example.com",
    totalVisits: 5,
    totalSpend: 125000,
    lastVisit: "2024-03-10",
    loyaltyPoints: 450,
  },
  {
    id: "C-002",
    name: "Anita Kumar",
    phone: "+91 98765 43211",
    email: "anita@example.com",
    totalVisits: 2,
    totalSpend: 12400,
    lastVisit: "2024-03-08",
    loyaltyPoints: 120,
  },
  {
    id: "C-003",
    name: "Suresh Raina",
    phone: "+91 98765 43212",
    email: "suresh@example.com",
    totalVisits: 12,
    totalSpend: 345000,
    lastVisit: "2024-03-12",
    loyaltyPoints: 1200,
  },
];

export const mockProducts: Product[] = [
  {
    id: "P-001",
    brand: "Apple",
    model: "iPhone 15 Pro Max",
    imei: "358946616700001",
    costPrice: 145000,
    sellingPrice: 159900,
    stockStatus: "In Stock",
    category: "Smartphone",
  },
  {
    id: "P-002",
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    imei: "358946616700002",
    costPrice: 115000,
    sellingPrice: 129999,
    stockStatus: "In Stock",
    category: "Smartphone",
  },
  {
    id: "P-003",
    brand: "Google",
    model: "Pixel 8 Pro",
    imei: "358946616700003",
    costPrice: 95000,
    sellingPrice: 106999,
    stockStatus: "Low Stock",
    category: "Smartphone",
  },
];

export const mockAccessories: Accessory[] = [
  {
    id: "A-001",
    name: "MagSafe Leather Case",
    category: "Case",
    stock: 24,
    price: 4900,
  },
  {
    id: "A-002",
    name: "20W Fast Charger",
    category: "Charger",
    stock: 45,
    price: 1900,
  },
  {
    id: "A-003",
    name: "AirPods Pro Gen 2",
    category: "Audio",
    stock: 12,
    price: 24900,
  },
];

export const mockSpareParts: SparePart[] = [
  {
    id: "S-001",
    name: "iPhone 13 Display",
    compatibleModel: "iPhone 13",
    stock: 5,
    usedCount: 12,
  },
  {
    id: "S-002",
    name: "Samsung S22 Battery",
    compatibleModel: "S22",
    stock: 8,
    usedCount: 8,
  },
  {
    id: "S-003",
    name: "Type-C Charging Port",
    compatibleModel: "Universal",
    stock: 2,
    usedCount: 45,
  },
];

export const mockSales: Sale[] = [
  {
    id: "SL-001",
    invoiceNo: "INV-2024-001",
    date: "2024-03-12",
    customerId: "C-001",
    customerName: "Rahul Verman",
    items: [
      {
        id: "P-001",
        name: "iPhone 15 Pro Max",
        price: 159900,
        quantity: 1,
        type: "product",
        imei: "358946616700001",
      },
    ],
    totalAmount: 159900,
    paymentMode: "Card",
    status: "Paid",
  },
  {
    id: "SL-002",
    invoiceNo: "INV-2024-002",
    date: "2024-03-12",
    customerId: "C-002",
    customerName: "Anita Kumar",
    items: [
      {
        id: "A-001",
        name: "MagSafe Leather Case",
        price: 4900,
        quantity: 1,
        type: "accessory",
      },
    ],
    totalAmount: 4900,
    paymentMode: "UPI",
    status: "Paid",
  },
];

export const mockServiceJobs: ServiceJob[] = [
  {
    id: "SJ-001",
    jobId: "JOB-781",
    customerId: "C-001",
    customerName: "Rahul Verman",
    device: "iPhone 13 Pro",
    imei: "358946616711111",
    problem: "Screen Damage",
    technician: "Mike Ross",
    status: "In Progress",
    priority: "High",
    estimatedCost: 15000,
    expectedDelivery: "2024-03-15",
  },
  {
    id: "SJ-002",
    jobId: "JOB-782",
    customerId: "C-003",
    customerName: "Suresh Raina",
    device: "Samsung S22",
    imei: "358946616722222",
    problem: "Battery Replacement",
    technician: "Sarah J",
    status: "Completed",
    priority: "Medium",
    estimatedCost: 3500,
    expectedDelivery: "2024-03-12",
    deliveryDate: "2024-03-12",
    finalCost: 3500,
    warrantyTag: "90 Days",
  },
];

export const mockSuppliers: Supplier[] = [
  {
    id: "SUP-001",
    name: "Abacus Mobile Supply",
    contact: "+91 90000 11111",
    outstandingAmount: 450000,
  },
  {
    id: "SUP-002",
    name: "Global Spares Ltd",
    contact: "+91 90000 22222",
    outstandingAmount: 24000,
  },
];

export const mockStaff: Staff[] = [
  { id: "ST-001", name: "Shibin Joseph", role: "Admin", status: "Active" },
  { id: "ST-002", name: "Mike Ross", role: "Technician", status: "Active" },
  { id: "ST-003", name: "Sarah J", role: "Sales", status: "Active" },
];

export const mockReturns: ReturnRecord[] = [
  {
    id: "R-001",
    returnId: "RET-2024-001",
    invoiceNo: "INV-2024-001",
    customerName: "Rahul Verman",
    date: "2024-03-14",
    items: [
      {
        id: "P-001",
        name: "iPhone 15 Pro Max",
        price: 159900,
        quantity: 1,
        type: "product",
        imei: "358946616700001",
      },
    ],
    reason: "Defective",
    action: "Refund",
    amount: 159900,
    status: "COMPLETED",
  },
  {
    id: "R-002",
    returnId: "RET-2024-002",
    invoiceNo: "INV-2024-002",
    customerName: "Anita Kumar",
    date: "2024-03-15",
    items: [
      {
        id: "A-001",
        name: "MagSafe Leather Case",
        price: 4900,
        quantity: 1,
        type: "accessory",
      },
    ],
    reason: "Customer Return",
    action: "Store Credit",
    amount: 4900,
    status: "INITIATED",
  },
];
