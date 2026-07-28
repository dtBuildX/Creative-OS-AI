import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { LayoutGrid, List, Plus, Search, CheckCircle2, Circle, Users2 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Kanban, type KanbanColumn } from "../components/ui/Kanban";
import { DataTable } from "../components/ui/DataTable";
import { ProgressBar } from "../components/ui/Progress";
import { StatusBadge } from "../components/ui/Badge";
import { AvatarStack } from "../components/ui/Avatar";
import { Drawer } from "../components/ui/Drawer";
import { projects as initialProjects, formatNaira, teamMembers } from "../lib/mockData";
import type { Project, ProjectStatus, TaskStatus } from "../lib/types";
import { useUI } from "../lib/store";
import { cn } from "../lib/utils";

const columns: { id: ProjectStatus; title: string; accent: string }[] = [
  { id: "not_started", title: "Not Started", accent: "#6B6B72" },
  { id: "in_progress", title: "In Progress", accent: "#6C70F0" },
  { id: "review", title: "In Review", accent: "#E8B04B" },
  { id: "completed", title: "Completed", accent: "#34D399" },
  { id: "on_hold", title: "On Hold", accent: "#F87171" },
];

const teamColor = (name: string) => teamMembers.find((t) => t.name === name)?.avatarColor ?? "#6C70F0";
const teamInitials = (name: string) => teamMembers.find((t) => t.name === name)?.initials ?? "?";

export function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [view, setView] = useState<"board" | "list">("board");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const { pushToast } = useUI();

  const filtered = useMemo(() => projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())), [projects, query]);

  const kanbanCols: KanbanColumn<Project>[] = columns.map((c) => ({
    id: c.id, title: c.title, accent: c.accent, items: filtered.filter((p) => p.status === c.id),
  }));

  const handleMove = (id: string, _f: string, to: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, status: to as ProjectStatus, progress: to === "completed" ? 100 : p.progress } : p)));
    pushToast({ title: "Project updated", description: `Moved to "${to.replace(/_/g, " ")}"`, variant: "success" });
  };

  const tableColumns: ColumnDef<Project, any>[] = [
    { header: "Project", accessorKey: "name", cell: ({ row }) => <div><p className="font-medium">{row.original.name}</p><p className="text-[11px] text-ink-faint">{row.original.clientName}</p></div> },
    { header: "Status", accessorKey: "status", cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
    { header: "Progress", accessorKey: "progress", cell: ({ getValue }) => <div className="w-28"><ProgressBar value={getValue()} /></div> },
    { header: "Budget", accessorKey: "budget", cell: ({ getValue }) => formatNaira(getValue()) },
    { header: "Deadline", accessorKey: "deadline" },
    { header: "Team", accessorKey: "team", cell: ({ getValue }) => <AvatarStack items={(getValue() as string[]).map((n) => ({ initials: teamInitials(n), color: teamColor(n) }))} /> },
  ];

  const toggleTask = (taskId: string) => {
    if (!selected) return;
    const updated = { ...selected, tasks: selected.tasks.map((t) => (t.id === taskId ? { ...t, status: (t.status === "done" ? "todo" : "done") as TaskStatus } : t)) };
    setSelected(updated);
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
          <Input placeholder="Search projects..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border bg-surface-2 p-0.5">
            <button onClick={() => setView("board")} className={cn("rounded-md p-1.5", view === "board" ? "bg-surface-3 text-ink" : "text-ink-faint")}><LayoutGrid className="h-4 w-4" /></button>
            <button onClick={() => setView("list")} className={cn("rounded-md p-1.5", view === "list" ? "bg-surface-3 text-ink" : "text-ink-faint")}><List className="h-4 w-4" /></button>
          </div>
          <Button variant="primary" size="sm"><Plus className="h-3.5 w-3.5" /> New project</Button>
        </div>
      </div>

      {view === "board" ? (
        <Kanban
          columns={kanbanCols}
          onMove={handleMove}
          renderCard={(p) => (
            <div onClick={() => setSelected(p)} className="flex flex-col gap-2.5">
              <p className="text-[13px] font-medium text-ink">{p.name}</p>
              <p className="text-[11px] text-ink-faint">{p.clientName}</p>
              <ProgressBar value={p.progress} />
              <div className="flex items-center justify-between">
                <AvatarStack items={p.team.map((n) => ({ initials: teamInitials(n), color: teamColor(n) }))} />
                <span className="text-[11px] text-ink-faint">Due {p.deadline.slice(5)}</span>
              </div>
            </div>
          )}
        />
      ) : (
        <DataTable data={filtered} columns={tableColumns} onRowClick={setSelected} />
      )}

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""} subtitle={selected?.clientName} width="480px">
        {selected && (
          <div className="flex flex-col gap-6">
            <p className="text-[13px] text-ink-soft">{selected.description}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-surface-2 p-3">
                <p className="text-[11px] text-ink-faint">Status</p>
                <div className="mt-1"><StatusBadge status={selected.status} /></div>
              </div>
              <div className="rounded-lg border border-border bg-surface-2 p-3">
                <p className="text-[11px] text-ink-faint">Budget</p>
                <p className="mt-1 text-[13px] font-medium">{formatNaira(selected.budget)}</p>
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-[13px]"><span className="font-semibold">Progress</span><span className="text-ink-faint">{selected.progress}%</span></div>
              <ProgressBar value={selected.progress} />
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold"><Users2 className="h-3.5 w-3.5" /> Team</p>
              <AvatarStack items={selected.team.map((n) => ({ initials: teamInitials(n), color: teamColor(n) }))} size="sm" />
            </div>

            <div>
              <p className="mb-2 text-[13px] font-semibold">Milestones</p>
              <div className="flex flex-col gap-2.5">
                {selected.milestones.map((m) => (
                  <div key={m.id} className="flex items-center gap-2.5">
                    {m.done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success" /> : <Circle className="h-4 w-4 shrink-0 text-ink-faint" />}
                    <span className={cn("flex-1 text-[13px]", m.done ? "text-ink-faint line-through" : "text-ink")}>{m.title}</span>
                    <span className="text-[11px] text-ink-faint">{m.dueDate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[13px] font-semibold">Tasks</p>
              <div className="flex flex-col gap-1.5">
                {selected.tasks.map((t) => (
                  <button key={t.id} onClick={() => toggleTask(t.id)} className="flex items-center gap-2.5 rounded-lg border border-border bg-surface-2 px-3 py-2.5 text-left hover:bg-surface-3">
                    {t.status === "done" ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success" /> : <Circle className="h-4 w-4 shrink-0 text-ink-faint" />}
                    <div className="min-w-0 flex-1">
                      <p className={cn("truncate text-[13px]", t.status === "done" ? "text-ink-faint line-through" : "text-ink")}>{t.title}</p>
                      <p className="text-[11px] text-ink-faint">{t.assignee} · Due {t.dueDate}</p>
                    </div>
                    <StatusBadge status={t.priority} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
