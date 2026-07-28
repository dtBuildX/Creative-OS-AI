import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, MapPin, Star } from "lucide-react";
import { Input, Select } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";
import { Badge, StatusBadge } from "../components/ui/Badge";
import { clients, formatNaira } from "../lib/mockData";

export function Clients() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const navigate = useNavigate();

  const filtered = useMemo(
    () => clients.filter((c) => (status === "all" || c.status === status) && c.name.toLowerCase().includes(query.toLowerCase())),
    [query, status]
  );

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
            <Input placeholder="Search clients..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-36">
            <option value="all">All clients</option>
            <option value="active">Active</option>
            <option value="vip">VIP</option>
            <option value="past">Past</option>
          </Select>
        </div>
        <Button variant="primary" size="sm"><Plus className="h-3.5 w-3.5" /> Add client</Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((c) => (
          <Card key={c.id} className="cursor-pointer p-5 transition-all hover:border-iris/30 hover:-translate-y-0.5" onClick={() => navigate(`/clients/${c.id}`)}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar initials={c.initials} color={c.avatarColor} size="md" />
                <div>
                  <p className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">{c.name} {c.status === "vip" && <Star className="h-3.5 w-3.5 fill-gold text-gold" />}</p>
                  <p className="flex items-center gap-1 text-[12px] text-ink-faint"><MapPin className="h-3 w-3" /> {c.location}</p>
                </div>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {c.tags.map((t) => <Badge key={t}>{t}</Badge>)}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border-soft pt-3.5 text-center">
              <div>
                <p className="text-[15px] font-semibold">{formatNaira(c.totalSpent)}</p>
                <p className="text-[11px] text-ink-faint">Total spent</p>
              </div>
              <div>
                <p className="text-[15px] font-semibold">{c.activeProjects}</p>
                <p className="text-[11px] text-ink-faint">Active projects</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
