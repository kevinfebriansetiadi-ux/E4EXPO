import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Heart, Plane, Laptop, TrendingUp, Zap, BadgeCheck, Sparkles, Bookmark, DollarSign, Calendar, MapPin, Briefcase, Users, Share2 } from 'lucide-react';
import { useStore, selectJobById, selectApplicationByJob } from '../store/useStore';
import { formatSalary, formatDate } from '../lib/format';
import Badge from '../components/ui/Badge';
import ApplyFlow from './ApplyFlow';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = useStore(selectJobById(id));
  const existing = useStore(selectApplicationByJob(id));
  const savedJobIds = useStore((s) => s.savedJobIds);
  const toggleSaved = useStore((s) => s.toggleSaved);
  const pushToast = useStore((s) => s.pushToast);
  const [applyOpen, setApplyOpen] = useState(false);
  const saved = savedJobIds.includes(id);

  if (!job) {
    return (
      <main className="pt-32 text-center px-6">
        <h1 className="text-2xl font-headline font-bold">Job not found</h1>
        <Link to="/" className="text-ink font-bold mt-4 inline-block">Back to listings</Link>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1 text-ink/60 hover:text-ink transition-colors">
          <ArrowLeft size={18} /><span className="font-medium">Back to Jobs</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { navigator.clipboard?.writeText(window.location.href); pushToast({ variant: 'success', message: 'Link copied' }); }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-ink/10 text-sm font-bold text-ink/60 hover:text-ink"
          >
            <Share2 size={14} /> Share
          </button>
          <button
            onClick={() => { toggleSaved(id); pushToast({ variant: 'success', message: saved ? 'Removed from saved' : 'Saved for later' }); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${saved ? 'bg-violet text-white' : 'border border-ink/10 text-ink/60 hover:text-violet'}`}
          >
            <Bookmark size={14} className={saved ? 'fill-current' : ''} /> {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-10">
          <header className="relative overflow-hidden rounded-xl p-8 md:p-12 bg-ink text-white">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center overflow-hidden border border-ink/10">
                  <img alt={job.company} className="w-12 h-12 object-cover rounded" src={job.companyLogo} />
                </div>
                <div>
                  <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tight leading-tight">{job.title}</h1>
                  <p className="text-lg opacity-90 font-medium">{job.company} · {job.location}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-ink/10 text-sm font-medium">{job.employmentType}</span>
                <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-ink/10 text-sm font-medium">{formatSalary(job)}</span>
                <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-ink/10 text-sm font-medium">{job.workType}</span>
                {job.highPriority && <span className="px-4 py-1.5 rounded-full bg-violet text-white text-sm font-bold">High Priority</span>}
              </div>
            </div>
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-violet rounded-full blur-[100px] opacity-30"></div>
          </header>

          <section>
            <h2 className="text-2xl font-black font-headline mb-4">About the Role</h2>
            <p className="text-ink/60 text-lg leading-relaxed">{job.description}</p>
          </section>

          <section className="bg-paper p-8 rounded-xl border-l-4 border-violet">
            <h2 className="text-2xl font-black font-headline mb-4">Key Requirements</h2>
            <ul className="space-y-3">
              {job.requirements.map((r, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-violet mt-0.5 shrink-0" />
                  <span className="text-ink/60 font-medium">{r}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black font-headline mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(job.skills || []).map((s) => (
                <span key={s} className="px-4 py-2 bg-white text-ink/60 text-sm font-bold rounded-full">{s}</span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black font-headline mb-4">Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {job.benefits.map((b, i) => {
                const Ic = [Heart, Plane, Laptop, TrendingUp][i % 4];
                return (
                  <div key={b} className="p-5 rounded-xl bg-white border border-ink/10">
                    <Ic size={24} className="text-ink mb-2" />
                    <h4 className="font-bold font-headline mb-1">{b}</h4>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="p-6 rounded-xl bg-white  border border-ink/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3">
              <Zap size={64} className="text-violet opacity-20 rotate-12 fill-current" />
            </div>
            <h3 className="text-xl font-black font-headline mb-2">Fast-Track Application</h3>
            <p className="text-ink/60 text-sm mb-6">SmartApply auto-fills your profile, skills, and work history into this company's ATS.</p>
            {existing ? (
              <div className="space-y-3">
                <div className="bg-accent-soft text-ink rounded-lg p-4 flex items-center gap-3">
                  <BadgeCheck size={20} />
                  <div>
                    <p className="font-bold text-sm">Already applied</p>
                    <p className="text-xs opacity-90">Status: {existing.status}</p>
                  </div>
                </div>
                <Link to={`/applications/${existing.id}`} className="w-full block text-center py-3 rounded-lg border border-ink/10 text-ink font-bold hover:bg-white">
                  View Application
                </Link>
              </div>
            ) : (
              <button
                onClick={() => setApplyOpen(true)}
                className="w-full py-4 rounded-lg bg-ink text-white font-headline font-extrabold flex items-center justify-center gap-2 hover:bg-ink transition-all active:scale-95"
              >
                <Zap size={18} className="fill-current" />
                Apply with 1-Click
              </button>
            )}
            <p className="text-[10px] text-center text-ink/40 font-medium uppercase tracking-widest mt-2">Autofilled from Profile</p>
          </div>

          <div className="p-6 rounded-xl bg-paper border border-ink/10">
            <h3 className="text-sm font-black font-headline uppercase tracking-widest text-ink/60 mb-6">Live Insights</h3>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-soft flex items-center justify-center text-ink">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-lg font-black font-headline leading-none">{job.applicantCount}</p>
                    <p className="text-xs text-ink/60 font-medium">Total Applicants</p>
                  </div>
                </div>
              </div>
              <Stat icon={MapPin} label="Location" value={`${job.location} · ${job.workType}`} />
              <Stat icon={DollarSign} label="Compensation" value={formatSalary(job)} />
              <Stat icon={Calendar} label="Closes" value={formatDate(job.deadline)} />
              <Stat icon={Briefcase} label="Level" value={job.experience} />
              <div className="p-4 rounded-lg bg-white border border-ink/10 flex items-center gap-3">
                <Sparkles size={18} className="text-violet fill-current" />
                <p className="text-xs font-medium text-ink/60">
                  Your profile is a <span className="text-violet font-bold">High Match</span> for this role.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {applyOpen && (
        <ApplyFlow
          job={job}
          onClose={() => setApplyOpen(false)}
          onSuccess={(appId) => {
            setApplyOpen(false);
            navigate(`/applications/${appId}`);
          }}
        />
      )}
    </main>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={16} className="text-ink/40 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-[10px] uppercase tracking-widest text-ink/40 font-bold">{label}</p>
        <p className="text-sm font-bold text-ink truncate">{value}</p>
      </div>
    </div>
  );
}
