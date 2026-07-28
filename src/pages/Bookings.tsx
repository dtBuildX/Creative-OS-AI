import { useState } from "react";
import { Plus, MapPin, Clock, CheckCircle2, Search } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input, Select } from "../components/ui/Input";
import { StatusBadge } from "../components/ui/Badge";
import { ProgressBar } from "../components/ui/Progress";
import { bookings as initialBookings, formatNaira } from "../lib/mockData";
import { useUI } from "../lib/store";

export function Bookings() {
  const [bookings, setBookings] = useState(initialBookings);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const { pushToast } = useUI();

  const filtered = bookings.filter((b) => (status === "all" || b.status === status) && b.clientName.toLowerCase().includes(query.toLowerCase()));

  const confirmBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "confirmed" as const } : b)));
    pushToast({ title: "Booking confirmed", variant: "success" });
  };

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
            <Input placeholder="Search bookings..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-40">
            <option value="all">All statuses</option>
            <option value="requested">Requested</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </Select>
        </div>
        <Button variant="primary" size="sm"><Plus className="h-3.5 w-3.5" /> New booking</Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((b) => (
          <Card key={b.id} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[14px] font-semibold">{b.clientName}</p>
                <p className="text-[12px] text-ink-faint">{b.service} · {b.package}</p>
              </div>
              <StatusBadge status={b.status} />
            </div>
            <div className="mt-3 space-y-1.5 text-[12.5px] text-ink-soft">
              <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-ink-faint" /> {b.date} · {b.time}</div>
              <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-ink-faint" /> {b.location}</div>
            </div>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[11px] text-ink-faint"><span>Payment</span><span>{formatNaira(b.totalPaid)} / {formatNaira(b.totalValue)}</span></div>
              <ProgressBar value={(b.totalPaid / b.totalValue) * 100} tone={b.depositPaid ? "success" : "gold"} />
            </div>
            {b.status === "requested" && (
              <Button variant="primary" size="sm" className="mt-3.5 w-full" onClick={() => confirmBooking(b.id)}>
                <CheckCircle2 className="h-3.5 w-3.5" /> Confirm booking
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
