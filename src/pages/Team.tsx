import { useState } from "react";
import { Plus, Mail, Shield, MoreVertical } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Avatar } from "../components/ui/Avatar";
import { Badge, StatusBadge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input, Select } from "../components/ui/Input";
import { teamMembers, activity } from "../lib/mockData";
import { useUI } from "../lib/store";

export function Team() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const { pushToast } = useUI();

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-ink-faint">{teamMembers.length} members</p>
        <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}><Plus className="h-3.5 w-3.5" /> Invite member</Button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="flex flex-col gap-3 xl:col-span-2">
          {teamMembers.map((m) => (
            <Card key={m.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Avatar initials={m.initials} color={m.avatarColor} />
                <div>
                  <p className="text-[13.5px] font-medium text-ink">{m.name}</p>
                  <p className="flex items-center gap-1 text-[12px] text-ink-faint"><Mail className="h-3 w-3" /> {m.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone="iris"><Shield className="h-3 w-3" /> {m.role}</Badge>
                <StatusBadge status={m.status} />
                <span className="hidden text-[11px] text-ink-faint sm:inline">{m.lastActive}</span>
                <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader title="Team activity" />
          <div className="flex flex-col gap-3 px-5 pb-5 pt-3">
            {activity.map((a) => (
              <div key={a.id} className="flex gap-2.5">
                <Avatar initials={a.initials} color={a.avatarColor} size="xs" />
                <p className="text-[12.5px] text-ink-soft"><span className="font-medium text-ink">{a.actor}</span> {a.action} <span className="font-medium text-ink">{a.target}</span> <span className="text-ink-faint">· {a.time}</span></p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite a team member"
        footer={<><Button variant="secondary" onClick={() => setInviteOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => { setInviteOpen(false); pushToast({ title: "Invite sent", variant: "success" }); }}>Send invite</Button></>}
      >
        <div className="flex flex-col gap-3">
          <Input label="Email address" placeholder="teammate@studio.com" />
          <Select label="Role" defaultValue="Editor">
            <option>Admin</option><option>Editor</option><option>Coordinator</option><option>Contractor</option>
          </Select>
        </div>
      </Modal>
    </div>
  );
}
