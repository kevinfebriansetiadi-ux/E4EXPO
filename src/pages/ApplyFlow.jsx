import React, { useState } from 'react';
import { Check, ChevronRight, Upload, Zap, Sparkles, FileText, Loader2 } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { useStore } from '../store/useStore';
import { runAiScoreWithDelay } from '../lib/aiScore';

const STEPS = ['Review', 'Cover Letter', 'Screening', 'AI Score', 'Submit'];

export default function ApplyFlow({ job, onClose, onSuccess }) {
  const profile = useStore((s) => s.profile);
  const addApplication = useStore((s) => s.addApplication);
  const pushToast = useStore((s) => s.pushToast);
  const pushNotification = useStore((s) => s.pushNotification);

  const [step, setStep] = useState(0);
  const [coverLetter, setCoverLetter] = useState('');
  const [screening, setScreening] = useState({ years: '', salary: '', relocate: 'yes', authorized: 'yes' });
  const [scoreProgress, setScoreProgress] = useState({ label: 'Starting...', pct: 0 });
  const [aiScore, setAiScore] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const runScore = async () => {
    setScoreProgress({ label: 'Parsing your CV...', pct: 5 });
    const res = await runAiScoreWithDelay(job, profile, (stage) => setScoreProgress(stage));
    setAiScore(res);
  };

  const next = async () => {
    if (step === 2) {
      setStep(3);
      await runScore();
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const submit = () => {
    setSubmitting(true);
    setTimeout(() => {
      const newApp = {
        jobId: job.id,
        status: 'submitted',
        aiScore: aiScore?.overall || null,
        coverLetter,
        screening,
        totalSteps: 5,
        step: 1,
        timeline: [
          { date: new Date().toISOString().slice(0, 10), event: 'Application submitted', type: 'submitted' },
          ...(aiScore ? [{ date: new Date().toISOString().slice(0, 10), event: `AI scoring complete (${aiScore.overall}/100)`, type: 'screened' }] : [])
        ]
      };
      addApplication(newApp);
      const appId = `app-${Date.now()}`;
      pushToast({ variant: 'success', title: 'Application submitted!', message: `${job.title} at ${job.company}` });
      pushNotification({ type: 'status', title: 'Application received', body: `${job.company} will review shortly.`, jobId: job.id });
      setSubmitting(false);
      onSuccess?.(appId);
    }, 900);
  };

  return (
    <Modal open onClose={onClose} title={`Apply to ${job.title}`} size="lg"
      footer={
        <div className="flex justify-between items-center">
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-ink/60 hover:text-ink">Cancel</button>
          <div className="flex gap-2">
            {step > 0 && step < 3 && (
              <button onClick={() => setStep((s) => s - 1)} className="px-5 py-2 border border-ink/10 rounded-lg text-sm font-bold text-ink hover:bg-white">Back</button>
            )}
            {step < 4 && (
              <button
                onClick={next}
                disabled={step === 3 && !aiScore}
                className="px-6 py-2 bg-ink text-paper rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50"
              >
                {step === 2 ? 'Run AI Scoring' : 'Next'}
                <ChevronRight size={16} />
              </button>
            )}
            {step === 4 && (
              <button onClick={submit} disabled={submitting} className="px-6 py-2 bg-ink text-paper rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-70">
                {submitting ? <><Loader2 size={14} className="animate-spin" /> Submitting...</> : <><Zap size={14} /> Submit Application</>}
              </button>
            )}
          </div>
        </div>
      }
    >
      <div className="flex items-center justify-between mb-6">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${i < step ? 'bg-lime text-white' : i === step ? 'bg-ink text-paper' : 'bg-white text-ink/60'}`}>
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-xs font-bold hidden md:inline ${i === step ? 'text-ink' : 'text-ink/60'}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? 'bg-lime' : 'bg-white'}`} />}
          </React.Fragment>
        ))}
      </div>

      {step === 0 && <StepReview job={job} profile={profile} />}
      {step === 1 && <StepCover coverLetter={coverLetter} setCoverLetter={setCoverLetter} />}
      {step === 2 && <StepScreening screening={screening} setScreening={setScreening} />}
      {step === 3 && <StepScore job={job} profile={profile} progress={scoreProgress} result={aiScore} />}
      {step === 4 && <StepSubmit job={job} profile={profile} coverLetter={coverLetter} aiScore={aiScore} />}
    </Modal>
  );
}

function StepReview({ job, profile }) {
  return (
    <div className="space-y-5">
      <div className="p-5 rounded-xl bg-paper">
        <p className="text-xs font-bold uppercase text-ink/40 mb-2">Applying as</p>
        <div className="flex items-center gap-3">
          <img src={profile.avatar} alt="" className="w-12 h-12 rounded-full" />
          <div>
            <p className="font-bold text-ink">{profile.name}</p>
            <p className="text-sm text-ink/60">{profile.email} · {profile.location}</p>
          </div>
        </div>
      </div>
      <div className="p-5 rounded-xl border border-ink/10 flex items-center gap-3">
        <FileText size={20} className="text-ink" />
        <div className="flex-1">
          <p className="font-bold text-sm">{profile.cvFilename}</p>
          <p className="text-xs text-ink/60">Uploaded {profile.cvUploadedAt}</p>
        </div>
        <button className="text-xs font-bold text-ink hover:underline">Replace</button>
      </div>
      <div className="p-5 rounded-xl border border-ink/10">
        <p className="text-xs font-bold uppercase text-ink/40 mb-3">Top Skills</p>
        <div className="flex flex-wrap gap-2">
          {profile.skills.slice(0, 8).map((s) => (
            <span key={s} className="px-3 py-1 bg-ink text-paper rounded-full text-xs font-bold">{s}</span>
          ))}
        </div>
      </div>
      <p className="text-sm text-ink/60">Review your profile snapshot. You can update details anytime from your Profile page.</p>
    </div>
  );
}

