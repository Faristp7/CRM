import { ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface GenericDataTableProps<T> {
  title: string;
  subtitle?: string;
  data: T[];
  columns: Column<T>[];
  actions?: React.ReactNode;
  onRowClick?: (item: T) => void;
}

export function GenericDataTable<T extends { id: string | number }>({
  title,
  subtitle,
  data,
  columns,
  actions,
  onRowClick,
}: GenericDataTableProps<T>) {
  return (
    <div className="glass-card rounded-[2rem] overflow-hidden">
      <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 w-64"
            />
          </div>
          <button className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
            <SlidersHorizontal size={18} className="text-muted-foreground" />
          </button>
          {actions}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={cn(
                    "px-8 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground",
                    col.className
                  )}
                >
                  {col.header}
                </th>
              ))}
              <th className="px-8 py-4 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-8 py-20 text-center text-muted-foreground italic"
                >
                  No records found
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onRowClick?.(item)}
                  className={cn(
                    "group transition-colors",
                    onRowClick
                      ? "cursor-pointer hover:bg-white/[0.02]"
                      : "hover:bg-white/[0.01]"
                  )}
                >
                  {columns.map((col, idx) => (
                    <td
                      key={idx}
                      className={cn(
                        "px-8 py-5 text-sm font-medium",
                        col.className
                      )}
                    >
                      {typeof col.accessor === "function"
                        ? col.accessor(item)
                        : (item[col.accessor] as React.ReactNode)}
                    </td>
                  ))}
                  <td className="px-8 py-5 text-right">
                    <ChevronRight
                      size={16}
                      className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="p-6 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Showing{" "}
          <span className="text-foreground font-medium">{data.length}</span>{" "}
          results
        </p>
        <div className="flex gap-2">
          <button
            className="px-4 py-1.5 text-xs font-bold bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
            disabled
          >
            Previous
          </button>
          <button className="px-4 py-1.5 text-xs font-bold bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
