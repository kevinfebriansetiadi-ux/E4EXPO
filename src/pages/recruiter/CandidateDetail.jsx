import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Download, MessageSquare, Sparkles, Check, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { KANBAN_STAGES } from '../../data/seed';

const stageHex = (c) => ({ 'ink/40': '#737785', lime: '#d4ff3f', violet: '#6e25f6', accent: '#ff5b2e', 'red-500': '#ef4444' }[c] || '#0a0a12');

export default function CandidateDetail() {
  const { id } = useParams();
  const candidate = useStore((s) => s.candidates.find((c) => c.id === id));
  const job = useStore((s) => candidate ? s.jobs.find((j) => j.id === candidate.jobId) : null);
  const updateStage = useStore((s) => s.updateCandidateStage);
  const updateNotes = useStore((s) => s.updateCandidateNotes);
  const pushToast = useStore((s) => s.pushToast);
  const [blind, setBlind] = useState(true);
  const [notes, setNotes] = useState(candidate?.notes || '');

  if (!candidate || !job) return (
    <div className="p-8 text-center"><p className="font-bold">Candidate not found</p><Link to="/recruiter/pipeline" className="text-ink font-bold">Back</Link></div>
  );

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <Link to="/recruiter/pipeline" className="inline-flex items-center gap-1 text-ink/60 hover:text-ink mb-4 text-sm font-medium">
        <ArrowLeft size={16} /> Back to pipeline
      </Link>

      <header className="bg-white rounded-xl border border-ink/10 p-6 mb-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            {blind ? (
              <div className="w-16 h-16 rounded-xl bg-violet/10 text-violet grid place-items-center font-black text-sm">BLIND</div>
            ) : (
              <img src={candidate.avatar} alt="" className="w-16 h-16 rounded-xl" />
            )}
            <div>
              <h1 className="text-2xl font-black font-headline">{blind ? candidate.blindId : candidate.name}</h1>
              <p className="text-sm text-ink/60">{blind ? '*** (hidden in blind mode)' : candidate.email}</p>
              <p className="text-xs text-ink/40 mt-1">Applied to · <Link to={`/job/${job.id}`} className="text-ink font-bold hover:underline">{job.title}</Link></p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button onClick={() => setBlind((v) => !v)} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold ${blind ? 'bg-violet text-white' : 'border border-ink/10 text-ink/60'}`}>
              {blind ? <Eye size={14} /> : <EyeOff size={14} />} Blind: {blind ? 'ON' : 'OFF'}
            </button>
            <button onClick={() => pushToast({ message: 'CV download would start' })} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-ink/10 text-sm font-bold text-ink">
              <Download size={14} /> CV
            </button>
            <button onClick={() => pushToast({ variant: 'info', message: 'Message thread opened' })} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-ink text-paper text-sm font-bold">
              <MessageSquare size={14} /> Message
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <section className="bg-white rounded-xl border border-ink/10 p-6">
            <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><Sparkles size={18} className="text-violet" /> AI Match Breakdown</h2>
            <div className="flex items-center gap-4 mb-5">
              <div className="text-center">
                <p className="text-5xl font-black font-headline text-ink">{candidate.aiScore}</p>
                <p className="text-[10px] font-bold uppercase text-ink/40 tracking-widest">out of 100</p>
              </div>
              <div className="flex-1 space-y-2">
                {[
                  { label: 'Skills match', value: Math.min(100, candidate.aiScore + 2) },
                  { label: 'Experience', value: Math.min(100, candidate.aiScore - 4) },
                  { label: 'Culture signal', value: Math.min(100, candidate.aiScore - 8) },
                  { label: 'Communication', value: Math.min(100, candidate.aiScore + 5) }
                ].map((b) => (
                  <div key={b.label}>
                    <div className="flex justify-between text-xs">
                      <span className="text-ink/60 font-bold">{b.label}</span>
                      <span className="text-ink font-black">{b.value}%</span>
                    </div>
                    <div className="h-1.5 bg-white rounded-full">
                      <div className="h-full bg-ink rounded-full" style={{ width: `${b.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl border border-ink/10 p-6">
            <h2 className="font-headline font-bold text-lg mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((s) => (
                <span key={s} className="px-3 py-1.5 bg-white text-sm font-bold rounded-full">{s}</span>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-xl border border-ink/10 p-6">
            <h2 className="font-headline font-bold text-lg mb-3 flex items-center gap-2"><MessageSquare size={18} /> Private Notes</h2>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={() => { updateNotes(candidate.id, notes); pushToast({ message: 'Notes saved' }); }}
              className="w-full bg-paper rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink"
              placeholder="Notes visible to your team only..."
            />
          </section>
        </div>

        <aside className="space-y-4">
          <div className="bg-white rounded-xl border border-ink/10 p-5">
            <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-ink/60 mb-3">Move to stage</h3>
            <div className="space-y-2">
              {KANBAN_STAGES.map((s) => (
                <button
                  key={s.key}
                  onClick={() => { updateStage(candidate.id, s.key); pushToast({ variant: 'success', message: `Moved to ${s.label}` }); }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-bold transition-all ${candidate.stage === s.key ? 'bg-ink text-paper' : 'bg-paper hover:bg-white'}`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: stageHex(s.color) }} />
                    {s.label}
                  </span>
                  {candidate.stage === s.key && <Check size={14} />}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-accent to-violet text-white rounded-xl p-5">
            <Sparkles size={20} className="mb-2" />
            <h3 className="font-headline font-bold text-lg mb-1">Draft interview questions</h3>
            <p className="text-sm opacity-90 mb-3">Generate tailored questions based on the role + this candidate's background.</p>
            <button className="w-full bg-white text-ink py-2 rounded-lg font-bold text-sm">Generate Questions</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