function StepCover({ coverLetter, setCoverLetter }) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-bold text-ink">Cover letter <span className="font-normal text-ink/60">(optional but recommended)</span></label>
      <textarea
        value={coverLetter}
        onChange={(e) => setCoverLetter(e.target.value)}
        rows={10}
        className="w-full bg-paper rounded-lg px-4 py-3 focus:ring-2 focus:ring-ink outline-none font-medium text-sm"
        placeholder="Why are you excited about this role? What makes you a strong fit?"
      />
      <div className="flex items-center justify-between text-xs text-ink/60">
        <span>{coverLetter.length} characters</span>
        <button onClick={() => setCoverLetter('I am excited to bring my design systems expertise and shipping velocity to this role. My recent work at Luminary Digital focused on scaling component libraries across 3 product areas, and I would love to apply that experience here.')}
          className="text-ink font-bold hover:underline flex items-center gap-1">
          <Sparkles size={12} /> Generate with AI
        </button>
      </div>
    </div>
  );
}

function StepScreening({ screening, setScreening }) {
  const update = (k, v) => setScreening((s) => ({ ...s, [k]: v }));
  return (
    <div className="space-y-4">
      <Field label="Years of relevant experience">
        <input type="number" value={screening.years} onChange={(e) => update('years', e.target.value)} className="w-full bg-paper rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-ink" placeholder="e.g., 6" />
      </Field>
      <Field label="Expected compensation (optional)">
        <input value={screening.salary} onChange={(e) => update('salary', e.target.value)} className="w-full bg-paper rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-ink" placeholder="e.g., $180k" />
      </Field>
      <Field label="Willing to relocate?">
        <RadioGroup options={['yes', 'no', 'open']} value={screening.relocate} onChange={(v) => update('relocate', v)} />
      </Field>
      <Field label="Authorized to work in posted location?">
        <RadioGroup options={['yes', 'no', 'need sponsorship']} value={screening.authorized} onChange={(v) => update('authorized', v)} />
      </Field>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-ink/40 uppercase tracking-wider mb-2">{label}</label>
      {children}
    </div>
  );
}
function RadioGroup({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button key={opt} onClick={() => onChange(opt)} className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all ${value === opt ? 'bg-ink text-paper' : 'bg-white text-ink/60 hover:bg-paper'}`}>
          {opt}
        </button>
      ))}
    </div>
  );
}

function StepScore({ progress, result }) {
  if (!result) {
    return (
      <div className="py-8 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-violet/10 flex items-center justify-center mb-4">
          <Sparkles size={32} className="text-violet animate-pulse" />
        </div>
        <h3 className="font-headline font-bold text-lg mb-2">AI is reviewing your application</h3>
        <p className="text-sm text-ink/60 mb-6">{progress.label}</p>
        <div className="w-full max-w-md h-2 bg-white rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-accent to-violet transition-all duration-500" style={{ width: `${progress.pct}%` }} />
        </div>
        <p className="text-xs text-ink/60 mt-3">{progress.pct}%</p>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <div className="text-center py-4">
        <p className="text-xs font-bold uppercase tracking-widest text-ink/60 mb-2">AI Match Score</p>
        <p className="text-6xl font-black font-headline text-ink">{result.overall}</p>
        <p className="text-sm text-ink/60 mt-1">{result.summary}</p>
      </div>
      <div className="space-y-3">
        {Object.entries(result.breakdown).map(([k, v]) => (
          <div key={k}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold capitalize text-ink/60">{k} match</span>
              <span className="text-xs font-black text-ink">{v}%</span>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden">
              <div className="h-full bg-ink rounded-full" style={{ width: `${v}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepSubmit({ job, profile, coverLetter, aiScore }) {
  return (
    <div className="space-y-4">
      <div className="p-5 rounded-xl bg-accent-soft text-ink flex items-center gap-3">
        <Check size={24} />
        <div>
          <p className="font-bold">Ready to submit</p>
          <p className="text-sm opacity-90">Review your summary and submit when ready.</p>
        </div>
      </div>
      <SummaryRow label="Role" value={`${job.title} · ${job.company}`} />
      <SummaryRow label="Candidate" value={`${profile.name} (${profile.email})`} />
      <SummaryRow label="Cover letter" value={coverLetter ? `${coverLetter.slice(0, 80)}${coverLetter.length > 80 ? '...' : ''}` : 'Not included'} />
      {aiScore && <SummaryRow label="AI Score" value={`${aiScore.overall}/100`} />}
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-ink/10">
      <span className="text-xs uppercase font-bold text-ink/40 tracking-wider">{label}</span>
      <span className="text-sm font-medium text-ink text-right max-w-[60%]">{value}</span>
    </div>
  );
}
