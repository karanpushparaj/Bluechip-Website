import { Outlet } from "react-router";
import { DashboardNavbar } from "./DashboardNavbar";

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <DashboardNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
