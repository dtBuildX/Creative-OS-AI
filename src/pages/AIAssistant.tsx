import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send, Sparkles, FileText, Receipt, Mail, Clock3, DollarSign, ListTodo,
  Wand2, Plus, MessageSquare,
} from "lucide-react";
import { IrisMark } from "../components/ui/IrisMark";
import { Button } from "../components/ui/Button";
import { chatHistory, promptSuggestions } from "../lib/mockData";
import type { ChatMessage } from "../lib/types";
import { useUI } from "../lib/store";
import { cn } from "../lib/utils";

const aiActions = [
  { label: "Draft an email", icon: Mail },
  { label: "Write a proposal", icon: FileText },
  { label: "Generate a contract", icon: FileText },
  { label: "Create an invoice", icon: Receipt },
  { label: "Suggest a follow-up", icon: Clock3 },
  { label: "Organize my tasks", icon: ListTodo },
  { label: "Recommend pricing", icon: DollarSign },
  { label: "Build a project timeline", icon: Wand2 },
];

const conversations = [
  { id: "c1", title: "Follow-up for Femi & Bisi", time: "10:21 AM", active: true },
  { id: "c2", title: "Calabar wedding pricing", time: "Yesterday" },
  { id: "c3", title: "Q3 content calendar draft", time: "Jul 4" },
  { id: "c4", title: "Diamond Estates contract terms", time: "Jul 2" },
  { id: "c5", title: "Overdue invoice reminders", time: "Jun 29" },
];

function aiReply(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes("proposal")) return "Here's a proposal outline: scope of work, deliverables, timeline (2-3 weeks), investment breakdown by package tier, and payment terms (50% deposit, 50% on delivery). Want me to fill this in with a specific client and service?";
  if (p.includes("invoice")) return "I've drafted a friendly reminder: \"Hi there — just a quick nudge that invoice #INV-2026041 is now 5 days past due. Let me know if you'd like a payment link resent, happy to help however's easiest.\" Want me to adjust the tone or attach it to the invoice directly?";
  if (p.includes("contract")) return "Here's a contract skeleton with scope, usage rights, cancellation policy, payment schedule, and liability clause tailored to a videography engagement. I can generate the full document and attach it to a client record.";
  if (p.includes("pricing") || p.includes("price")) return "Based on similar past bookings, I'd suggest a tiered structure: Essential ₦450,000, Signature ₦850,000, Cinematic Premium ₦1,400,000+. This keeps you competitive while protecting margin on premium add-ons like drone coverage.";
  if (p.includes("timeline")) return "Here's a 2-week project timeline: Day 1-2 pre-production & shot list, Day 3-4 principal shoot, Day 5-9 editing & color grade, Day 10-11 client review, Day 12-14 revisions & final delivery.";
  if (p.includes("task")) return "I've grouped your open tasks by urgency: 3 urgent (due within 48h), 6 this week, and 4 with flexible deadlines. Want me to reassign any to a teammate based on current workload?";
  return "Got it — I've put together a first draft based on your recent client activity and past patterns. Want me to refine the tone, shorten it, or turn it into a document you can send?";
}

export function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(chatHistory);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const { pushToast } = useUI();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, thinking]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: text, timestamp: "Now" };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "ai", content: aiReply(text), timestamp: "Now", actions: [{ label: "Insert into email", type: "email" }, { label: "Save as draft", type: "draft" }] }]);
    }, 1100);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8.5rem)] max-w-[1400px] gap-6">
      {/* Conversation history */}
      <div className="hidden w-64 shrink-0 flex-col rounded-2xl border border-border bg-surface lg:flex">
        <div className="p-3">
          <Button variant="secondary" size="sm" className="w-full justify-center"><Plus className="h-3.5 w-3.5" /> New conversation</Button>
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-3">
          {conversations.map((c) => (
            <button key={c.id} className={cn("flex w-full flex-col items-start gap-0.5 rounded-lg px-3 py-2.5 text-left hover:bg-surface-2", c.active && "bg-iris/10")}>
              <span className={cn("flex items-center gap-1.5 truncate text-[13px]", c.active ? "text-iris-soft font-medium" : "text-ink-soft")}>
                <MessageSquare className="h-3.5 w-3.5 shrink-0" /> {c.title}
              </span>
              <span className="pl-5 text-[11px] text-ink-faint">{c.time}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat */}
      <div className="flex min-w-0 flex-1 flex-col rounded-2xl border border-border bg-surface">
        <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
          <IrisMark size={24} animate={false} spinning={thinking} />
          <div>
            <p className="text-[14px] font-semibold">Studio Assistant</p>
            <p className="text-[11px] text-ink-faint">{thinking ? "Thinking..." : "Trained on your studio's workflows"}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="mx-auto flex max-w-2xl flex-col gap-5">
            {messages.map((m) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                {m.role === "ai" ? (
                  <div className="shrink-0"><IrisMark size={26} animate={false} /></div>
                ) : (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-iris text-[11px] font-semibold text-white">AM</div>
                )}
                <div className={cn("max-w-[80%] rounded-2xl px-4 py-3", m.role === "ai" ? "bg-surface-2" : "bg-iris text-white")}>
                  <p className={cn("whitespace-pre-line text-[13.5px] leading-relaxed", m.role === "user" && "text-white")}>{m.content}</p>
                  {m.actions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {m.actions.map((a) => (
                        <button
                          key={a.label}
                          onClick={() => pushToast({ title: a.label, description: "Action completed", variant: "success" })}
                          className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[12px] font-medium text-ink-soft hover:bg-surface-3"
                        >
                          {a.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            <AnimatePresence>
              {thinking && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3">
                  <IrisMark size={26} animate={false} spinning />
                  <div className="flex gap-1 rounded-2xl bg-surface-2 px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-ink-faint" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={endRef} />
          </div>
        </div>

        {messages.length <= 4 && (
          <div className="mx-auto flex max-w-2xl flex-wrap gap-2 px-5 pb-3">
            {promptSuggestions.slice(0, 3).map((p) => (
              <button key={p} onClick={() => send(p)} className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-[12px] text-ink-soft hover:border-iris/30 hover:text-ink">
                {p}
              </button>
            ))}
          </div>
        )}

        <div className="border-t border-border p-4">
          <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2">
            <Sparkles className="h-4 w-4 shrink-0 text-iris-soft" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask your assistant anything about your studio..."
              className="flex-1 bg-transparent text-[13.5px] text-ink placeholder:text-ink-faint outline-none"
            />
            <Button variant="primary" size="icon" onClick={() => send(input)} aria-label="Send"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>

      {/* AI actions panel */}
      <div className="hidden w-64 shrink-0 flex-col gap-3 xl:flex">
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="mb-3 text-[13px] font-semibold">AI Actions</p>
          <div className="flex flex-col gap-1">
            {aiActions.map((a) => (
              <button key={a.label} onClick={() => send(a.label)} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-ink-soft hover:bg-surface-2 hover:text-ink">
                <a.icon className="h-4 w-4 text-iris-soft" /> {a.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-gold/25 bg-gold/5 p-4">
          <p className="text-[13px] font-semibold text-ink">This week, AI has:</p>
          <ul className="mt-2 space-y-1.5 text-[12px] text-ink-soft">
            <li>• Drafted 14 emails</li>
            <li>• Generated 3 contracts</li>
            <li>• Suggested pricing 6 times</li>
            <li>• Saved an estimated 5.5 hours</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
