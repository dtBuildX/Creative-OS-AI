import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import { TrendingUp, Clock, Repeat, Percent } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { analytics, topServices, formatNaira } from "../lib/mockData";

const pieColors = ["#6C70F0", "#E8B04B", "#34D399", "#60A5FA"];

const stats = [
  { label: "Avg. response time", value: "1.8 hrs", icon: Clock },
  { label: "Client retention", value: "84%", icon: Repeat },
  { label: "Monthly growth", value: "+12.4%", icon: TrendingUp },
  { label: "Booking conversion", value: "38%", icon: Percent },
];

export function Analytics() {
  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <s.icon className="h-4 w-4 text-iris-soft" />
            <p className="mt-3 text-xl font-semibold">{s.value}</p>
            <p className="mt-0.5 text-[12.5px] text-ink-faint">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Revenue trend" subtitle="Last 6 months" />
          <div className="h-72 px-2 pb-4 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics}>
                <defs>
                  <linearGradient id="rev2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(var(--c-iris))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="rgb(var(--c-iris))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgb(var(--c-border-soft))" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} tickFormatter={(v) => `₦${v / 1000000}M`} width={44} />
                <Tooltip contentStyle={{ background: "rgb(var(--c-surface-3))", border: "1px solid rgb(var(--c-border))", borderRadius: 10, fontSize: 12 }} formatter={(v) => [formatNaira(Number(v)), "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="rgb(var(--c-iris))" strokeWidth={2.5} fill="url(#rev2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Top services" subtitle="Share of revenue" />
          <div className="h-56 px-2 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={topServices} dataKey="value" nameKey="name" innerRadius={50} outerRadius={75} paddingAngle={3}>
                  {topServices.map((_, i) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "rgb(var(--c-surface-3))", border: "1px solid rgb(var(--c-border))", borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-1.5 px-5 pb-5">
            {topServices.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: pieColors[i] }} />{s.name}</span>
                <span className="text-ink-faint">{formatNaira(s.revenue)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader title="Leads vs Bookings" subtitle="Conversion funnel by month" />
          <div className="h-64 px-2 pb-4 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics}>
                <CartesianGrid vertical={false} stroke="rgb(var(--c-border-soft))" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} width={28} />
                <Tooltip contentStyle={{ background: "rgb(var(--c-surface-3))", border: "1px solid rgb(var(--c-border))", borderRadius: 10, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="leads" fill="rgb(var(--c-iris))" radius={[4, 4, 0, 0]} name="Leads" />
                <Bar dataKey="bookings" fill="rgb(var(--c-gold))" radius={[4, 4, 0, 0]} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Project completion rate" subtitle="Rolling trend" />
          <div className="h-64 px-2 pb-4 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.map((a, i) => ({ ...a, rate: 60 + i * 6 }))}>
                <CartesianGrid vertical={false} stroke="rgb(var(--c-border-soft))" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "rgb(var(--c-ink-faint))", fontSize: 12 }} width={28} unit="%" />
                <Tooltip contentStyle={{ background: "rgb(var(--c-surface-3))", border: "1px solid rgb(var(--c-border))", borderRadius: 10, fontSize: 12 }} />
                <Line type="monotone" dataKey="rate" stroke="rgb(var(--c-success))" strokeWidth={2.5} dot={{ r: 3 }} name="Completion %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
