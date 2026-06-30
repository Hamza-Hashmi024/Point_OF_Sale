import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Boxes,
  CircleDollarSign,
  Cog,
  RefreshCw,
  ShoppingCart,
} from "lucide-react";
import { useTenant } from "../../../features/tenancy/hooks/useTenant";
import { cn } from "../../lib/cn";

const navItems = [
  { to: "/pos", label: "POS", icon: ShoppingCart },
  { to: "/products", label: "Products", icon: Boxes },
  { to: "/sales", label: "Sales", icon: CircleDollarSign },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/sync", label: "Sync", icon: RefreshCw },
  { to: "/settings", label: "Settings", icon: Cog },
] as const;

export function SidebarNav() {
  const { activeBranch, activeTenant, activeTerminal } = useTenant();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-stone-200 bg-[#151515] text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <p className="text-base font-semibold">Zood POS</p>
        <p className="mt-1 text-xs text-stone-300">
          {activeTenant.businessName}
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
              activeProps={{
                className: cn("bg-emerald-700 text-white hover:bg-emerald-700"),
              }}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-5 py-4 text-xs text-stone-300">
        <p>
          {activeTenant.connectionMode === "nathmny_connected"
            ? "Nathmny connected"
            : "Standalone mode"}
        </p>
        <p className="mt-1 text-stone-400">
          {activeBranch.name} · {activeTerminal.code}
        </p>
      </div>
    </aside>
  );
}