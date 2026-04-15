import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Zap, BadgeCheck, Plus, ArrowRight, Users, Briefcase } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function RecruiterDashboard() {
  const jobs = useStore((s) => s.jobs);
  const candidates = useStore((s) => s.candidates);
  const user = useStore((s) => s.user);

  const stats = useMemo(() => ({
    totalTalent: candidates.length,
    inScreening: candidates.filter((c) => c.stage === 'screening').length,
    pendingOffers: candidates.filter((c) => c.stage === 'offer').length,
    avgScore: Math.round(candidates.reduce((a, c) => a + c.aiScore, 0) / (candidates.length || 1))
  }), [candidates]);

  const topCandidates = [...candidates].sort((a, b) => b.aiScore - a.aiScore).slice(0, 5);

  return (
    <div className="p-6 md:p-8 space-y-8">
      <section>
        <h2 className="text-3xl font-black font-headline tracking-tight mb-1">Welcome back, {user?.name?.split(' ')[0] || 'Sarah'}</h2>
        <p className="text-ink/60 font-medium">{stats.inScreening} candidates in screening across {jobs.length} active roles.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-6">
          <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-accent to-lime p-6 rounded-xl text-white shadow-xl">
            <h3 className="text-lg font-bold font-headline mb-1">Active Pipeline</h3>
            <p className="text-accent-soft text-sm mb-6">Candidates being evaluated right now</p>
            <div className="flex items-end justify-between">
              <div className="flex gap-6">
                <div>
                  <span className="text-4xl font-black block">{stats.totalTalent}</span>
                  <span className="text-xs uppercase tracking-widest text-accent-soft">Total</span>
                </div>
                <div className="border-l border-white/20 pl-6">
                  <span className="text-4xl font-black block">{stats.inScreening}</span>
                  <span className="text-xs uppercase tracking-widest text-accent-soft">Screening</span>
                </div>
              </div>
              <TrendingUp size={40} className="opacity-20" />
            </div>
          </div>
          <KPICard icon={Zap} color="lime" label="Avg Match" value={`${stats.avgScore}%`} delta="+4% vs last week" />
          <KPICard icon={BadgeCheck} color="violet" label="Pending Offers" value={stats.pendingOffers} delta="Awaiting signature" />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-extrabold font-headline">Active Job Postings</h3>
          <Link to="/recruiter/jobs" className="text-ink text-sm font-bold hover:underline flex items-center gap-1">View all <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {jobs.slice(0, 3).map((job) => (
            <Link key={job.id} to={`/recruiter/jobs/${job.id}/edit`} className="bg-white border border-ink/10 p-5 rounded-xl transition-all hover:translate-y-[-2px] hover:shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div className="bg-ink/5 p-2 rounded-lg"><Briefcase size={18} className="text-ink" /></div>
                {job.highPriority && <span className="text-xs font-bold px-2 py-1 bg-ink text-white rounded-full">High Priority</span>}
              </div>
              <h4 className="font-bold font-headline mb-1">{job.title}</h4>
              <p className="text-sm text-ink/60 mb-4">{job.field} · {job.location}</p>
              <div className="flex items-center gap-6 pt-4 border-t border-ink/10">
                <div><p className="text-2xl font-black">{job.applicantCount}</p><p className="text-[10px] text-ink/40 font-bold uppercase">Applicants</p></div>
                <div><p className="text-2xl font-black text-violet">{candidates.filter((c) => c.jobId === job.id && c.stage === 'screening').length}</p><p className="text-[10px] text-ink/40 font-bold uppercase">Screening</p></div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl overflow-hidden border border-ink/10">
        <div className="p-6 border-b border-ink/10 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h3 className="text-xl font-extrabold font-headline">Top Ranked Candidates</h3>
            <p className="text-sm text-ink/60">Auto-sorted by AI Relevancy Score across all roles.</p>
          </div>
          <Link to="/recruiter/pipeline" className="px-4 py-2 bg-ink text-paper rounded-lg text-sm font-bold">Open Pipeline</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-paper">
              <tr>
                <Th>Candidate</Th>
                <Th>Relevancy</Th>
                <Th>Skills</Th>
                <Th>Stage</Th>
                <Th></Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {topCandidates.map((c) => (
                <tr key={c.id} className="hover:bg-paper">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} alt="" className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="font-bold text-sm">{c.name}</p>
                        <p className="text-xs text-ink/40">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-white rounded-full overflow-hidden">
                        <div className="h-full bg-lime" style={{ width: `${c.aiScore}%` }} />
                      </div>
                      <span className="text-sm font-black text-ink">{c.aiScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {c.skills.slice(0, 3).map((s) => <span key={s} className="px-2 py-0.5 bg-white text-[10px] font-bold rounded">{s}</span>)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-[11px] font-black uppercase tracking-tight rounded bg-violet text-white">{c.stage}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link to={`/recruiter/candidates/${c.id}`} className="text-ink font-bold text-xs hover:underline">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const KPI_COLORS = {
  lime:   { tile: 'bg-lime/40 text-ink',   delta: 'text-ink/70' },
  violet: { tile: 'bg-violet/10 text-violet', delta: 'text-violet' },
  accent: { tile: 'bg-accent-soft text-accent', delta: 'text-accent' },
  ink:    { tile: 'bg-ink/10 text-ink',    delta: 'text-ink/70' },
};

function KPICard({ icon: Icon, color, label, value, delta }) {
  const c = KPI_COLORS[color] || KPI_COLORS.ink;
  return (
    <div className="bg-white rounded-xl border border-ink/10 p-5 tilt-card">
      <div className={`w-10 h-10 rounded-lg ${c.tile} grid place-items-center mb-4`}><Icon size={18} /></div>
      <p className="text-xs font-bold text-ink/40 uppercase tracking-wider">{label}</p>
      <p className="text-3xl font-black font-headline mt-1">{value}</p>
      <p className={`text-xs font-bold mt-1 ${c.delta}`}>{delta}</p>
    </div>
  );
}
function Th({ children }) { return <th className="px-6 py-3 text-left text-[10px] font-black text-ink/40 uppercase tracking-widest">{children}</th>; }
