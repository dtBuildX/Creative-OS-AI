import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Mail, Phone, MapPin, Star, Mail as MailIcon, Phone as PhoneIcon,
  FileText, Receipt, ImageIcon, StickyNote, Clock, Calendar as CalendarIcon,
} from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { Badge, StatusBadge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardHeader } from "../components/ui/Card";
import { Tabs } from "../components/ui/Tabs";
import { clients, projects, invoices, contracts, bookings, galleries, formatNaira } from "../lib/mockData";
import { EmptyState } from "../components/ui/EmptyState";

const tabs = ["Overview", "Bookings", "Projects", "Contracts", "Invoices", "Deliverables", "Timeline", "Notes"];

const timelineIcon: Record<string, any> = { email: MailIcon, call: PhoneIcon, meeting: CalendarIcon, note: StickyNote, status: Clock, payment: Receipt, file: ImageIcon, booking: CalendarIcon };

export function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState("Overview");
  const client = clients.find((c) => c.id === id) ?? clients[0];

  const clientProjects = projects.filter((p) => p.clientId === client.id);
  const clientInvoices = invoices.filter((i) => i.clientId === client.id);
  const clientContracts = contracts.filter((c) => c.clientId === client.id);
  const clientBookings = bookings.filter((b) => b.clientName === client.name);
  const clientGalleries = galleries.filter((g) => g.clientName === client.name);

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-5">
      <button onClick={() => navigate("/clients")} className="flex w-fit items-center gap-1.5 text-[13px] text-ink-faint hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to clients
      </button>

      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar initials={client.initials} color={client.avatarColor} size="lg" />
            <div>
              <p className="flex items-center gap-2 text-lg font-semibold">{client.name} {client.status === "vip" && <Star className="h-4 w-4 fill-gold text-gold" />}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-[13px] text-ink-faint">
                <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> {client.email}</span>
                <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> {client.phone}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {client.location}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <StatusBadge status={client.status} />
                {client.tags.map((t) => <Badge key={t}>{t}</Badge>)}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">Send message</Button>
            <Button variant="primary" size="sm">New project</Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-soft pt-5 sm:grid-cols-3">
          <div><p className="text-xl font-semibold">{formatNaira(client.totalSpent)}</p><p className="text-[12px] text-ink-faint">Total spent</p></div>
          <div><p className="text-xl font-semibold">{client.activeProjects}</p><p className="text-[12px] text-ink-faint">Active projects</p></div>
          <div><p className="text-xl font-semibold">{client.since}</p><p className="text-[12px] text-ink-faint">Client since</p></div>
        </div>
      </Card>

      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === "Overview" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader title="Recent timeline" />
            <div className="flex flex-col gap-3 px-5 pb-5 pt-3">
              {client.timeline.slice(0, 4).map((t) => {
                const Icon = timelineIcon[t.type] ?? Clock;
                return (
                  <div key={t.id} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-2"><Icon className="h-3.5 w-3.5 text-ink-faint" /></div>
                    <div><p className="text-[13px] text-ink">{t.title}</p><p className="text-[11px] text-ink-faint">{t.date} · {t.actor}</p></div>
                  </div>
                );
              })}
            </div>
          </Card>
          <Card>
            <CardHeader title="Notes" />
            <div className="flex flex-col gap-2 px-5 pb-5 pt-3">
              {client.notes.map((n) => (
                <div key={n.id} className="rounded-lg border border-border bg-surface-2 p-3">
                  <p className="text-[12.5px] text-ink-soft">{n.content}</p>
                  <p className="mt-1.5 text-[11px] text-ink-faint">{n.author} · {n.createdAt}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "Bookings" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {clientBookings.length ? clientBookings.map((b) => (
            <Card key={b.id} className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium">{b.service}</p>
                <StatusBadge status={b.status} />
              </div>
              <p className="mt-1 text-[12px] text-ink-faint">{b.date} · {b.time} · {b.location}</p>
              <p className="mt-2 text-[13px] font-medium">{formatNaira(b.totalValue)}</p>
            </Card>
          )) : <EmptyState icon={CalendarIcon} title="No bookings yet" description="Bookings for this client will show up here." />}
        </div>
      )}

      {tab === "Projects" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {clientProjects.length ? clientProjects.map((p) => (
            <Card key={p.id} className="p-4">
              <div className="flex items-center justify-between"><p className="text-[13px] font-medium">{p.name}</p><StatusBadge status={p.status} /></div>
              <p className="mt-1 text-[12px] text-ink-faint">Due {p.deadline}</p>
              <p className="mt-2 text-[13px] font-medium">{formatNaira(p.budget)}</p>
            </Card>
          )) : <EmptyState icon={FileText} title="No projects yet" description="Projects for this client will show up here." />}
        </div>
      )}

      {tab === "Contracts" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {clientContracts.length ? clientContracts.map((c) => (
            <Card key={c.id} className="p-4">
              <div className="flex items-center justify-between"><p className="text-[13px] font-medium">{c.title}</p><StatusBadge status={c.status} /></div>
              <p className="mt-1 text-[12px] text-ink-faint">Created {c.createdDate}</p>
              <p className="mt-2 text-[13px] font-medium">{formatNaira(c.value)}</p>
            </Card>
          )) : <EmptyState icon={FileText} title="No contracts" description="Contracts for this client will show up here." />}
        </div>
      )}

      {tab === "Invoices" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {clientInvoices.length ? clientInvoices.map((inv) => (
            <Card key={inv.id} className="p-4">
              <div className="flex items-center justify-between"><p className="text-[13px] font-medium">{inv.number}</p><StatusBadge status={inv.status} /></div>
              <p className="mt-1 text-[12px] text-ink-faint">{inv.projectName}</p>
              <p className="mt-2 text-[13px] font-medium">{formatNaira(inv.amount)} <span className="text-ink-faint font-normal">/ paid {formatNaira(inv.amountPaid)}</span></p>
            </Card>
          )) : <EmptyState icon={Receipt} title="No invoices" description="Invoices for this client will show up here." />}
        </div>
      )}

      {tab === "Deliverables" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {clientGalleries.length ? clientGalleries.map((g) => (
            <Card key={g.id} className="overflow-hidden p-0">
              <div className="h-24" style={{ background: `linear-gradient(135deg, ${g.coverColor}, rgb(var(--c-surface-3)))` }} />
              <div className="p-4">
                <p className="text-[13px] font-medium">{g.projectName}</p>
                <p className="mt-1 text-[12px] text-ink-faint">{g.photoCount} files</p>
                <div className="mt-2"><StatusBadge status={g.status} /></div>
              </div>
            </Card>
          )) : <EmptyState icon={ImageIcon} title="No deliverables yet" description="Delivered galleries will show up here." />}
        </div>
      )}

      {tab === "Timeline" && (
        <Card>
          <div className="flex flex-col gap-4 p-5">
            {client.timeline.map((t, i) => {
              const Icon = timelineIcon[t.type] ?? Clock;
              return (
                <div key={t.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2"><Icon className="h-4 w-4 text-ink-faint" /></div>
                    {i < client.timeline.length - 1 && <div className="mt-1 w-px flex-1 bg-border" />}
                  </div>
                  <div className="pb-4"><p className="text-[13px] font-medium text-ink">{t.title}</p><p className="text-[11px] text-ink-faint">{t.date} · {t.actor}</p></div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {tab === "Notes" && (
        <Card>
          <div className="flex flex-col gap-3 p-5">
            {client.notes.map((n) => (
              <div key={n.id} className="rounded-lg border border-border bg-surface-2 p-3.5">
                <p className="text-[13px] text-ink-soft">{n.content}</p>
                <p className="mt-1.5 text-[11px] text-ink-faint">{n.author} · {n.createdAt}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
