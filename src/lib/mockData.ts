import type {
  Lead, Client, Project, Invoice, Contract, Booking, CalendarEvent,
  NotificationItem, ActivityItem, ChatMessage, TeamMember, Gallery, AnalyticsPoint,
} from "./types";

const colors = ["#6C70F0", "#E8B04B", "#34D399", "#F87171", "#60A5FA", "#C084FC", "#FB923C"];
const colorAt = (i: number) => colors[i % colors.length];
const initialsOf = (name: string) => name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

export const teamMembers: TeamMember[] = [
  { id: "tm1", name: "Anna Mari", email: "anna@tmccreatives.com", role: "Owner", avatarColor: colorAt(0), initials: "AM", status: "active", lastActive: "Active now" },
  { id: "tm2", name: "David Okon", email: "david@tmccreatives.com", role: "Editor", avatarColor: colorAt(1), initials: "DO", status: "active", lastActive: "12m ago" },
  { id: "tm3", name: "Zainab Bello", email: "zainab@tmccreatives.com", role: "Coordinator", avatarColor: colorAt(2), initials: "ZB", status: "active", lastActive: "1h ago" },
  { id: "tm4", name: "Chuka Nwosu", email: "chuka@tmccreatives.com", role: "Contractor", avatarColor: colorAt(3), initials: "CN", status: "invited", lastActive: "3d ago" },
  { id: "tm5", name: "Ifeoma Udoh", email: "ifeoma@tmccreatives.com", role: "Admin", avatarColor: colorAt(4), initials: "IU", status: "active", lastActive: "40m ago" },
];

const leadNames: [string, string | undefined][] = [
  ["Tolu Adeyemi", "Adeyemi Weddings"], ["Sarah Bakare", undefined], ["Emeka Studios", "Emeka Studios Ltd"],
  ["Chiamaka Eze", undefined], ["Lagos Prime Realty", "Lagos Prime Realty"], ["Femi & Bisi", undefined],
  ["Grace Okoro", undefined], ["Havenview Estates", "Havenview Estates"], ["Kunle Bright", undefined],
  ["Nneka & James", undefined], ["Coral Homes NG", "Coral Homes"], ["Amaka Films Co.", undefined],
];
const sources: Lead["source"][] = ["Instagram", "Website", "Referral", "TikTok", "WhatsApp", "Google"];
const services = ["Wedding Film", "Real Estate Tour", "Brand Commercial", "Social Retainer", "Music Video", "Event Coverage"];
const leadStatuses: Lead["status"][] = ["new", "contacted", "qualified", "proposal", "won", "lost"];

