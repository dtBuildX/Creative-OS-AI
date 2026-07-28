import { Command } from "cmdk";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Sparkles, Target, Users, FolderKanban, CalendarDays,
  BookOpen, FileText, Receipt, ImageIcon, BarChart3, Bell, Settings, Plus,
} from "lucide-react";
import { useUI } from "../../lib/store";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "AI Assistant", path: "/ai-assistant", icon: Sparkles },
  { label: "Leads", path: "/leads", icon: Target },
  { label: "Clients", path: "/clients", icon: Users },
  { label: "Projects", path: "/projects", icon: FolderKanban },
  { label: "Calendar", path: "/calendar", icon: CalendarDays },
  { label: "Bookings", path: "/bookings", icon: BookOpen },
  { label: "Contracts", path: "/contracts", icon: FileText },
  { label: "Invoices", path: "/invoices", icon: Receipt },
  { label: "Deliveries", path: "/deliveries", icon: ImageIcon },
  { label: "Analytics", path: "/analytics", icon: BarChart3 },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function CommandPalette() {
  const { commandOpen, setCommandOpen, pushToast } = useUI();
  const navigate = useNavigate();

  const go = (path: string) => { navigate(path); setCommandOpen(false); };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[12vh]">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCommandOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-soft-lg"
          >
            <Command label="Command Menu" shouldFilter>
              <div className="border-b border-border px-4">
                <Command.Input
                  autoFocus
                  placeholder="Search pages, clients, actions..."
                  className="h-12 w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
                />
              </div>
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-[13px] text-ink-faint">No matches found.</Command.Empty>
                <Command.Group heading="Quick actions" className="px-2 py-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-faint [&_[cmdk-group-items]]:mt-1">
                  <Command.Item
                    onSelect={() => { pushToast({ title: "New lead created", variant: "success" }); setCommandOpen(false); }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-ink aria-selected:bg-surface-3"
                  >
                    <Plus className="h-4 w-4 text-iris" /> Create new lead
                  </Command.Item>
                </Command.Group>
                <Command.Group heading="Go to" className="px-2 py-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-faint [&_[cmdk-group-items]]:mt-1">
                  {navItems.map((item) => (
                    <Command.Item
                      key={item.path}
                      onSelect={() => go(item.path)}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-ink aria-selected:bg-surface-3"
                    >
                      <item.icon className="h-4 w-4 text-ink-faint" /> {item.label}
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
