import React from 'react';
import { BarChart3, TrendingUp, Users, Target, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';
import { useStore } from '../../store/useStore';

const applicationsByWeek = [
  { week: 'W1', apps: 42 }, { week: 'W2', apps: 58 }, { week: 'W3', apps: 71 },
  { week: 'W4', apps: 94 }, { week: 'W5', apps: 82 }, { week: 'W6', apps: 108 }
];

const funnel = [
  { stage: 'Applied', count: 455 },
  { stage: 'Screening', count: 210 },
  { stage: 'Interview', count: 72 },
  { stage: 'Offer', count: 18 },
  { stage: 'Hired', count: 8 }
];

const sourceData = [
  { name: 'Direct', value: 38 },
  { name: 'LinkedIn', value: 24 },
  { name: 'Referral', value: 18 },
  { name: 'Campus', value: 12 },
  { name: 'Other', value: 8 }
];
const COLORS = ['#0040a1', '#5400cc', '#1b6d24', '#ff5b2e', '#c3c6d6'];

export default function Analytics() {
  const jobs = useStore((s) => s.jobs);
  const candidates = useStore((s) => s.candidates);
  const avgScore = Math.round(candidates.reduce((a, c) => a + c.aiScore, 0) / candidates.length);

  return (
    <div className="p-6 md:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold font-headline">Analytics</h1>
        <p className="text-sm text-ink/60">Hiring funnel performance over the last 6 weeks.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPI icon={Users} label="Total Applicants" value={455} delta="+12%" />
        <KPI icon={Target} label="Conversion" value="3.5%" delta="+0.4%" />
        <KPI icon={TrendingUp} label="Time to Hire" value="21d" delta="-3d" trendDown />
        <KPI icon={Zap} label="Avg AI Score" value={avgScore} delta="+2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card title="Applications by week">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={applicationsByWeek}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e1e7" />
              <XAxis dataKey="week" stroke="#737785" fontSize={12} />
              <YAxis stroke="#737785" fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="apps" stroke="#0040a1" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Hiring funnel">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={funnel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e1e7" />
              <XAxis type="number" stroke="#737785" fontSize={12} />
              <YAxis type="category" dataKey="stage" stroke="#737785" fontSize={12} width={80} />
              <Tooltip />
              <Bar dataKey="count" fill="#5400cc" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="Application source">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={sourceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                {sourceData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Top performing jobs" className="lg:col-span-2">
          <div className="space-y-3">
            {jobs.slice(0, 5).map((j, i) => (
              <div key={j.id} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-ink/5 text-ink grid place-items-center text-xs font-black">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{j.title}</p>
                  <p className="text-xs text-ink/40">{j.applicantCount} applicants</p>
                </div>
                <div className="w-32 h-2 bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-lime" style={{ width: `${(j.applicantCount / 150) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function KPI({ icon: Icon, label, value, delta, trendDown }) {
  return (
    <div className="bg-white rounded-xl border border-ink/10 p-5">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-ink" />
        <p className="text-xs font-bold text-ink/40 uppercase tracking-wider">{label}</p>
      </div>
      <p className="text-3xl font-black font-headline">{value}</p>
      <p className={`text-xs font-bold mt-1 ${trendDown ? 'text-ink' : 'text-ink'}`}>{delta}</p>
    </div>
  );
}
function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-ink/10 p-5 ${className}`}>
      <h3 className="font-headline font-bold mb-4">{title}</h3>
      {children}
    </div>
  );
}
