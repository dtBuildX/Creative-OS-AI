import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus, Send, Download, Search } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Input, Select } from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/Badge";
import { invoices, formatNaira } from "../lib/mockData";
import type { Invoice } from "../lib/types";
import { useUI } from "../lib/store";

const statusColors: Record<string, string> = { paid: "#34D399", sent: "#6C70F0", overdue: "#F87171", partial: "#E8B04B", draft: "#6B6B72" };

export function Invoices() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const { pushToast } = useUI();

  const filtered = invoices.filter((i) => (status === "all" || i.status === status) && i.clientName.toLowerCase().includes(query.toLowerCase()));

  const totalOutstanding = invoices.filter((i) => i.status !== "paid").reduce((s, i) => s + (i.amount - i.amountPaid), 0);
  const totalCollected = invoices.reduce((s, i) => s + i.amountPaid, 0);

  const breakdown = ["paid", "sent", "overdue", "partial", "draft"].map((s) => ({
    name: s, value: invoices.filter((i) => i.status === s).length,
  })).filter((d) => d.value > 0);

  const columns: ColumnDef<Invoice, any>[] = [
    { header: "Invoice", accessorKey: "number", cell: ({ row }) => <div><p className="font-medium">{row.original.number}</p><p className="text-[11px] text-ink-faint">{row.original.clientName}</p></div> },
    { header: "Project", accessorKey: "projectName" },
    { header: "Status", accessorKey: "status", cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
    { header: "Amount", accessorKey: "amount", cell: ({ getValue }) => formatNaira(getValue()) },
    { header: "Paid", accessorKey: "amountPaid", cell: ({ getValue }) => formatNaira(getValue()) },
    { header: "Due", accessorKey: "dueDate" },
    {
      header: "", id: "actions",
      cell: () => (
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={() => pushToast({ title: "Invoice sent", variant: "success" })}><Send className="h-3.5 w-3.5" /></Button>
          <Button variant="ghost" size="sm" onClick={() => pushToast({ title: "Invoice downloaded", variant: "success" })}><Download className="h-3.5 w-3.5" /></Button>
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-5"><p className="text-[13px] text-ink-faint">Total collected</p><p className="mt-1 text-xl font-semibold">{formatNaira(totalCollected)}</p></Card>
        <Card className="p-5"><p className="text-[13px] text-ink-faint">Outstanding balance</p><p className="mt-1 text-xl font-semibold text-warning">{formatNaira(totalOutstanding)}</p></Card>
        <Card className="flex items-center gap-3 p-5">
          <div className="h-16 w-16 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={breakdown} dataKey="value" innerRadius={20} outerRadius={30} paddingAngle={3}>
                  {breakdown.map((d) => <Cell key={d.name} fill={statusColors[d.name]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "rgb(var(--c-surface-3))", border: "1px solid rgb(var(--c-border))", borderRadius: 8, fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[12px] text-ink-faint">Invoice status breakdown across {invoices.length} invoices</div>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
            <Input placeholder="Search invoices..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-36">
            <option value="all">All statuses</option>
            <option value="paid">Paid</option><option value="sent">Sent</option><option value="overdue">Overdue</option><option value="partial">Partial</option><option value="draft">Draft</option>
          </Select>
        </div>
        <Button variant="primary" size="sm"><Plus className="h-3.5 w-3.5" /> New invoice</Button>
      </div>

      <DataTable data={filtered} columns={columns} />
    </div>
  );
}
