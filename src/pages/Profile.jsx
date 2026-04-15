import React, { useState } from 'react';
import { User, Link as LinkIcon, Globe, Code, Brush, FileText, Trash2, Briefcase, Plus, Zap, Upload, Check, X } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Profile() {
  const profile = useStore((s) => s.profile);
  const updateProfile = useStore((s) => s.updateProfile);
  const addSkill = useStore((s) => s.addSkill);
  const removeSkill = useStore((s) => s.removeSkill);
  const addLink = useStore((s) => s.addLink);
  const removeLink = useStore((s) => s.removeLink);
  const addExperience = useStore((s) => s.addExperience);
  const removeExperience = useStore((s) => s.removeExperience);
  const pushToast = useStore((s) => s.pushToast);

  const [draft, setDraft] = useState(profile);
  const [newSkill, setNewSkill] = useState('');
  const [newLink, setNewLink] = useState({ label: '', url: '', type: 'web' });
  const [newExp, setNewExp] = useState({ title: '', company: '', from: '', to: '', current: false });
  const [linkOpen, setLinkOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);

  const dirty = JSON.stringify(draft) !== JSON.stringify(profile);
  const completeness = Math.min(100, Math.round(
    (profile.name ? 15 : 0) + (profile.email ? 10 : 0) + (profile.location ? 10 : 0) +
    (profile.headline ? 10 : 0) + (profile.cvFilename ? 20 : 0) +
    Math.min(profile.skills.length * 3, 15) + Math.min(profile.links.length * 5, 10) +
    Math.min(profile.experience.length * 5, 10)
  ));

  const save = () => {
    updateProfile(draft);
    pushToast({ variant: 'success', title: 'Profile saved', message: 'Changes applied to your profile.' });
  };

  return (
    <main className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold font-headline text-ink mb-2">Profile & CV</h1>
          <p className="text-ink/60 max-w-xl">This data powers 1-click applications. Keep it fresh.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-bold uppercase text-ink/40 tracking-widest">Completeness</p>
            <p className="text-lg font-black text-ink">{completeness}%</p>
          </div>
          <button onClick={save} disabled={!dirty} className="px-6 py-3 bg-ink text-paper rounded-lg font-bold flex items-center gap-2 disabled:opacity-40">
            <FileText size={16} /> Save Changes
          </button>
        </div>
      </header>

      <div className="mb-8 h-2 bg-white rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-accent to-violet transition-all" style={{ width: `${completeness}%` }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-6">
          <section className="bg-white p-6 rounded-xl border border-ink/10">
            <h2 className="font-headline font-bold text-ink mb-5 flex items-center gap-2"><User size={18} /> Personal Details</h2>
            <div className="space-y-4">
              <Input label="Full Name" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} />
              <Input label="Headline" value={draft.headline || ''} onChange={(v) => setDraft({ ...draft, headline: v })} placeholder="e.g., Senior Product Designer · ex-Luminary" />
              <Input label="Email" type="email" value={draft.email} onChange={(v) => setDraft({ ...draft, email: v })} />
              <Input label="Location" value={draft.location} onChange={(v) => setDraft({ ...draft, location: v })} />
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl border border-ink/10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-headline font-bold text-ink flex items-center gap-2"><LinkIcon size={18} /> Digital Presence</h2>
              <button onClick={() => setLinkOpen((v) => !v)} className="text-xs font-bold text-ink">{linkOpen ? 'Cancel' : '+ Add'}</button>
            </div>
            <div className="space-y-2">
              {profile.links.map((l) => {
                const Ic = { web: Globe, code: Code, design: Brush }[l.type] || Globe;
                return (
                  <div key={l.id} className="flex items-center gap-3 p-3 bg-paper rounded-lg group">
                    <Ic size={16} className="text-ink/40" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-ink">{l.label}</p>
                      <p className="text-xs text-ink/40 truncate">{l.url}</p>
                    </div>
                    <button onClick={() => removeLink(l.id)} className="text-ink/40 hover:text-red-600 opacity-0 group-hover:opacity-100"><X size={14} /></button>
                  </div>
                );
              })}
              {linkOpen && (
                <div className="space-y-2 p-3 bg-paper rounded-lg border border-dashed border-ink/10">
                  <input placeholder="Label" className="w-full text-sm px-3 py-2 rounded bg-white outline-none" value={newLink.label} onChange={(e) => setNewLink({ ...newLink, label: e.target.value })} />
                  <input placeholder="https://..." className="w-full text-sm px-3 py-2 rounded bg-white outline-none" value={newLink.url} onChange={(e) => setNewLink({ ...newLink, url: e.target.value })} />
                  <div className="flex gap-2">
                    {['web', 'code', 'design'].map((t) => (
                      <button key={t} onClick={() => setNewLink({ ...newLink, type: t })} className={`px-3 py-1 rounded-full text-xs font-bold ${newLink.type === t ? 'bg-ink text-paper' : 'bg-white'}`}>{t}</button>
                    ))}
                    <button
                      onClick={() => { if (newLink.label && newLink.url) { addLink(newLink); setNewLink({ label: '', url: '', type: 'web' }); setLinkOpen(false); pushToast({ variant: 'success', message: 'Link added' }); } }}
                      className="ml-auto px-3 py-1 bg-ink text-paper rounded-full text-xs font-bold"
                    >Add</button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="md:col-span-5 space-y-6">
          <section className="bg-white p-6 rounded-xl border border-ink/10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline font-bold text-ink flex items-center gap-2"><FileText size={18} /> Resume / CV</h2>
              <span className="px-2 py-1 bg-accent-soft text-ink text-[10px] font-black uppercase rounded">Verified</span>
            </div>
            <div className="rounded-xl border border-ink/10/30 overflow-hidden bg-paper">
              <div className="h-40 bg-gradient-to-br from-accent/5 to-violet/5 flex items-center justify-center">
                <FileText size={48} className="text-ink/30" />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">{profile.cvFilename}</p>
                  <p className="text-xs text-ink/40">Uploaded {profile.cvUploadedAt}</p>
                </div>
                <label className="px-3 py-1.5 bg-white rounded-lg text-xs font-bold hover:bg-ink hover:text-paper cursor-pointer flex items-center gap-1 transition-all">
                  <Upload size={12} /> Replace
                  <input type="file" className="hidden" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      updateProfile({ cvFilename: file.name, cvUploadedAt: new Date().toISOString().slice(0, 10) });
                      pushToast({ variant: 'success', message: 'CV uploaded' });
                    }
                  }} />
                </label>
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl border-l-4 border-violet">
            <h2 className="font-headline font-bold text-ink mb-4 flex items-center gap-2"><Zap size={18} /> Core Skills</h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {profile.skills.map((s) => (
                <span key={s} className="group px-3 py-1.5 bg-ink text-paper text-xs font-bold rounded-full flex items-center gap-2">
                  {s}
                  <button onClick={() => removeSkill(s)} className="opacity-60 hover:opacity-100"><X size={12} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && newSkill.trim()) { addSkill(newSkill.trim()); setNewSkill(''); } }}
                placeholder="Add a skill + Enter"
                className="flex-1 bg-paper rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ink"
              />
              <button onClick={() => { if (newSkill.trim()) { addSkill(newSkill.trim()); setNewSkill(''); } }} className="px-4 py-2 bg-violet text-white rounded-lg text-xs font-bold">Add</button>
            </div>
          </section>
        </div>

        <div className="md:col-span-3">
          <section className="bg-white p-6 rounded-xl border border-ink/10 h-full">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-headline font-bold text-ink flex items-center gap-2"><Briefcase size={18} /> Experience</h2>
              <button onClick={() => setExpOpen((v) => !v)} className="text-xs font-bold text-ink">{expOpen ? 'Cancel' : '+ Add'}</button>
            </div>
            <div className="space-y-5 relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white" />
              {profile.experience.map((e) => (
                <div key={e.id} className="relative pl-8 group">
                  <div className={`absolute left-0 top-1 w-6 h-6 bg-white border-2 ${e.current ? 'border-accent' : 'border-ink/10'} rounded-full flex items-center justify-center z-10`}>
                    <div className={`w-2 h-2 ${e.current ? 'bg-lime' : 'bg-outline-variant'} rounded-full`}></div>
                  </div>
                  <h3 className="text-sm font-black text-ink">{e.title}</h3>
                  <p className="text-xs font-bold text-ink/60">{e.company}</p>
                  <p className="text-[11px] text-ink/40">{e.from} — {e.current ? 'Present' : e.to}</p>
                  <button onClick={() => removeExperience(e.id)} className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 text-ink/40 hover:text-red-600"><Trash2 size={12} /></button>
                </div>
              ))}
              {expOpen && (
                <div className="space-y-2 pl-8 pt-2">
                  <input placeholder="Title" className="w-full text-sm px-3 py-2 rounded bg-paper outline-none" value={newExp.title} onChange={(e) => setNewExp({ ...newExp, title: e.target.value })} />
                  <input placeholder="Company" className="w-full text-sm px-3 py-2 rounded bg-paper outline-none" value={newExp.company} onChange={(e) => setNewExp({ ...newExp, company: e.target.value })} />
                  <div className="flex gap-2">
                    <input placeholder="From" className="w-1/2 text-sm px-3 py-2 rounded bg-paper outline-none" value={newExp.from} onChange={(e) => setNewExp({ ...newExp, from: e.target.value })} />
                    <input placeholder="To" disabled={newExp.current} className="w-1/2 text-sm px-3 py-2 rounded bg-paper outline-none" value={newExp.to} onChange={(e) => setNewExp({ ...newExp, to: e.target.value })} />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-ink/60">
                    <input type="checkbox" checked={newExp.current} onChange={(e) => setNewExp({ ...newExp, current: e.target.checked })} />
                    Current role
                  </label>
                  <button
                    onClick={() => { if (newExp.title && newExp.company) { addExperience(newExp); setNewExp({ title: '', company: '', from: '', to: '', current: false }); setExpOpen(false); pushToast({ variant: 'success', message: 'Experience added' }); } }}
                    className="w-full py-2 bg-ink text-paper rounded text-xs font-bold"
                  >Add Experience</button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <div className="mt-10 bg-gradient-to-r from-accent to-lime rounded-2xl p-1">
        <div className="bg-paper/95 backdrop-blur-md rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet text-white rounded-full text-[10px] font-black uppercase mb-3">
              <Zap size={12} className="fill-current" /> AI Optimization
            </div>
            <h3 className="text-2xl font-extrabold font-headline text-ink mb-2">Enhance your application power</h3>
            <p className="text-ink/60">Your profile is {completeness}% complete. Reach 100% to rank in the <span className="text-ink font-bold">Top 5%</span> of candidates.</p>
          </div>
          <button onClick={() => pushToast({ variant: 'info', title: 'Scan started', message: 'Analyzing profile against 12,000 similar roles...' })}
            className="px-8 py-3 bg-violet text-white rounded-xl font-bold hover:translate-x-1 transition-transform">
            Run Profile Scan
          </button>
        </div>
      </div>
    </main>
  );
}

function Input({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div>
      <label className="text-xs font-bold text-ink/40 uppercase tracking-wider mb-1 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-paper rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-ink font-medium text-sm"
      />
    </div>
  );
}
