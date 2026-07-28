import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Sparkles, Target, Users, FolderKanban, CalendarDays,
  BookOpen, FileText, Receipt, ImageIcon, BarChart3, Bell, Settings,
  PanelLeftClose, PanelLeftOpen, Users2,
} from "lucide-react";
import { IrisMark } from "../ui/IrisMark";
import { useUI } from "../../lib/store";
import { cn } from "../../lib/utils";
import { notifications } from "../../lib/mockData";

const nav = [
  { section: "Overview", items: [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "AI Assistant", path: "/ai-assistant", icon: Sparkles, badge: "AI" },
  ]},
  { section: "Pipeline", items: [
    { label: "Leads", path: "/leads", icon: Target },
    { label: "Clients", path: "/clients", icon: Users },
    { label: "Projects", path: "/projects", icon: FolderKanban },
  ]},
  { section: "Operations", items: [
    { label: "Calendar", path: "/calendar", icon: CalendarDays },
    { label: "Bookings", path: "/bookings", icon: BookOpen },
    { label: "Contracts", path: "/contracts", icon: FileText },
    { label: "Invoices", path: "/invoices", icon: Receipt },
    { label: "Deliveries", path: "/deliveries", icon: ImageIcon },
  ]},
  { section: "Insights", items: [
    { label: "Analytics", path: "/analytics", icon: BarChart3 },
    { label: "Team", path: "/team", icon: Users2 },
    { label: "Notifications", path: "/notifications", icon: Bell },
  ]},
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUI();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-border bg-surface transition-all duration-200",
        sidebarCollapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className={cn("flex items-center gap-2.5 px-4 py-5", sidebarCollapsed && "justify-center px-0")}>
        <IrisMark size={30} />
        {!sidebarCollapsed && (
          <div className="leading-tight">
            <p className="text-[14px] font-semibold text-ink">CreativeOS</p>
            <p className="text-[11px] text-ink-faint">AI Studio Ops</p>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5">
        {nav.map((group) => (
          <div key={group.section} className="mb-4">
            {!sidebarCollapsed && (
              <p className="mb-1.5 px-2.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-faint">{group.section}</p>
            )}
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    cn(
                      "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                      sidebarCollapsed && "justify-center px-0",
                      isActive ? "bg-iris/10 text-iris-soft" : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                    )
                  }
                >
                  <item.icon className="h-[18px] w-[18px] shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="flex flex-1 items-center justify-between">
                      {item.label}
                      {item.label === "Notifications" && unread > 0 && (
                        <span className="rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold text-white">{unread}</span>
                      )}
                      {"badge" in item && item.badge && (
                        <span className="rounded-full bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold">{item.badge}</span>
                      )}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-2.5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            cn(
              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
              sidebarCollapsed && "justify-center px-0",
              isActive ? "bg-iris/10 text-iris-soft" : "text-ink-soft hover:bg-surface-2 hover:text-ink"
            )
          }
        >
          <Settings className="h-[18px] w-[18px]" />
          {!sidebarCollapsed && "Settings"}
        </NavLink>
        <button
          onClick={toggleSidebar}
          className={cn("mt-1 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-ink-faint hover:bg-surface-2 hover:text-ink-soft", sidebarCollapsed && "justify-center px-0")}
        >
          {sidebarCollapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}
          {!sidebarCollapsed && "Collapse"}
        </button>
      </div>
    </aside>
  );
}
