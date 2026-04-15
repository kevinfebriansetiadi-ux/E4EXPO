import React, { useState } from 'react';
import { UserPlus, Mail, Trash2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import Modal from '../../components/ui/Modal';

const ROLES = ['Admin', 'Recruiter', 'Hiring Manager', 'Viewer'];

export default function Team() {
  const team = useStore((s) => s.team);
  const invite = useStore((s) => s.inviteTeam);
  const remove = useStore((s) => s.removeTeam);
  const updateRole = useStore((s) => s.updateTeamRole);
  const pushToast = useStore((s) => s.pushToast);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Recruiter' });

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <header className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-extrabold font-headline">Team & Roles</h1>
          <p className="text-sm text-ink/60">Manage who can access your organization.</p>
        </div>
        <button onClick={() => setInviteOpen(true)} className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm flex items-center gap-2">
          <UserPlus size={14} /> Invite Member
        </button>
      </header>

      <div className="bg-white rounded-xl border border-ink/10 overflow-hidden">
        <table className="w-full">
          <thead className="bg-paper">
            <tr>
              <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-ink/40">Member</th>
              <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-ink/40">Role</th>
              <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-ink/40">Last Active</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {team.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={m.avatar} alt="" className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="font-bold text-sm">{m.name}</p>
                      <p className="text-xs text-ink/40">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <select value={m.role} onChange={(e) => { updateRole(m.id, e.target.value); pushToast({ message: `Role updated to ${e.target.value}` }); }} className="bg-paper rounded-lg px-3 py-1.5 text-xs font-bold outline-none">
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3 text-sm text-ink/60">{m.lastActive}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => { remove(m.id); pushToast({ variant: 'info', message: 'Member removed' }); }} className="p-2 rounded hover:bg-red-100 text-red-600"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Team Member" size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setInviteOpen(false)} className="px-4 py-2 text-sm font-bold text-ink/60">Cancel</button>
            <button
              onClick={() => { if (newMember.name && newMember.email) { invite(newMember); pushToast({ variant: 'success', message: `Invitation sent to ${newMember.email}` }); setInviteOpen(false); setNewMember({ name: '', email: '', role: 'Recruiter' }); } }}
              className="px-5 py-2 bg-ink text-paper rounded-lg text-sm font-bold flex items-center gap-2"
            ><Mail size={14} /> Send Invite</button>
          </div>}
      >
        <div className="space-y-3">
          <input placeholder="Name" value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} className="w-full bg-paper rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ink" />
          <input placeholder="Email" type="email" value={newMember.email} onChange={(e) => setNewMember({ ...newMember, email: e.target.value })} className="w-full bg-paper rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ink" />
          <select value={newMember.role} onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} className="w-full bg-paper rounded-lg px-4 py-2 text-sm outline-none">
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </Modal>
    </div>
  );
}
