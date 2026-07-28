import { Search, Sun, Moon, Bell, Plus } from "lucide-react";
import { useUI } from "../../lib/store";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { NotificationsPanel } from "./NotificationsPanel";
import { useState } from "react";

export function Topbar({ title }: { title: string }) {
  const { theme, toggleTheme, setCommandOpen, notifOpen, setNotifOpen, pushToast } = useUI();
  const [showPanel, setShowPanel] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface/80 px-6 backdrop-blur-xl">
      <h1 className="text-[17px] font-semibold text-ink">{title}</h1>

      <div className="flex items-center gap-2.5">
        <button
          onClick={() => setCommandOpen(true)}
          className="flex h-9 w-64 items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 text-[13px] text-ink-faint transition-colors hover:border-border hover:text-ink-soft"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1 text-left">Search anything...</span>
          <kbd className="rounded border border-border bg-surface-3 px-1.5 py-0.5 text-[10px] font-medium">⌘K</kbd>
        </button>

        <Button variant="primary" size="sm" onClick={() => pushToast({ title: "Quick create opened", variant: "info" })}>
          <Plus className="h-3.5 w-3.5" /> Create
        </Button>

        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        <div className="relative">
          <Button variant="ghost" size="icon" onClick={() => { setShowPanel((s) => !s); setNotifOpen(!notifOpen); }} aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <NotificationsPanel open={showPanel} onClose={() => setShowPanel(false)} />
        </div>

        <Avatar initials="AM" color="#6C70F0" size="sm" />
      </div>
    </header>
  );
}
