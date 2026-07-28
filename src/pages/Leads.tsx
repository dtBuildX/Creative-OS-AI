import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Search, LayoutGrid, List, Plus, Phone, Mail, Tag, Clock, TrendingUp, MessageCircle,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input, Select } from "../components/ui/Input";
import { Kanban, type KanbanColumn } from "../components/ui/Kanban";
import { DataTable } from "../components/ui/DataTable";
import { Avatar } from "../components/ui/Avatar";
import { Badge, StatusBadge } from "../components/ui/Badge";
import { Drawer } from "../components/ui/Drawer";
import { leads as initialLeads, formatNaira } from "../lib/mockData";
import type { Lead, LeadStatus } from "../lib/types";
import { useUI } from "../lib/store";
import { cn } from "../lib/utils";

const columns: { id: LeadStatus; title: string; accent: string }[] = [
  { id: "new", title: "New", accent: "#6C70F0" },
  { id: "contacted", title: "Contacted", accent: "#E8B04B" },
  { id: "qualified", title: "Qualified", accent: "#34D399" },
  { id: "proposal", title: "Proposal Sent", accent: "#60A5FA" },
  { id: "won", title: "Won", accent: "#34D399" },
  { id: "lost", title: "Lost", accent: "#F87171" },
];

export function Leads() {
  const [leads, setLeads] = useState(initialLeads);
  const [view, setView] = useState<"board" | "table">("board");
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [selected, setSelected] = useState<Lead | null>(null);
  const { pushToast } = useUI();

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const matchQuery = l.name.toLowerCase().includes(query.toLowerCase()) || l.company?.toLowerCase().includes(query.toLowerCase());
      const matchSource = sourceFilter === "all" || l.source === sourceFilter;
      return matchQuery && matchSource;
    });
  }, [leads, query, sourceFilter]);

  const kanbanCols: KanbanColumn<Lead>[] = columns.map((c) => ({
    id: c.id, title: c.title, accent: c.accent, items: filtered.filter((l) => l.status === c.id),
  }));

  const handleMove = (id: string, _from: string, to: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status: to as LeadStatus } : l)));
    pushToast({ title: "Lead moved", description: `Status updated to "${to.replace(/_/g, " ")}"`, variant: "success" });
  };

  const tableColumns: ColumnDef<Lead, any>[] = [
    {
      header: "Lead", accessorKey: "name",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <Avatar initials={row.original.initials} color={row.original.avatarColor} size="sm" />
          <div>
            <p className="font-medium">{row.original.name}</p>
            {row.original.company && <p className="text-[11px] text-ink-faint">{row.original.company}</p>}
          </div>
        </div>
      ),
    },
    { header: "Status", accessorKey: "status", cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
    { header: "Source", accessorKey: "source" },
    { header: "Score", accessorKey: "score", cell: ({ getValue }) => <span className="font-medium">{getValue()}</span> },
    { header: "Value", accessorKey: "value", cell: ({ getValue }) => formatNaira(getValue()) },
    { header: "Last contact", accessorKey: "lastContact" },
  ];

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
            <Input placeholder="Search leads..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} className="w-40">
            <option value="all">All sources</option>
            <option>Instagram</option><option>Website</option><option>Referral</option><option>TikTok</option><option>WhatsApp</option><option>Google</option>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border bg-surface-2 p-0.5">
            <button onClick={() => setView("board")} className={cn("rounded-md p-1.5", view === "board" ? "bg-surface-3 text-ink" : "text-ink-faint")}><LayoutGrid className="h-4 w-4" /></button>
            <button onClick={() => setView("table")} className={cn("rounded-md p-1.5", view === "table" ? "bg-surface-3 text-ink" : "text-ink-faint")}><List className="h-4 w-4" /></button>
          </div>
          <Button variant="primary" size="sm" onClick={() => pushToast({ title: "New lead form opened", variant: "info" })}><Plus className="h-3.5 w-3.5" /> Add lead</Button>
        </div>
      </div>

      {view === "board" ? (
        <Kanban
          columns={kanbanCols}
          onMove={handleMove}
          renderCard={(l) => (
            <div onClick={() => setSelected(l)} className="flex flex-col gap-2.5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Avatar initials={l.initials} color={l.avatarColor} size="sm" />
                  <div>
                    <p className="text-[13px] font-medium text-ink">{l.name}</p>
                    {l.company && <p className="text-[11px] text-ink-faint">{l.company}</p>}
                  </div>
                </div>
                <span className="flex items-center gap-0.5 text-[11px] font-medium text-iris-soft"><TrendingUp className="h-3 w-3" />{l.score}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {l.tags.map((t) => <Badge key={t} tone="neutral">{t}</Badge>)}
              </div>
              <div className="flex items-center justify-between text-[11px] text-ink-faint">
                <span>{l.source}</span>
                <span className="font-medium text-ink-soft">{formatNaira(l.value)}</span>
              </div>
            </div>
          )}
        />
      ) : (
        <DataTable data={filtered} columns={tableColumns} onRowClick={setSelected} />
      )}

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""} subtitle={selected?.company}>
        {selected && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <Avatar initials={selected.initials} color={selected.avatarColor} size="lg" />
              <div>
                <StatusBadge status={selected.status} />
                <p className="mt-1 text-[13px] text-ink-faint">Lead score: <span className="font-medium text-ink">{selected.score}</span></p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2.5">
                <Mail className="h-3.5 w-3.5 text-ink-faint" /><span className="truncate text-[12.5px]">{selected.email}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2.5">
                <Phone className="h-3.5 w-3.5 text-ink-faint" /><span className="text-[12.5px]">{selected.phone}</span>
              </div>
            </div>

            <div>
              <p className="mb-2 text-[13px] font-semibold">Details</p>
              <div className="space-y-2 text-[13px]">
                <div className="flex justify-between"><span className="text-ink-faint">Service</span><span>{selected.service}</span></div>
                <div className="flex justify-between"><span className="text-ink-faint">Source</span><span>{selected.source}</span></div>
                <div className="flex justify-between"><span className="text-ink-faint">Value</span><span className="font-medium">{formatNaira(selected.value)}</span></div>
                <div className="flex justify-between"><span className="text-ink-faint">Created</span><span>{selected.createdAt}</span></div>
                {selected.nextFollowUp && (
                  <div className="flex items-center justify-between rounded-lg bg-gold/5 border border-gold/20 px-2.5 py-2 mt-2">
                    <span className="flex items-center gap-1.5 text-gold text-[12.5px]"><Clock className="h-3.5 w-3.5" /> Next follow-up</span>
                    <span className="text-[12.5px] font-medium">{selected.nextFollowUp}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <Tag className="h-3.5 w-3.5 text-ink-faint" />
              {selected.tags.map((t) => <Badge key={t}>{t}</Badge>)}
            </div>

            <div>
              <p className="mb-2 text-[13px] font-semibold">Notes</p>
              <div className="flex flex-col gap-2">
                {selected.notes.map((n) => (
                  <div key={n.id} className="rounded-lg border border-border bg-surface-2 p-3">
                    <p className="text-[12.5px] text-ink-soft">{n.content}</p>
                    <p className="mt-1.5 text-[11px] text-ink-faint">{n.author} · {n.createdAt}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="primary" className="flex-1"><MessageCircle className="h-3.5 w-3.5" /> Message</Button>
              <Button variant="secondary" className="flex-1">Convert to client</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