export const leads: Lead[] = leadNames.map(([name, company], i) => ({
  id: `lead-${i + 1}`,
  name,
  company,
  email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@mail.com`,
  phone: `+234 80${(i * 137) % 10}${1000000 + i * 4321}`,
  avatarColor: colorAt(i),
  initials: initialsOf(name),
  status: leadStatuses[i % leadStatuses.length] === "won" && i % 3 !== 0 ? "qualified" : leadStatuses[i % leadStatuses.length],
  source: sources[i % sources.length],
  score: 40 + ((i * 17) % 60),
  value: 250000 + (i % 5) * 180000,
  tags: [services[i % services.length], i % 2 === 0 ? "High intent" : "Referral"],
  service: services[i % services.length],
  createdAt: `2026-0${(i % 6) + 1}-${(i % 27) + 1}`.replace(/-(\d)$/, "-0$1"),
  lastContact: i % 3 === 0 ? "2 days ago" : i % 3 === 1 ? "Today" : "5 days ago",
  nextFollowUp: i % 4 !== 0 ? "Jul 12, 2026" : undefined,
  notes: [
    { id: `n${i}-1`, author: "Anna Mari", content: "Sent initial pricing guide, waiting on date confirmation.", createdAt: "Jul 3, 2026" },
  ],
})) as Lead[];

const clientNames = [
  ["Chidinma & Obinna", "Wedding"], ["Prestige Realty Group", "Real Estate"], ["Zenith Bank Marketing", "Commercial"],
  ["Yetunde Alabi", "Personal Brand"], ["Diamond Estates", "Real Estate"], ["Tobi & Kemi", "Wedding"],
  ["Sunlight Apartments", "Real Estate"], ["Nova Fashion House", "Commercial"],
];
export const clients: Client[] = clientNames.map(([name, tag], i) => ({
  id: `client-${i + 1}`,
  name,
  company: tag === "Real Estate" || tag === "Commercial" ? name : undefined,
  email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@mail.com`,
  phone: `+234 90${(i * 91) % 10}${2000000 + i * 3210}`,
  location: i % 2 === 0 ? "Lagos, Nigeria" : "Abuja, Nigeria",
  avatarColor: colorAt(i + 2),
  initials: initialsOf(name),
  since: `${["Jan", "Mar", "May", "Aug", "Oct", "Nov"][i % 6]} 202${4 + (i % 2)}`,
  status: i === 0 || i === 4 ? "vip" : i % 5 === 0 ? "past" : "active",
  totalSpent: 800000 + i * 420000,
  activeProjects: i % 4 === 0 ? 0 : (i % 3) + 1,
  tags: [tag, i % 2 === 0 ? "Repeat client" : "New client"],
  timeline: [
    { id: `t${i}-1`, type: "booking", title: "Booking confirmed", date: "Jun 14, 2026", actor: "Zainab Bello" },
    { id: `t${i}-2`, type: "payment", title: "Deposit received — ₦150,000", date: "Jun 15, 2026", actor: "System" },
    { id: `t${i}-3`, type: "email", title: "Sent shot list & timeline draft", date: "Jun 20, 2026", actor: "Anna Mari" },
    { id: `t${i}-4`, type: "file", title: "Delivered preview gallery", date: "Jul 2, 2026", actor: "David Okon" },
  ],
  notes: [
    { id: `cn${i}-1`, author: "Anna Mari", content: "Prefers WhatsApp for quick updates, email for anything contractual.", createdAt: "Jun 10, 2026" },
  ],
})) as Client[];

const projectStatuses: Project["status"][] = ["not_started", "in_progress", "review", "completed", "on_hold"];
export const projects: Project[] = clients.slice(0, 7).flatMap((c, i) => {
  const count = i % 3 === 0 ? 2 : 1;
  return Array.from({ length: count }).map((_, j) => {
    const idx = i * 2 + j;
    const status = projectStatuses[idx % projectStatuses.length];
    return {
      id: `proj-${idx + 1}`,
      name: `${c.name.split(" ")[0]} ${["Wedding Film", "Property Tour", "Brand Campaign", "Content Retainer"][idx % 4]}`,
      clientId: c.id,
      clientName: c.name,
      service: services[idx % services.length],
      status,
      progress: status === "completed" ? 100 : status === "not_started" ? 0 : 25 + ((idx * 13) % 65),
      budget: 350000 + (idx % 6) * 220000,
      deadline: `2026-0${((idx % 5) + 7)}-${(idx % 26) + 2}`,
      startDate: `2026-0${(idx % 4) + 5}-0${(idx % 8) + 1}`,
      team: [teamMembers[idx % 5].name, teamMembers[(idx + 1) % 5].name],
      milestones: [
        { id: `ms${idx}-1`, title: "Pre-production & shot list", dueDate: "Jul 10, 2026", done: status !== "not_started" ? true : false },
        { id: `ms${idx}-2`, title: "Principal shoot day", dueDate: "Jul 18, 2026", done: status === "review" || status === "completed" },
        { id: `ms${idx}-3`, title: "Rough cut review", dueDate: "Jul 26, 2026", done: status === "completed" },
        { id: `ms${idx}-4`, title: "Final delivery", dueDate: "Aug 2, 2026", done: status === "completed" },
      ],
      tasks: [
        { id: `pt${idx}-1`, title: "Confirm shot list with client", status: "done", assignee: teamMembers[idx % 5].name, dueDate: "Jul 9, 2026", priority: "medium" },
        { id: `pt${idx}-2`, title: "Scout secondary location", status: status === "not_started" ? "todo" : "in_progress", assignee: teamMembers[(idx + 2) % 5].name, dueDate: "Jul 14, 2026", priority: "high" },
        { id: `pt${idx}-3`, title: "Color grade rough cut", status: status === "completed" ? "done" : "todo", assignee: teamMembers[(idx + 1) % 5].name, dueDate: "Jul 28, 2026", priority: "urgent" },
      ],
      description: `${services[idx % services.length]} for ${c.name}, covering full production through final delivery.`,
    };
  });
}) as Project[];

