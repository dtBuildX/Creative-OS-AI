import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { calendarEvents } from "../lib/mockData";
import { cn } from "../lib/utils";

const typeColor: Record<string, string> = {
  booking: "bg-iris/15 text-iris-soft", meeting: "bg-[#60A5FA]/15 text-[#60A5FA]",
  deadline: "bg-danger/15 text-danger", shoot: "bg-gold/15 text-gold", personal: "bg-surface-3 text-ink-faint",
};

function buildMonth(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startOffset = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(startOffset).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function CalendarPage() {
  const [cursor, setCursor] = useState(new Date(2026, 6, 1)); // July 2026
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const cells = buildMonth(year, month);
  const monthLabel = cursor.toLocaleString("en", { month: "long", year: "numeric" });

  const eventsFor = (day: number) => {
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return calendarEvents.filter((e) => e.date === key);
  };

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">{monthLabel}</h2>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={() => setCursor(new Date(year, month - 1, 1))}><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" onClick={() => setCursor(new Date(year, month + 1, 1))}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        </div>
        <Button variant="primary" size="sm"><Plus className="h-3.5 w-3.5" /> New event</Button>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="grid grid-cols-7 border-b border-border">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="px-3 py-2.5 text-center text-[11px] font-medium uppercase tracking-wide text-ink-faint">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const events = day ? eventsFor(day) : [];
            const isToday = day === 8 && month === 6 && year === 2026;
            return (
              <div key={i} className={cn("min-h-[110px] border-b border-r border-border-soft p-2", (i + 1) % 7 === 0 && "border-r-0")}>
                {day && (
                  <>
                    <span className={cn("inline-flex h-6 w-6 items-center justify-center rounded-full text-[12px]", isToday ? "bg-iris font-semibold text-white" : "text-ink-soft")}>{day}</span>
                    <div className="mt-1.5 flex flex-col gap-1">
                      {events.slice(0, 2).map((e) => (
                        <div key={e.id} className={cn("truncate rounded px-1.5 py-0.5 text-[10.5px] font-medium", typeColor[e.type])}>{e.title}</div>
                      ))}
                      {events.length > 2 && <span className="text-[10px] text-ink-faint">+{events.length - 2} more</span>}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between px-5 pt-5">
          <h3 className="text-[15px] font-semibold">Upcoming this week</h3>
        </div>
        <div className="flex flex-col gap-1 px-3 pb-4 pt-2">
          {calendarEvents.slice(0, 6).map((e) => (
            <div key={e.id} className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 hover:bg-surface-2">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: e.color }} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] text-ink">{e.title}</p>
                <p className="text-[11px] text-ink-faint">{e.date} · {e.time}</p>
              </div>
              <Badge tone="neutral">{e.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
