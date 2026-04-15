import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Calendar, FileText, Sparkles, Trash2, MessageSquare } from 'lucide-react';
import { useStore } from '../store/useStore';
import { APP_STATUS_LABELS } from '../data/seed';
import { formatDate, relativeTime } from '../lib/format';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = useStore((s) => s.applications.find((a) => a.id === id));
  const job = useStore((s) => app ? s.jobs.find((j) => j.id === app.jobId) : null);
  const withdraw = useStore((s) => s.withdrawApplication);
  const pushToast = useStore((s) => s.pushToast);
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!app || !job) {
    return (
      <main className="pt-32 text-center">
        <h1 className="text-2xl font-bold">Application not found</h1>
        <Link to="/applications" className="text-ink font-bold mt-4 inline-block">Back</Link>
      </main>
    );
  }
  const status = APP_STATUS_LABELS[app.status] || APP_STATUS_LABELS.submitted;

  return (
    <main className="pt-24 pb-16 px-6 max-w-5xl mx-auto">
      <Link to="/applications" className="inline-flex items-center gap-1 text-ink/60 hover:text-ink mb-6 text-sm font-medium">
        <ArrowLeft size={16} /> Back to applications
      </Link>

      <header className="bg-white rounded-xl border border-ink/10 p-6 md:p-8 mb-6 flex flex-col md:flex-row md:items-center gap-5">
        <img src={job.companyLogo} alt="" className="w-16 h-16 rounded-xl shrink-0" />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <Badge variant={status.color}>{status.label}</Badge>
            {app.aiScore && <Badge variant="tertiary">AI {app.aiScore}/100</Badge>}
          </div>
          <h1 className="text-2xl md:text-3xl font-black font-headline">{job.title}</h1>
          <p className="text-ink/60">{job.company} · {job.location}</p>
        </div>
        <div className="flex gap-2">
          <Link to={`/job/${job.id}`} className="px-4 py-2 rounded-lg border border-ink/10 text-sm font-bold text-ink hover:bg-white">View Job</Link>
          <button onClick={() => setConfirmOpen(true)} className="px-4 py-2 rounded-lg border border-ink/10 text-sm font-bold text-red-600 hover:bg-red-100 flex items-center gap-1">
            <Trash2 size={14} /> Withdraw
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-xl border border-ink/10 p-6">
            <h2 className="font-headline font-bold text-lg mb-4">Timeline</h2>
            <div className="space-y-4 relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white" />
              {app.timeline?.map((t, i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute left-0 top-1 w-6 h-6 bg-white border-2 border-accent rounded-full flex items-center justify-center z-10">
                    <Check size={12} className="text-ink" />
                  </div>
                  <p className="font-bold text-sm text-ink">{t.event}</p>
                  <p className="text-xs text-ink/40">{formatDate(t.date)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-xl border border-ink/10 p-6">
            <h2 className="font-headline font-bold text-lg mb-2 flex items-center gap-2"><MessageSquare size={18} /> Messages from recruiter</h2>
            <div className="p-4 rounded-lg bg-paper text-sm text-ink/60">
              {app.status === 'interview'
                ? "Hi! We're excited to move forward. I've proposed a few times for your interview — please pick what works."
                : app.status === 'final'
                ? "Thanks for the great conversations. Hiring manager will loop back by Friday."
                : "No messages yet. You'll get a notification when the recruiter reaches out."}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="bg-white rounded-xl border border-ink/10 p-6">
            <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-ink/60 mb-4">Summary</h3>
            <SummaryRow label="Applied" value={relativeTime(app.appliedAt)} />
            <SummaryRow label="Last update" value={relativeTime(app.lastUpdate)} />
            <SummaryRow label="Step" value={`${app.step} / ${app.totalSteps}`} />
            {app.aiScore && <SummaryRow label="AI Score" value={`${app.aiScore}/100`} />}
          </div>

          {app.coverLetter && (
            <div className="bg-white rounded-xl border border-ink/10 p-6">
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-ink/60 mb-2 flex items-center gap-2"><FileText size={14} /> Your cover letter</h3>
              <p className="text-sm text-ink/60 whitespace-pre-line">{app.coverLetter}</p>
            </div>
          )}

          <div className="bg-gradient-to-br from-violet to-accent text-white rounded-xl p-6">
            <Sparkles size={20} className="mb-2" />
            <h3 className="font-headline font-bold text-lg mb-1">Prep for your next step</h3>
            <p className="text-sm opacity-90 mb-4">Get tailored questions and talking points based on the job description.</p>
            <button className="bg-white text-ink px-4 py-2 rounded-lg font-bold text-sm">Generate Prep Pack</button>
          </div>
        </aside>
      </div>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Withdraw application?" size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setConfirmOpen(false)} className="px-4 py-2 text-sm font-bold text-ink/60">Cancel</button>
            <button onClick={() => { withdraw(app.id); pushToast({ variant: 'info', message: 'Application withdrawn' }); navigate('/applications'); }}
              className="px-5 py-2 bg-red-500 text-white rounded-lg text-sm font-bold">Withdraw</button>
          </div>
        }
      >
        <p className="text-sm text-ink/60">This removes your application from {job.company}'s pipeline. You can reapply later if the role is still open.</p>
      </Modal>
    </main>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between py-2 border-b border-ink/10 last:border-b-0">
      <span className="text-xs font-bold text-ink/40 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-medium text-ink">{value}</span>
    </div>
  );
}