const invoiceStatuses: Invoice["status"][] = ["paid", "sent", "overdue", "partial", "draft"];
export const invoices: Invoice[] = projects.map((p, i) => ({
  id: `inv-${i + 1}`,
  number: `INV-${2026000 + i}`,
  clientId: p.clientId,
  clientName: p.clientName,
  projectName: p.name,
  amount: p.budget,
  amountPaid: invoiceStatuses[i % 5] === "paid" ? p.budget : invoiceStatuses[i % 5] === "partial" ? Math.round(p.budget * 0.5) : 0,
  status: invoiceStatuses[i % 5],
  issueDate: `2026-06-${(i % 27) + 1}`,
  dueDate: `2026-07-${(i % 27) + 1}`,
  items: [
    { description: `${p.service} — Production`, amount: Math.round(p.budget * 0.6) },
    { description: `${p.service} — Post-production & delivery`, amount: Math.round(p.budget * 0.4) },
  ],
}));

const contractStatuses: Contract["status"][] = ["signed", "sent", "draft", "expired"];
export const contracts: Contract[] = projects.map((p, i) => ({
  id: `ctr-${i + 1}`,
  title: `${p.service} Agreement`,
  clientId: p.clientId,
  clientName: p.clientName,
  status: contractStatuses[i % 4],
  value: p.budget,
  createdDate: `2026-06-${(i % 27) + 1}`,
  expiryDate: contractStatuses[i % 4] === "sent" ? "2026-07-20" : undefined,
  signedDate: contractStatuses[i % 4] === "signed" ? "2026-06-18" : undefined,
}));

const bookingStatuses: Booking["status"][] = ["confirmed", "requested", "completed", "cancelled"];
export const bookings: Booking[] = leads.slice(0, 9).map((l, i) => ({
  id: `bk-${i + 1}`,
  clientName: l.name,
  service: l.service,
  package: ["Essential", "Signature", "Cinematic Premium"][i % 3],
  date: `2026-07-${(i % 20) + 8}`,
  time: `${9 + (i % 8)}:00 AM`,
  location: i % 2 === 0 ? "Lekki, Lagos" : "Victoria Island, Lagos",
  status: bookingStatuses[i % 4],
  depositPaid: i % 4 !== 1,
  totalPaid: i % 4 === 2 ? l.value : Math.round(l.value * 0.3),
  totalValue: l.value,
}));

export const calendarEvents: CalendarEvent[] = [
  ...bookings.slice(0, 6).map((b, i) => ({ id: `ce-b${i}`, title: `${b.clientName} — ${b.service}`, type: "shoot" as const, date: b.date, time: b.time, duration: 3, location: b.location, color: "#6C70F0" })),
  { id: "ce-1", title: "Client call — Prestige Realty", type: "meeting", date: "2026-07-09", time: "11:00 AM", duration: 1, color: "#60A5FA" },
  { id: "ce-2", title: "Rough cut deadline — Tobi & Kemi", type: "deadline", date: "2026-07-12", time: "6:00 PM", duration: 1, color: "#F87171" },
  { id: "ce-3", title: "Team sync", type: "meeting", date: "2026-07-10", time: "9:00 AM", duration: 1, color: "#60A5FA" },
  { id: "ce-4", title: "Studio maintenance day", type: "personal", date: "2026-07-11", time: "All day", duration: 8, color: "#9A9AA2" },
];

export const notifications: NotificationItem[] = [
  { id: "no1", type: "lead", title: "New lead from Instagram", description: "Coral Homes NG requested pricing for a property tour.", time: "12m ago", read: false },
  { id: "no2", type: "payment", title: "Payment received", description: "₦450,000 deposit from Prestige Realty Group.", time: "1h ago", read: false },
  { id: "no3", type: "ai", title: "AI drafted a follow-up", description: "Ready to review: follow-up for Femi & Bisi.", time: "2h ago", read: false },
  { id: "no4", type: "deadline", title: "Deadline in 2 days", description: "Rough cut due for Tobi & Kemi Wedding Film.", time: "3h ago", read: true },
  { id: "no5", type: "booking", title: "Booking confirmed", description: "Zenith Bank Marketing confirmed Jul 15 shoot.", time: "Yesterday", read: true },
  { id: "no6", type: "team", title: "David uploaded footage", description: "42 clips added to Diamond Estates project.", time: "Yesterday", read: true },
];

