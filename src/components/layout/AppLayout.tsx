import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ToastContainer } from "../ui/Toast";
import { CommandPalette } from "../ui/CommandPalette";
import { motion } from "framer-motion";

const titleMap: Record<string, string> = {
  "/": "Dashboard",
  "/ai-assistant": "AI Assistant",
  "/leads": "Leads",
  "/clients": "Clients",
  "/projects": "Projects",
  "/calendar": "Calendar",
  "/bookings": "Bookings",
  "/contracts": "Contracts",
  "/invoices": "Invoices & Payments",
  "/deliveries": "File Delivery",
  "/analytics": "Analytics",
  "/team": "Team Workspace",
  "/notifications": "Notifications",
  "/settings": "Settings",
};

export function AppLayout() {
  const location = useLocation();
  const base = "/" + (location.pathname.split("/")[1] ?? "");
  const title = titleMap[location.pathname] ?? titleMap[base] ?? "CreativeOS AI";

  return (
    <div className="flex h-screen w-full overflow-hidden bg-base">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={title} />
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 overflow-y-auto px-6 py-6"
        >
          <Outlet />
        </motion.main>
      </div>
      <ToastContainer />
      <CommandPalette />
    </div>
  );
}
