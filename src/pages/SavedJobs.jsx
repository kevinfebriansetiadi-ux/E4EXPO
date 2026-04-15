import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatSalary, formatDate } from '../lib/format';
import EmptyState from '../components/ui/EmptyState';

export default function SavedJobs() {
  const savedIds = useStore((s) => s.savedJobIds);
  const jobs = useStore((s) => s.jobs);
  const toggleSaved = useStore((s) => s.toggleSaved);
  const pushToast = useStore((s) => s.pushToast);
  const saved = jobs.filter((j) => savedIds.includes(j.id));

  return (
    <main className="pt-24 pb-12 px-6 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold font-headline tracking-tight mb-1">Saved Jobs</h1>
        <p className="text-ink/60">{saved.length} role{saved.length !== 1 && 's'} bookmarked for later.</p>
      </header>
      {saved.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Nothing saved yet"
          description="Save jobs while browsing to come back to them later."
          action={<Link to="/" className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm">Browse jobs</Link>}
        />
      ) : (
        <div className="space-y-3">
          {saved.map((job) => (
            <div key={job.id} className="flex items-center gap-4 bg-white p-5 rounded-xl border border-ink/10 group">
              <img src={job.companyLogo} alt="" className="w-12 h-12 rounded-lg" />
              <Link to={`/job/${job.id}`} className="flex-1 min-w-0">
                <p className="font-bold font-headline truncate">{job.title}</p>
                <p className="text-sm text-ink/60">{job.company} · {job.location}</p>
                <p className="text-xs text-ink/40 font-bold">{formatSalary(job)} · Apply by {formatDate(job.deadline)}</p>
              </Link>
              <button onClick={() => { toggleSaved(job.id); pushToast({ message: 'Removed from saved' }); }} className="p-2 text-ink/40 hover:text-red-600">
                <X size={16} />
              </button>
              <Link to={`/job/${job.id}`} className="px-4 py-2 bg-ink text-paper rounded-lg text-sm font-bold">Apply</Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