export const activity: ActivityItem[] = [
  { id: "ac1", actor: "David Okon", action: "uploaded 42 clips to", target: "Diamond Estates Tour", time: "18m ago", avatarColor: colorAt(1), initials: "DO" },
  { id: "ac2", actor: "Zainab Bello", action: "confirmed a booking with", target: "Zenith Bank Marketing", time: "1h ago", avatarColor: colorAt(2), initials: "ZB" },
  { id: "ac3", actor: "Anna Mari", action: "sent an invoice to", target: "Chidinma & Obinna", time: "2h ago", avatarColor: colorAt(0), initials: "AM" },
  { id: "ac4", actor: "Ifeoma Udoh", action: "signed a contract with", target: "Nova Fashion House", time: "4h ago", avatarColor: colorAt(4), initials: "IU" },
  { id: "ac5", actor: "AI Assistant", action: "drafted a proposal for", target: "Coral Homes NG", time: "5h ago", avatarColor: "#E8B04B", initials: "AI" },
];

export const galleries: Gallery[] = clients.slice(0, 6).map((c, i) => ({
  id: `gal-${i + 1}`,
  clientName: c.name,
  projectName: `${c.name.split(" ")[0]} ${i % 2 === 0 ? "Wedding Highlights" : "Property Showcase"}`,
  photoCount: 120 + i * 34,
  status: i % 3 === 0 ? "pending_review" : i % 3 === 1 ? "approved" : "delivered",
  deliveredDate: `2026-06-${(i % 27) + 1}`,
  coverColor: colorAt(i),
}));

export const chatHistory: ChatMessage[] = [
  { id: "m1", role: "user", content: "Draft a follow-up email for Femi & Bisi, they went quiet after the proposal.", timestamp: "10:14 AM" },
  {
    id: "m2", role: "ai", timestamp: "10:14 AM",
    content: "Here's a warm, low-pressure follow-up that references their proposal and opens the door without pushing:\n\n\"Hi Femi & Bisi, just checking in on the wedding film proposal I sent over — no rush at all. Happy to jump on a quick call this week if it's easier to talk through the packages. Excited about this one!\"",
    actions: [{ label: "Insert into email", type: "email" }, { label: "Adjust tone", type: "tone" }],
  },
  { id: "m3", role: "user", content: "Can you suggest pricing for a 3-day destination wedding in Calabar?", timestamp: "10:21 AM" },
  {
    id: "m4", role: "ai", timestamp: "10:21 AM",
    content: "Based on your past 3-day packages and Calabar travel costs, a Cinematic Premium tier at ₦2,400,000–₦2,800,000 covers 2 shooters, drone coverage, travel, and a 6-8 min film with same-week teaser delivery.",
    actions: [{ label: "Create proposal", type: "proposal" }, { label: "Add to booking", type: "booking" }],
  },
];

export const promptSuggestions = [
  "Summarize my last 5 client conversations",
  "Draft a proposal for a real estate walkthrough",
  "Write a polite overdue invoice reminder",
  "Suggest a follow-up for a cold lead",
  "Generate a contract for a wedding package",
  "Build a project timeline for a 2-week shoot",
];

export const analytics: AnalyticsPoint[] = [
  { label: "Feb", revenue: 2100000, leads: 14, bookings: 5 },
  { label: "Mar", revenue: 2450000, leads: 18, bookings: 7 },
  { label: "Apr", revenue: 1980000, leads: 12, bookings: 4 },
  { label: "May", revenue: 3120000, leads: 22, bookings: 9 },
  { label: "Jun", revenue: 3640000, leads: 26, bookings: 11 },
  { label: "Jul", revenue: 2980000, leads: 19, bookings: 8 },
];

export const topServices = [
  { name: "Wedding Film", value: 38, revenue: 8200000 },
  { name: "Real Estate Tour", value: 27, revenue: 5400000 },
  { name: "Brand Commercial", value: 19, revenue: 4600000 },
  { name: "Social Retainer", value: 16, revenue: 2100000 },
];

export const formatNaira = (n: number) =>
  `₦${n.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
