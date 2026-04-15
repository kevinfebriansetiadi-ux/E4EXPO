import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MoreHorizontal, Filter, Search, ChevronDown, Eye } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { KANBAN_STAGES } from '../../data/seed';

const stageHex = (c) => ({ 'ink/40': '#737785', lime: '#d4ff3f', violet: '#6e25f6', accent: '#ff5b2e', 'red-500': '#ef4444' }[c] || '#0a0a12');

export default function Pipeline() {
  const candidates = useStore((s) => s.candidates);
  const jobs = useStore((s) => s.jobs);
  const updateStage = useStore((s) => s.updateCandidateStage);
  const pushToast = useStore((s) => s.pushToast);
  const [jobFilter, setJobFilter] = useState('job-5');
  const [blindMode, setBlindMode] = useState(true);
  const [search, setSearch] = useState('');
  const [dragId, setDragId] = useState(null);

  const filtered = useMemo(() => {
    let list = candidates.filter((c) => c.jobId === jobFilter);
    if (search) list = list.filter((c) => (blindMode ? c.blindId : c.name).toLowerCase().includes(search.toLowerCase()) || c.skills.join(' ').toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [candidates, jobFilter, blindMode, search]);

  const byStage = useMemo(() => {
    const g = {};
    KANBAN_STAGES.forEach((s) => { g[s.key] = []; });
    filtered.forEach((c) => { (g[c.stage] || (g[c.stage] = [])).push(c); });
    return g;
  }, [filtered]);

  const onDrop = (stage) => (e) => {
    e.preventDefault();
    if (dragId) {
      updateStage(dragId, stage);
      pushToast({ variant: 'success', message: `Moved to ${stage}` });
      setDragId(null);
    }
  };

  return (
    <div className="p-6 md:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold font-headline text-ink mb-1">Candidate Pipeline</h1>
        <p className="text-sm text-ink/60">Drag candidates between stages. Blind mode hides identifying details for fair review.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-3 items-start md:items-center mb-6 bg-white rounded-xl border border-ink/10 p-4">
        <div className="flex-1 flex items-center gap-2 bg-paper rounded-lg px-3">
          <Search size={16} className="text-ink/40" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search candidates, skills..." className="flex-1 bg-transparent py-2 text-sm outline-none" />
        </div>
        <div className="relative">
          <select value={jobFilter} onChange={(e) => setJobFilter(e.target.value)} className="appearance-none bg-paper rounded-lg px-4 py-2 pr-8 text-sm font-medium outline-none cursor-pointer">
            {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-ink/40" />
        </div>
        <button onClick={() => setBlindMode((v) => !v)} className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${blindMode ? 'bg-violet text-white' : 'bg-white text-ink/60'}`}>
          <Eye size={14} /> Blind Mode {blindMode ? 'ON' : 'OFF'}
        </button>
        <button className="px-4 py-2 rounded-lg text-sm font-bold bg-white text-ink flex items-center gap-2">
          <Filter size={14} /> More filters
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
        {KANBAN_STAGES.map((stage) => (
          <div
            key={stage.key}
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop(stage.key)}
            className="min-w-[280px] w-[280px] bg-paper rounded-xl p-3"
          >
            <div className="flex items-center justify-between px-2 py-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: stageHex(stage.color) }} />
                <h3 className="font-bold text-sm text-ink">{stage.label}</h3>
                <span className="text-xs text-ink/60 bg-white rounded-full px-2 py-0.5">{byStage[stage.key]?.length || 0}</span>
              </div>
            </div>
            <div className="space-y-2 min-h-[100px]">
              {(byStage[stage.key] || []).map((c) => (
                <div
                  key={c.id}
                  draggable
                  onDragStart={() => setDragId(c.id)}
                  className="bg-white p-3 rounded-lg border border-ink/10 cursor-grab active:cursor-grabbing hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {blindMode ? (
                      <div className="w-8 h-8 rounded-full bg-violet/10 text-violet grid place-items-center font-bold text-[10px]">BL</div>
                    ) : (
                      <img src={c.avatar} alt="" className="w-8 h-8 rounded-full" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate">{blindMode ? c.blindId : c.name}</p>
                      <p className="text-xs text-ink/40 truncate">{c.experience} yrs exp</p>
                    </div>
                    <button className="text-ink/40 p-1"><MoreHorizontal size={14} /></button>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <div className="h-1.5 w-20 bg-white rounded-full overflow-hidden">
                        <div className="h-full bg-lime" style={{ width: `${c.aiScore}%` }} />
                      </div>
                      <span className="text-[10px] font-black text-ink">{c.aiScore}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {c.skills.slice(0, 3).map((s) => (
                      <span key={s} className="px-1.5 py-0.5 bg-white text-[9px] font-bold rounded">{s}</span>
                    ))}
                  </div>
                  <Link to={`/recruiter/candidates/${c.id}`} className="mt-2 block text-center text-xs font-bold text-ink py-1 hover:underline">View</Link>
                </div>
              ))}
              {(byStage[stage.key] || []).length === 0 && (
                <div className="text-center text-xs text-ink/40 py-6 border-2 border-dashed border-ink/10 rounded-lg">Drop here</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
