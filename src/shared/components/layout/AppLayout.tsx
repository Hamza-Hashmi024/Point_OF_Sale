import { Outlet } from "@tanstack/react-router";
import { SidebarNav } from "./SidebarNav";

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-stone-100 text-stone-950">
      <SidebarNav />
      <main className="min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
