import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, Wallet, Target, Users, CalendarClock,
  Sparkles, ArrowUpRight, CheckCircle2, Circle, Plus, FileText, Send, Receipt,
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Card, CardHeader } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { ProgressRing } from "../components/ui/Progress";
import { IrisMark } from "../components/ui/IrisMark";
import { StatusBadge } from "../components/ui/Badge";
import {
  analytics, activity, projects, bookings, leads, clients, formatNaira,
} from "../lib/mockData";
import { useUI } from "../lib/store";
import { useNavigate } from "react-router-dom";

const toneClasses = {
  iris: { bg: "bg-iris/10", text: "text-iris" },
  gold: { bg: "bg-gold/10", text: "text-gold" },
  success: { bg: "bg-success/10", text: "text-success" },
};

const kpis = [
  { label: "Total Revenue", value: formatNaira(18_420_000), delta: "+12.4%", up: true, icon: Wallet, tone: "iris" as const },
  { label: "Pending Payments", value: formatNaira(3_180_000), delta: "-4.1%", up: false, icon: Receipt, tone: "gold" as const },
  { label: "New Leads (30d)", value: leads.length.toString(), delta: "+8 this week", up: true, icon: Target, tone: "success" as const },
  { label: "Active Clients", value: clients.filter((c) => c.status !== "past").length.toString(), delta: "+2 this month", up: true, icon: Users, tone: "iris" as const },
];

const allTasks = projects.flatMap((p) => p.tasks.map((t) => ({ ...t, project: p.name })));
const dueToday = allTasks.filter((t) => t.status !== "done").slice(0, 5);

