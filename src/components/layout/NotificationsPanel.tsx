import { AnimatePresence, motion } from "framer-motion";
import { Target, Calendar, Wallet, Clock, Sparkles, Users2 } from "lucide-react";
import { useState } from "react";
import { notifications as initial } from "../../lib/mockData";
import { cn } from "../../lib/utils";

const iconMap = { lead: Target, booking: Calendar, payment: Wallet, deadline: Clock, ai: Sparkles, team: Users2 };
const colorMap = { lead: "text-iris", booking: "text-success", payment: "text-gold", deadline: "text-danger", ai: "text-gold", team: "text-iris" };

export function NotificationsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [items, setItems] = useState(initial);

  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-11 z-50 w-96 overflow-hidden rounded-xl border border-border bg-surface-2 shadow-soft-lg"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-[13px] font-semibold">Notifications</p>
              <button onClick={() => setItems(items.map((i) => ({ ...i, read: true })))} className="text-[12px] text-iris-soft hover:underline">
                Mark all read
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {items.map((n) => {
                const Icon = iconMap[n.type];
                return (
                  <button
                    key={n.id}
                    onClick={() => setItems(items.map((i) => (i.id === n.id ? { ...i, read: true } : i)))}
                    className={cn("flex w-full items-start gap-3 border-b border-border-soft px-4 py-3 text-left last:border-0 hover:bg-surface-3", !n.read && "bg-iris/5")}
                  >
                    <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-3", colorMap[n.type])}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-ink">{n.title}</p>
                      <p className="mt-0.5 truncate text-[12px] text-ink-faint">{n.description}</p>
                      <p className="mt-1 text-[11px] text-ink-faint">{n.time}</p>
                    </div>
                    {!n.read && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-iris" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
