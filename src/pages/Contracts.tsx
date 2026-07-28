import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus, Sparkles, Download, Search } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { StatusBadge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { contracts, formatNaira } from "../lib/mockData";
import type { Contract } from "../lib/types";
import { useUI } from "../lib/store";

export function Contracts() {
  const [query, setQuery] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const { pushToast } = useUI();
  const filtered = contracts.filter((c) => c.clientName.toLowerCase().includes(query.toLowerCase()));

  const columns: ColumnDef<Contract, any>[] = [
    { header: "Contract", accessorKey: "title", cell: ({ row }) => <div><p className="font-medium">{row.original.title}</p><p className="text-[11px] text-ink-faint">{row.original.clientName}</p></div> },
    { header: "Status", accessorKey: "status", cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
    { header: "Value", accessorKey: "value", cell: ({ getValue }) => formatNaira(getValue()) },
    { header: "Created", accessorKey: "createdDate" },
    { header: "Expiry", accessorKey: "expiryDate", cell: ({ getValue }) => getValue() ?? "—" },
    {
      header: "", id: "actions",
      cell: () => <Button variant="ghost" size="sm" onClick={() => pushToast({ title: "Contract downloaded", variant: "success" })}><Download className="h-3.5 w-3.5" /></Button>,
    },
  ];

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
          <Input placeholder="Search contracts..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <Button variant="gold" size="sm" onClick={() => setAiOpen(true)}><Sparkles className="h-3.5 w-3.5" /> Generate with AI</Button>
          <Button variant="primary" size="sm"><Plus className="h-3.5 w-3.5" /> New contract</Button>
        </div>
      </div>

      <DataTable data={filtered} columns={columns} />

      <Modal open={aiOpen} onClose={() => setAiOpen(false)} title="AI-generated contract"
        footer={<><Button variant="secondary" onClick={() => setAiOpen(false)}>Cancel</Button><Button variant="gold" onClick={() => { setAiOpen(false); pushToast({ title: "Contract drafted", description: "Saved to Contracts as a draft", variant: "success" }); }}>Create draft</Button></>}
      >
        <p className="text-[13px] text-ink-soft">
          Describe the engagement and the assistant will draft scope, payment terms, usage rights, and cancellation clauses tailored to it.
        </p>
        <textarea
          className="mt-3 min-h-[100px] w-full rounded-lg border border-border bg-surface-2 p-3 text-[13px] text-ink placeholder:text-ink-faint outline-none focus:border-iris"
          placeholder="e.g. Wedding videography, 2-day coverage, Lagos, ₦1,200,000 package"
        />
      </Modal>
    </div>
  );
}
