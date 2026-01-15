"use client";

import { Bell, Search, User } from "lucide-react";
import { useSidebarStore } from "@/store/use-sidebar-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { isOpen } = useSidebarStore();

  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 h-16 border-b border-white/10 transition-all duration-300 backdrop-blur-md bg-black/20",
        isOpen ? "left-64" : "left-20"
      )}
    >
      <div className="flex h-full items-center justify-between px-8">
        <div className="relative w-96 max-w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search everything..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm transition-all"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-colors relative">
            <Bell size={20} className="text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">Shibin Joseph</p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
              <User size={20} className="text-primary" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
