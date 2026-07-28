export type ID = string;

export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
export type ProjectStatus = "not_started" | "in_progress" | "review" | "completed" | "on_hold";
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "partial";
export type ContractStatus = "draft" | "sent" | "signed" | "expired";
export type BookingStatus = "requested" | "confirmed" | "completed" | "cancelled";
export type TaskStatus = "todo" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high" | "urgent";

export interface TeamMember {
  id: ID;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Editor" | "Coordinator" | "Contractor";
  avatarColor: string;
  initials: string;
  status: "active" | "invited" | "suspended";
  lastActive: string;
}

export interface Note {
  id: ID;
  author: string;
  content: string;
  createdAt: string;
}

export interface TimelineEvent {
  id: ID;
  type: "email" | "call" | "meeting" | "note" | "status" | "payment" | "file" | "booking";
  title: string;
  description?: string;
  date: string;
  actor: string;
}

export interface Lead {
  id: ID;
  name: string;
  company?: string;
  email: string;
  phone: string;
  avatarColor: string;
  initials: string;
  status: LeadStatus;
  source: "Instagram" | "Website" | "Referral" | "TikTok" | "WhatsApp" | "Google";
  score: number;
  value: number;
  tags: string[];
  service: string;
  createdAt: string;
  lastContact: string;
  nextFollowUp?: string;
  notes: Note[];
}

export interface Client {
  id: ID;
  name: string;
  company?: string;
  email: string;
  phone: string;
  location: string;
  avatarColor: string;
  initials: string;
  since: string;
  status: "active" | "past" | "vip";
  totalSpent: number;
  activeProjects: number;
  tags: string[];
  timeline: TimelineEvent[];
  notes: Note[];
}

export interface Milestone {
  id: ID;
  title: string;
  dueDate: string;
  done: boolean;
}

export interface ProjectTask {
  id: ID;
  title: string;
  status: TaskStatus;
  assignee: string;
  dueDate: string;
  priority: Priority;
}

export interface Project {
  id: ID;
  name: string;
  clientId: ID;
  clientName: string;
  service: string;
  status: ProjectStatus;
  progress: number;
  budget: number;
  deadline: string;
  startDate: string;
  team: string[];
  milestones: Milestone[];
  tasks: ProjectTask[];
  description: string;
}

export interface Invoice {
  id: ID;
  number: string;
  clientId: ID;
  clientName: string;
  projectName: string;
  amount: number;
  amountPaid: number;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  items: { description: string; amount: number }[];
}

export interface Contract {
  id: ID;
  title: string;
  clientId: ID;
  clientName: string;
  status: ContractStatus;
  value: number;
  createdDate: string;
  expiryDate?: string;
  signedDate?: string;
}

export interface Booking {
  id: ID;
  clientName: string;
  service: string;
  package: string;
  date: string;
  time: string;
  location: string;
  status: BookingStatus;
  depositPaid: boolean;
  totalPaid: number;
  totalValue: number;
}

export interface CalendarEvent {
  id: ID;
  title: string;
  type: "booking" | "meeting" | "deadline" | "shoot" | "personal";
  date: string;
  time: string;
  duration: number;
  location?: string;
  color: string;
}

export interface NotificationItem {
  id: ID;
  type: "lead" | "booking" | "payment" | "deadline" | "ai" | "team";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface ActivityItem {
  id: ID;
  actor: string;
  action: string;
  target: string;
  time: string;
  avatarColor: string;
  initials: string;
}

export interface ChatMessage {
  id: ID;
  role: "user" | "ai";
  content: string;
  timestamp: string;
  actions?: { label: string; type: string }[];
}

export interface Gallery {
  id: ID;
  clientName: string;
  projectName: string;
  photoCount: number;
  status: "pending_review" | "approved" | "delivered";
  deliveredDate: string;
  coverColor: string;
}

export interface AnalyticsPoint {
  label: string;
  revenue: number;
  leads: number;
  bookings: number;
}
