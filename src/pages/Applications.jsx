import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, BookOpen, Inbox } from 'lucide-react';
import { useStore } from '../store/useStore';
import { APP_STATUS_LABELS } from '../data/seed';
import { formatDate, relativeTime } from '../lib/format';
import EmptyState from '../components/ui/EmptyState';
import Badge from '../components/ui/Badge';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'screening', label: 'Screening' },
  { key: 'interview', label: 'Interviews' },
  { key: 'final', label: 'Final' },
  { key: 'offer', label: 'Offers' },
  { key: 'rejected', label: 'Rejected' }
];

export default function Applications() {
  const apps = useStore((s) => s.applications);
  const jobs = useStore((s) => s.jobs);
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => filter === 'all' ? apps : apps.filter((a) => a.status === filter), [apps, filter]);

  const stats = useMemo(() => ({
    total: apps.length,
    active: apps.filter((a) => !['rejected', 'offer'].includes(a.status)).length,
    interviews: apps.filter((a) => ['interview', 'final'].includes(a.status)).length,
    responseRate: apps.length ? Math.round((apps.filter((a) => a.status !== 'submitted').length / apps.length) * 100) : 0
  }), [apps]);

  return (
    <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold font-headline tracking-tight mb-2">My Applications</h1>
        <p className="text-ink/60 max-w-2xl">Track your professional growth across current opportunities. Statuses update in real-time as companies progress.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Sent" value={stats.total} variant="primary" />
        <StatCard label="Active" value={stats.active} variant="tertiary" />
        <StatCard label="In Interview" value={stats.interviews} variant="secondary" />
        <StatCard label="Response Rate" value={`${stats.responseRate}%`} variant="inverse" />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => {
          const count = f.key === 'all' ? apps.length : apps.filter((a) => a.status === f.key).length;
          return (
            <button key={f.key} onClick={() => setFilter(f.key)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${filter === f.key ? 'bg-ink text-paper' : 'bg-white text-ink/60 hover:bg-paper'}`}>
              {f.label} {count > 0 && <span className="opacity-75">({count})</span>}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No applications in this view"
          description={apps.length === 0 ? 'Start by browsing jobs and applying with one click.' : 'Try a different filter.'}
          action={<Link to="/" className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm">Browse jobs</Link>}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => {
            const job = jobs.find((j) => j.id === app.jobId);
            if (!job) return null;
            return <AppCard key={app.id} app={app} job={job} />;
          })}
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-accent to-lime rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-md">
            <Badge className="bg-white/20 text-white mb-4">Editorial Insight</Badge>
            <h2 className="text-3xl font-black font-headline mb-3 leading-tight">Mastering the Post-Interview Narrative</h2>
            <p className="font-medium mb-6 opacity-90">Frame your follow-up as a strategic contribution rather than just a thank-you note.</p>
            <button className="px-6 py-3 bg-white text-ink rounded-lg font-bold">Read Article</button>
          </div>
          <div className="absolute right-0 bottom-0 w-64 h-64 opacity-20 pointer-events-none"><BookOpen size={180} /></div>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-ink/10 flex flex-col justify-center text-center items-center">
          <div className="w-16 h-16 bg-violet/10 text-violet rounded-full flex items-center justify-center mb-4">
            <Lightbulb size={32} className="fill-current" />
          </div>
          <h3 className="text-xl font-bold font-headline mb-2">AI Status Watcher</h3>
          <p className="text-sm text-ink/60 mb-4">Response rate for Designer roles is up 18% this week. Update your portfolio to capitalize.</p>
          <Link to="/profile" className="text-ink font-bold text-sm underline underline-offset-4">Optimize Profile</Link>
        </div>
      </div>
    </main>
  );
}

function StatCard({ label, value, variant }) {
  const classes = {
    primary: 'bg-white text-ink',
    tertiary: 'bg-white text-violet border-l-4 border-violet',
    secondary: 'bg-white text-ink border-l-4 border-accent',
    inverse: 'bg-ink text-white'
  }[variant] || 'bg-white';
  return (
    <div className={`p-5 rounded-xl border border-ink/10 flex flex-col justify-between h-28 ${classes}`}>
      <span className="font-bold text-xs uppercase tracking-wider opacity-80">{label}</span>
      <span className="text-3xl font-black font-headline">{value}</span>
    </div>
  );
}

const STATUS_HEX = {
  'ink/40': '#737785',
  lime: '#d4ff3f',
  violet: '#6e25f6',
  accent: '#ff5b2e',
  'red-500': '#ef4444',
};

function AppCard({ app, job }) {
  const status = APP_STATUS_LABELS[app.status] || APP_STATUS_LABELS.submitted;
  const progress = (app.step / app.totalSteps) * 100;
  return (
    <Link to={`/applications/${app.id}`} className={`block bg-white rounded-xl p-6 border border-ink/10 relative overflow-hidden hover:shadow-lg transition-all ${app.status === 'rejected' ? 'opacity-70' : ''}`}>
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: STATUS_HEX[status.color] || '#0a0a12' }} />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex gap-4 items-start flex-1 min-w-0">
          <img src={job.companyLogo} alt={job.company} className="w-14 h-14 rounded-lg shrink-0" />
          <div className="min-w-0">
            <h3 className="text-lg font-bold font-headline truncate">{job.title}</h3>
            <p className="text-sm text-ink/60 font-medium">{job.company} · {job.location}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant={status.color}>{status.label}</Badge>
              <span className="text-xs text-ink/40 font-medium">Updated {relativeTime(app.lastUpdate)}</span>
              {app.aiScore && <span className="text-xs font-bold text-violet">AI: {app.aiScore}/100</span>}
            </div>
          </div>
        </div>
        <div className="flex-1 max-w-xs">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-bold text-ink/60">Progress</span>
            <span className="text-xs font-black" style={{ color: STATUS_HEX[status.color] || '#0a0a12' }}>Step {app.step} of {app.totalSteps}</span>
          </div>
          <div className="h-2 w-full bg-white rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${progress}%`, background: STATUS_HEX[status.color] || '#0a0a12' }} />
          </div>
        </div>
      </div>
    </Link>
  );
}
