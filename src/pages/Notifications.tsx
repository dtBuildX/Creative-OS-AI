import { useState } from "react";
import { Target, Calendar, Wallet, Clock, Sparkles, Users2, Check } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Tabs } from "../components/ui/Tabs";
import { notifications as initial } from "../lib/mockData";
import { cn } from "../lib/utils";

const iconMap = { lead: Target, booking: Calendar, payment: Wallet, deadline: Clock, ai: Sparkles, team: Users2 };
const colorMap: Record<string, string> = { lead: "text-iris bg-iris/10", booking: "text-success bg-success/10", payment: "text-gold bg-gold/10", deadline: "text-danger bg-danger/10", ai: "text-gold bg-gold/10", team: "text-iris bg-iris/10" };

const tabsList = ["All", "Leads", "Bookings", "Payments", "Deadlines", "AI", "Team"];
const tabToType: Record<string, string> = {
  Leads: "lead", Bookings: "booking", Payments: "payment", Deadlines: "deadline", AI: "ai", Team: "team",
};

export function Notifications() {
  const [items, setItems] = useState(initial);
  const [tab, setTab] = useState("All");

  const filtered = items.filter((n) => tab === "All" || n.type === tabToType[tab]);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      <div className="flex items-center justify-between">
        <Tabs tabs={tabsList} active={tab} onChange={setTab} />
        <Button variant="ghost" size="sm" onClick={() => setItems(items.map((i) => ({ ...i, read: true })))}><Check className="h-3.5 w-3.5" /> Mark all read</Button>
      </div>

      <Card className="divide-y divide-border-soft overflow-hidden">
        {filtered.map((n) => {
          const Icon = iconMap[n.type];
          return (
            <button
              key={n.id}
              onClick={() => setItems(items.map((i) => (i.id === n.id ? { ...i, read: true } : i)))}
              className={cn("flex w-full items-start gap-3.5 px-5 py-4 text-left hover:bg-surface-2", !n.read && "bg-iris/[0.03]")}
            >
              <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full", colorMap[n.type])}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-medium text-ink">{n.title}</p>
                <p className="mt-0.5 text-[12.5px] text-ink-faint">{n.description}</p>
                <p className="mt-1.5 text-[11px] text-ink-faint">{n.time}</p>
              </div>
              {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-iris" />}
            </button>
          );
        })}
      </Card>
    </div>
  );
}
