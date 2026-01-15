"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/store/use-sidebar-store";
import {
  LayoutDashboard,
  ShoppingCart,
  Wrench,
  Users,
  Box,
  Truck,
  CreditCard,
  BarChart3,
  UserCog,
  Gift,
  Settings,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  List,
  History,
  CheckCircle2,
  Watch,
  Package,
  RotateCcw,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Sales",
    icon: ShoppingCart,
    href: "/sales/list",
    submenu: [
      { title: "New Sale", href: "/sales/new", icon: PlusCircle },
      { title: "Sales List", href: "/sales/list", icon: List },
      { title: "Returns", href: "/sales/returns", icon: RotateCcw },
    ],
  },
  {
    title: "Services",
    icon: Wrench,
    href: "/services/active",
    submenu: [
      { title: "New Service Job", href: "/services/new", icon: PlusCircle },
      { title: "Active Repairs", href: "/services/active", icon: Watch },
      {
        title: "Completed Repairs",
        href: "/services/completed",
        icon: CheckCircle2,
      },
    ],
  },
  {
    title: "Customers",
    icon: Users,
    href: "/customers/list",
  },
  {
    title: "Inventory",
    icon: Box,
    href: "/inventory/products",
    submenu: [
      { title: "Products", href: "/inventory/products", icon: Package },
      { title: "Accessories", href: "/inventory/accessories", icon: Gift },
      { title: "Spare Parts", href: "/inventory/spare-parts", icon: Wrench },
    ],
  },
  {
    title: "Suppliers",
    icon: Truck,
    href: "/suppliers",
  },
  {
    title: "Billing & Payments",
    icon: CreditCard,
    href: "/billing",
  },
  {
    title: "Reports",
    icon: BarChart3,
    href: "/reports",
  },
  {
    title: "Staff & Roles",
    icon: UserCog,
    href: "/staff",
  },
  {
    title: "Offers & Loyalty",
    icon: Gift,
    href: "/offers",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isOpen, toggle } = useSidebarStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen transition-all duration-300 border-r border-white/10 bg-black/50 backdrop-blur-xl",
        isOpen ? "w-64" : "w-20"
      )}
    >
      <div className="flex h-16 items-center justify-between px-6 border-b border-white/10">
        <div
          className={cn(
            "flex items-center gap-2 font-bold text-primary transition-all duration-300",
            !isOpen && "scale-0 w-0 overflow-hidden"
          )}
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <span className="text-lg tracking-tight">IonByte CRM</span>
        </div>
        <button
          onClick={toggle}
          className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors"
        >
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
        {menuItems.map((item) => {
          // Robust check for active category: if parent href matches OR any submenu sub-item matches
          const isActive =
            pathname === item.href ||
            item.submenu?.some((sub) => pathname.startsWith(sub.href));
          const hasSubmenu = item.submenu && item.submenu.length > 0;

          return (
            <div key={item.title} className="space-y-1">
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                <item.icon
                  size={20}
                  className={cn(
                    "transition-transform",
                    isActive ? "scale-110" : "group-hover:scale-110"
                  )}
                />
                {isOpen && (
                  <span className="text-sm font-medium">{item.title}</span>
                )}
                {!isOpen && !isActive && (
                  <div className="absolute left-16 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                    {item.title}
                  </div>
                )}
              </Link>

              {isOpen && hasSubmenu && isActive && (
                <div className="ml-9 space-y-1 border-l border-white/5 pl-2 mt-1">
                  {item.submenu?.map((sub) => {
                    const isSubActive = pathname.startsWith(sub.href);
                    return (
                      <Link
                        key={sub.title}
                        href={sub.href}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-md text-[13px] transition-all",
                          isSubActive
                            ? "text-primary font-bold"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                        )}
                      >
                        <sub.icon size={14} />
                        {sub.title}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
