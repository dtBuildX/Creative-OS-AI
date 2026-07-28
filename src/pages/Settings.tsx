import { useState } from "react";
import { Sun, Moon, Check, CreditCard, Shield, Bell, Palette, Building2, User, Puzzle } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Tabs } from "../components/ui/Tabs";
import { Input, Select, Textarea } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { useUI } from "../lib/store";
import { cn } from "../lib/utils";

const tabs = ["Profile", "Business", "Branding", "Notifications", "Integrations", "Security", "Billing"];

const integrations = [
  { name: "Google Calendar", desc: "Sync bookings and shoot dates", connected: true },
  { name: "Stripe", desc: "Accept card payments on invoices", connected: true },
  { name: "WhatsApp Business", desc: "Message leads and clients", connected: false },
  { name: "Zapier", desc: "Automate workflows across apps", connected: false },
];

export function Settings() {
  const [tab, setTab] = useState("Profile");
  const { theme, toggleTheme, pushToast } = useUI();
  const save = () => pushToast({ title: "Settings saved", variant: "success" });

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === "Profile" && (
        <Card>
          <CardHeader title="Profile" subtitle="Your personal account details" action={<User className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-4 px-5 pb-5 pt-4">
            <div className="flex items-center gap-4">
              <Avatar initials="AM" color="#6C70F0" size="lg" />
              <Button variant="secondary" size="sm">Change photo</Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Full name" defaultValue="Anna Mari" />
              <Input label="Email" defaultValue="anna@tmccreatives.com" />
            </div>
            <Input label="Phone" defaultValue="+234 801 234 5678" />
            <Textarea label="Bio" defaultValue="Videographer & UI/UX developer running TMC Creatives and dtBuildX." />
            <Button variant="primary" className="w-fit" onClick={save}>Save changes</Button>
          </div>
        </Card>
      )}

      {tab === "Business" && (
        <Card>
          <CardHeader title="Business information" action={<Building2 className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-4 px-5 pb-5 pt-4">
            <Input label="Studio name" defaultValue="TMC Creatives" />
            <div className="grid grid-cols-2 gap-3">
              <Select label="Primary service"><option>Wedding & Events</option><option>Real Estate</option><option>Commercial</option><option>Mixed</option></Select>
              <Select label="Currency"><option>NGN (₦)</option><option>USD ($)</option></Select>
            </div>
            <Input label="Business address" defaultValue="Lekki, Lagos, Nigeria" />
            <Button variant="primary" className="w-fit" onClick={save}>Save changes</Button>
          </div>
        </Card>
      )}

      {tab === "Branding" && (
        <Card>
          <CardHeader title="Branding & theme" action={<Palette className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-4 px-5 pb-5 pt-4">
            <div>
              <p className="mb-2 text-[13px] font-medium text-ink-soft">Appearance</p>
              <div className="flex gap-3">
                <button onClick={() => theme !== "dark" && toggleTheme()} className={cn("flex flex-1 flex-col items-center gap-2 rounded-xl border p-4", theme === "dark" ? "border-iris bg-iris/5" : "border-border")}>
                  <Moon className="h-5 w-5" /> <span className="text-[12.5px]">Dark</span>
                </button>
                <button onClick={() => theme !== "light" && toggleTheme()} className={cn("flex flex-1 flex-col items-center gap-2 rounded-xl border p-4", theme === "light" ? "border-iris bg-iris/5" : "border-border")}>
                  <Sun className="h-5 w-5" /> <span className="text-[12.5px]">Light</span>
                </button>
              </div>
            </div>
            <div>
              <p className="mb-2 text-[13px] font-medium text-ink-soft">Accent color</p>
              <div className="flex gap-2">
                {["#6C70F0", "#E8B04B", "#34D399", "#60A5FA", "#F87171"].map((c) => (
                  <button key={c} className="h-8 w-8 rounded-full ring-2 ring-offset-2 ring-offset-surface" style={{ backgroundColor: c, ["--tw-ring-color" as any]: c }} />
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {tab === "Notifications" && (
        <Card>
          <CardHeader title="Notification preferences" action={<Bell className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col divide-y divide-border-soft px-5 pb-2 pt-2">
            {["New leads", "Booking confirmations", "Payment updates", "Deadline reminders", "AI recommendations", "Team activity"].map((n) => (
              <label key={n} className="flex items-center justify-between py-3">
                <span className="text-[13px] text-ink">{n}</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[rgb(var(--c-iris))]" />
              </label>
            ))}
          </div>
        </Card>
      )}

      {tab === "Integrations" && (
        <Card>
          <CardHeader title="Integrations" action={<Puzzle className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-2.5 px-5 pb-5 pt-3">
            {integrations.map((i) => (
              <div key={i.name} className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3">
                <div>
                  <p className="text-[13px] font-medium">{i.name}</p>
                  <p className="text-[12px] text-ink-faint">{i.desc}</p>
                </div>
                {i.connected ? <Badge tone="success" dot><Check className="h-3 w-3" /> Connected</Badge> : <Button variant="secondary" size="sm">Connect</Button>}
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "Security" && (
        <Card>
          <CardHeader title="Security" action={<Shield className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-4 px-5 pb-5 pt-4">
            <Input label="Current password" type="password" placeholder="••••••••" />
            <Input label="New password" type="password" placeholder="••••••••" />
            <Button variant="primary" className="w-fit" onClick={save}>Update password</Button>
            <div className="flex items-center justify-between border-t border-border-soft pt-4">
              <div><p className="text-[13px] font-medium">Two-factor authentication</p><p className="text-[12px] text-ink-faint">Add an extra layer of security</p></div>
              <Button variant="secondary" size="sm">Enable</Button>
            </div>
          </div>
        </Card>
      )}

      {tab === "Billing" && (
        <Card>
          <CardHeader title="Billing" action={<CreditCard className="h-4 w-4 text-ink-faint" />} />
          <div className="flex flex-col gap-4 px-5 pb-5 pt-4">
            <div className="rounded-xl border border-iris/25 bg-iris/5 p-4">
              <p className="text-[13px] font-semibold">Studio Plan</p>
              <p className="text-[12px] text-ink-faint">₦25,000/month · Renews Aug 8, 2026</p>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3">
              <span className="text-[13px]">•••• •••• •••• 4821</span>
              <Button variant="ghost" size="sm">Update</Button>
            </div>
            <Button variant="secondary" className="w-fit">View billing history</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
