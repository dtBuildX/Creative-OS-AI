import { useState } from "react";
import { Download, MessageSquare, ThumbsUp, Search } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { StatusBadge } from "../components/ui/Badge";
import { galleries } from "../lib/mockData";
import { useUI } from "../lib/store";

export function Deliveries() {
  const [query, setQuery] = useState("");
  const { pushToast } = useUI();
  const filtered = galleries.filter((g) => g.clientName.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="relative w-full max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
        <Input placeholder="Search galleries..." className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((g) => (
          <Card key={g.id} className="overflow-hidden p-0">
            <div className="relative h-36" style={{ background: `linear-gradient(135deg, ${g.coverColor}, rgb(var(--c-surface-3)))` }}>
              <div className="absolute right-3 top-3"><StatusBadge status={g.status} /></div>
            </div>
            <div className="p-4">
              <p className="text-[14px] font-semibold">{g.projectName}</p>
              <p className="mt-0.5 text-[12px] text-ink-faint">{g.clientName} · {g.photoCount} files</p>
              <p className="mt-1 text-[11px] text-ink-faint">Delivered {g.deliveredDate}</p>
              <div className="mt-3.5 flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1" onClick={() => pushToast({ title: "Gallery link copied", variant: "success" })}>
                  <Download className="h-3.5 w-3.5" /> Download
                </Button>
                {g.status === "pending_review" ? (
                  <Button variant="primary" size="sm" className="flex-1" onClick={() => pushToast({ title: "Marked as approved", variant: "success" })}>
                    <ThumbsUp className="h-3.5 w-3.5" /> Approve
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="flex-1"><MessageSquare className="h-3.5 w-3.5" /> Feedback</Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
