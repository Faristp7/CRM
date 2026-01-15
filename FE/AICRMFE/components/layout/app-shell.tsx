"use client";

import { Sidebar } from "./sidebar";
import { Navbar } from "./navbar";
import { useSidebarStore } from "@/store/use-sidebar-store";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { isOpen } = useSidebarStore();

  return (
    <div className="min-h-screen gradient-bg">
      <Sidebar />
      <Navbar />
      <main
        className={cn(
          "transition-all duration-300 pt-24 px-8 pb-12",
          isOpen ? "pl-72" : "pl-28"
        )}
      >
        <div className="max-w-[1600px] mx-auto">{children}</div>
      </main>
    </div>
  );
}