export function Dashboard() {
  const navigate = useNavigate();
  const { pushToast } = useUI();
  const upcoming = bookings.filter((b) => b.status === "confirmed").slice(0, 4);
  const wonRate = Math.round((leads.filter((l) => l.status === "won" || l.status === "qualified").length / leads.length) * 100);

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneClasses[k.tone].bg}`}>
                  <k.icon className={`h-[18px] w-[18px] ${toneClasses[k.tone].text}`} />
                </div>
                <span className={`flex items-center gap-0.5 text-[12px] font-medium ${k.up ? "text-success" : "text-danger"}`}>
                  {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {k.delta}
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">{k.value}</p>
              <p className="mt-0.5 text-[13px] text-ink-faint">{k.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Income chart */}
        <Card className="xl:col-span-2">
          <CardHeader title="Monthly Income" subtitle="Revenue trend across the last 6 months" action={
            <Button variant="ghost" size="sm" onClick={() => navigate("/analytics")}>View analytics <ArrowUpRight className="h-3.5 w-3.5" /></Button>
          } />
          <div className="h-64 px-2 pb-4 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(var(--c-iris))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="rgb(var(--c-iris))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgb(var(--c-border-soft))" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} tickFormatter={(v) => `₦${v / 1000000}M`} width={44} />
                <Tooltip
                  contentStyle={{ background: "rgb(var(--c-surface-3))", border: "1px solid rgb(var(--c-border))", borderRadius: 10, fontSize: 12 }}
                  labelStyle={{ color: "rgb(var(--c-ink))" }}
                  formatter={(v) => [formatNaira(Number(v)), "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="rgb(var(--c-iris))" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* AI Daily Insights */}
        <Card className="relative overflow-hidden">
          <div className="absolute -right-8 -top-8 opacity-20"><IrisMark size={140} animate={false} /></div>
          <CardHeader title="AI Daily Insight" subtitle="Generated 6:00 AM" />
          <div className="relative px-5 pb-5 pt-3">
            <div className="flex items-start gap-2.5 rounded-xl border border-gold/20 bg-gold/5 p-3.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <p className="text-[13px] leading-relaxed text-ink-soft">
                3 leads have gone quiet for 5+ days — Femi & Bisi, Grace Okoro, and Kunle Bright.
                Following up today could recover an estimated <span className="font-medium text-ink">{formatNaira(890000)}</span> in pipeline value.
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="gold" size="sm" onClick={() => navigate("/ai-assistant")}>Draft follow-ups</Button>
              <Button variant="ghost" size="sm" onClick={() => navigate("/leads")}>View leads</Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Lead conversion + quick actions */}
        <Card className="flex flex-col items-center p-6">
          <p className="self-start text-[15px] font-semibold text-ink">Lead Conversion</p>
          <div className="relative mt-2 flex items-center justify-center">
            <ProgressRing value={wonRate} size={128} stroke={10} />
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-semibold">{wonRate}%</span>
              <span className="text-[11px] text-ink-faint">conversion</span>
            </div>
          </div>
          <div className="mt-5 grid w-full grid-cols-2 gap-3 text-center">
            <div className="rounded-lg bg-surface-2 py-2.5">
              <p className="text-base font-semibold">{leads.length}</p>
              <p className="text-[11px] text-ink-faint">Total leads</p>
            </div>
            <div className="rounded-lg bg-surface-2 py-2.5">
              <p className="text-base font-semibold">{leads.filter((l) => l.status === "won").length + leads.filter((l) => l.status === "qualified").length}</p>
              <p className="text-[11px] text-ink-faint">Converted</p>
            </div>
          </div>
        </Card>

        {/* Tasks due today */}
        <Card>
          <CardHeader title="Tasks Due Today" subtitle={`${dueToday.length} tasks across active projects`} />
          <div className="flex flex-col gap-1 px-3 pb-4 pt-2">
            {dueToday.map((t) => (
              <button
                key={t.id}
                onClick={() => pushToast({ title: `"${t.title}" marked complete`, variant: "success" })}
                className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-left hover:bg-surface-2"
              >
                <Circle className="h-4 w-4 shrink-0 text-ink-faint group-hover:hidden" />
                <CheckCircle2 className="hidden h-4 w-4 shrink-0 text-success group-hover:block" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] text-ink">{t.title}</p>
                  <p className="truncate text-[11px] text-ink-faint">{t.project} · {t.assignee}</p>
                </div>
                <StatusBadge status={t.priority} />
              </button>
            ))}
          </div>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader title="Quick Actions" />
          <div className="grid grid-cols-2 gap-2.5 px-5 pb-5 pt-3">
            {[
              { label: "New lead", icon: Plus, path: "/leads" },
              { label: "New invoice", icon: Receipt, path: "/invoices" },
              { label: "New contract", icon: FileText, path: "/contracts" },
              { label: "Send proposal", icon: Send, path: "/ai-assistant" },
            ].map((a) => (
              <button
                key={a.label}
                onClick={() => navigate(a.path)}
                className="flex flex-col items-start gap-2 rounded-xl border border-border bg-surface-2 p-3.5 text-left transition-colors hover:border-iris/30 hover:bg-iris/5"
              >
                <a.icon className="h-4 w-4 text-iris-soft" />
                <span className="text-[13px] font-medium text-ink">{a.label}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent activity feed */}
        <Card className="xl:col-span-2">
          <CardHeader title="Recent Activity" subtitle="Across your whole team" />
          <div className="flex flex-col px-5 pb-5 pt-3">
            {activity.map((a, i) => (
              <div key={a.id} className="flex gap-3 pb-4 last:pb-0">
                <div className="flex flex-col items-center">
                  <Avatar initials={a.initials} color={a.avatarColor} size="sm" />
                  {i < activity.length - 1 && <div className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-1">
                  <p className="text-[13px] text-ink-soft"><span className="font-medium text-ink">{a.actor}</span> {a.action} <span className="font-medium text-ink">{a.target}</span></p>
                  <p className="text-[11px] text-ink-faint">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming bookings */}
        <Card>
          <CardHeader title="Upcoming Bookings" action={<CalendarClock className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-1 px-3 pb-4 pt-2">
            {upcoming.map((b) => (
              <div key={b.id} className="flex items-center gap-3 rounded-lg px-2.5 py-2">
                <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-lg bg-iris/10 text-iris-soft">
                  <span className="text-[10px] font-medium leading-none">{new Date(b.date).toLocaleString("en", { month: "short" })}</span>
                  <span className="text-[13px] font-semibold leading-none">{new Date(b.date).getDate()}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] text-ink">{b.clientName}</p>
                  <p className="truncate text-[11px] text-ink-faint">{b.service} · {b.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
