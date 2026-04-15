import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function TalentPool() {
  const candidates = useStore((s) => s.candidates);
  const [search, setSearch] = useState('');
  const [blind, setBlind] = useState(false);
  const filtered = candidates.filter((c) => (blind ? c.blindId : c.name).toLowerCase().includes(search.toLowerCase()) || c.skills.join(' ').toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 md:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold font-headline">Talent Pool</h1>
        <p className="text-sm text-ink/60">Previously sourced candidates across all jobs.</p>
      </header>

      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="flex-1 min-w-[260px] flex items-center gap-2 bg-white border border-ink/10 rounded-lg px-3">
          <Search size={16} className="text-ink/40" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or skill..." className="flex-1 bg-transparent py-2 outline-none text-sm" />
        </div>
        <button onClick={() => setBlind((v) => !v)} className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${blind ? 'bg-violet text-white' : 'border border-ink/10 text-ink/60 bg-white'}`}>
          {blind ? <EyeOff size={14} /> : <Eye size={14} />} Blind {blind ? 'ON' : 'OFF'}
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-ink/10 text-sm font-bold flex items-center gap-2"><Filter size={14} /> Filters</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((c) => (
          <Link key={c.id} to={`/recruiter/candidates/${c.id}`} className="bg-white p-4 rounded-xl border border-ink/10 hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-3">
              {blind ? (
                <div className="w-10 h-10 rounded-full bg-violet/10 text-violet grid place-items-center font-black text-[10px]">BL</div>
              ) : (
                <img src={c.avatar} alt="" className="w-10 h-10 rounded-full" />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate">{blind ? c.blindId : c.name}</p>
                <p className="text-xs text-ink/40 truncate">{c.experience} yrs · AI {c.aiScore}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {c.skills.slice(0, 4).map((s) => <span key={s} className="px-2 py-0.5 bg-white text-[10px] font-bold rounded">{s}</span>)}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
