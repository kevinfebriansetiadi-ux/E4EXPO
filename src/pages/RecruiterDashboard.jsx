import React from 'react';
import { TrendingUp, Zap, BadgeCheck, Palette, Terminal, Brain, Filter, Download, Edit2, Search, Bell } from 'lucide-react';

export default function RecruiterDashboard() {
  return (
    <div className="p-8 space-y-10">
      {/* Hero Greeting & Bento Summary */}
      <section>
        <h2 className="text-3xl font-black font-headline text-on-surface tracking-tight mb-2">Welcome back, Sarah</h2>
        <p className="text-slate-500 font-medium">You have 4 active roles and 12 new applicants to review today.</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          {/* Bento Cell 1: Jobs Stats */}
          <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-primary to-primary-container p-6 rounded-xl text-white shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold font-headline mb-1">Active Pipeline</h3>
              <p className="text-blue-100 text-sm">Managing across all high-priority departments</p>
            </div>
            <div className="flex items-end justify-between mt-8">
              <div className="flex gap-4">
                <div>
                  <span className="text-4xl font-black block">142</span>
                  <span className="text-xs uppercase tracking-widest text-blue-100">Total Talent</span>
                </div>
                <div className="border-l border-white/20 pl-4">
                  <span className="text-4xl font-black block">28</span>
                  <span className="text-xs uppercase tracking-widest text-blue-100">In Screening</span>
                </div>
              </div>
              <TrendingUp size={48} className="opacity-20" />
            </div>
          </div>
          {/* Bento Cell 2: Quick Insight */}
          <div className="bg-surface-container-lowest p-6 rounded-xl ghost-border flex flex-col justify-between">
            <div className="bg-secondary/10 text-secondary w-10 h-10 rounded-lg flex items-center justify-center">
              <Zap size={20} className="fill-current" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-tighter">Avg. Match Score</h4>
              <p className="text-3xl font-black font-headline mt-1 text-on-surface">84%</p>
              <p className="text-xs text-secondary font-bold mt-1">+4% from last week</p>
            </div>
          </div>
          {/* Bento Cell 3: Action Required */}
          <div className="bg-surface-container-lowest p-6 rounded-xl ghost-border flex flex-col justify-between">
            <div className="bg-tertiary/10 text-tertiary w-10 h-10 rounded-lg flex items-center justify-center">
              <BadgeCheck size={20} className="fill-current" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-tighter">Pending Offers</h4>
              <p className="text-3xl font-black font-headline mt-1 text-on-surface">3</p>
              <p className="text-xs text-slate-400 mt-1">Awaiting candidate signature</p>
            </div>
          </div>
        </div>
      </section>

      {/* Active Job Postings */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-xl font-extrabold font-headline text-on-surface">Active Job Postings</h3>
          <button className="text-primary text-sm font-bold hover:underline">View All Postings</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Job Card 1 */}
          <div className="bg-surface-container-lowest p-5 rounded-xl transition-all hover:translate-y-[-4px] cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                <Palette size={20} className="text-slate-600 group-hover:text-blue-600" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold px-2 py-1 bg-secondary-container text-on-secondary-container rounded-full">Active</span>
              </div>
            </div>
            <h4 className="text-lg font-bold font-headline mb-1 text-on-surface">Senior Product Designer</h4>
            <p className="text-sm text-slate-500 mb-6">Design • San Francisco, CA</p>
            <div className="flex items-center gap-6 border-t border-slate-100 pt-4">
              <div>
                <p className="text-2xl font-black text-on-surface">48</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Applicants</p>
              </div>
              <div>
                <p className="text-2xl font-black text-tertiary">12</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Screening</p>
              </div>
            </div>
          </div>
          {/* Job Card 2 */}
          <div className="bg-surface-container-lowest p-5 rounded-xl transition-all hover:translate-y-[-4px] cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                <Terminal size={20} className="text-slate-600 group-hover:text-blue-600" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold px-2 py-1 bg-secondary-container text-on-secondary-container rounded-full">Active</span>
              </div>
            </div>
            <h4 className="text-lg font-bold font-headline mb-1 text-on-surface">Lead Backend Engineer</h4>
            <p className="text-sm text-slate-500 mb-6">Engineering • Remote (Global)</p>
            <div className="flex items-center gap-6 border-t border-slate-100 pt-4">
              <div>
                <p className="text-2xl font-black text-on-surface">82</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Applicants</p>
              </div>
              <div>
                <p className="text-2xl font-black text-tertiary">6</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Screening</p>
              </div>
            </div>
          </div>
          {/* Job Card 3 */}
          <div className="bg-surface-container-lowest p-5 rounded-xl transition-all hover:translate-y-[-4px] cursor-pointer group border-l-4 border-tertiary">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                <Brain size={20} className="text-slate-600 group-hover:text-blue-600" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold px-2 py-1 bg-primary text-white rounded-full">High Priority</span>
              </div>
            </div>
            <h4 className="text-lg font-bold font-headline mb-1 text-on-surface">AI Research Scientist</h4>
            <p className="text-sm text-slate-500 mb-6">Research • New York, NY</p>
            <div className="flex items-center gap-6 border-t border-slate-100 pt-4">
              <div>
                <p className="text-2xl font-black text-on-surface">12</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Applicants</p>
              </div>
              <div>
                <p className="text-2xl font-black text-tertiary">10</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Screening</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* View Applicants Section */}
      <section className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm ghost-border">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-xl font-extrabold font-headline text-on-surface">Top Ranked Candidates</h3>
            <p className="text-sm text-slate-500 font-medium">Auto-sorted by AI Relevancy Score for "Lead Backend Engineer"</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg text-sm font-bold transition-all hover:bg-surface-container-high text-on-surface">
              <Filter size={14} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg text-sm font-bold transition-all hover:bg-surface-container-high text-on-surface">
              <Download size={14} />
              Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Candidate Name</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Relevancy Score</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Core Skills</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* Table Row 1 */}
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img alt="Candidate 1 Avatar" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1dnsORVpNtLW3KHdF_3Z6MgNAOr0PgsxVxTDBy9a8wRt5hQr29I-55QIPQWb-23wr3z6YPcx_y9YD-jJmh9CBWFDpACCu6irjYiNYC-j68L0hV97L2xtsWjroQ7vQU07OV3ml9kIr3YUHdntN6_w8Q5aLrMDvFWvHzoqNyk2Uhx5ADVhS5oKDH1SUum76QrnhwRH67u90hj5h2xXqt_JAaO9APQ1I4C1KS3LVYMEF-HV6knz60NAprca2wLz-cO2rEJ8JT6W4hqq4" />
                    <div>
                      <p className="font-bold text-sm text-on-surface">Marcus Thorne</p>
                      <p className="text-xs text-slate-400">marcus.t@cloud-scale.io</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary w-[98%]"></div>
                    </div>
                    <span className="text-sm font-black text-secondary">98</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">Go</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">Kubernetes</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">Redis</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-[11px] font-black uppercase tracking-tight rounded bg-tertiary-fixed text-on-tertiary-fixed-variant">Interviewing</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-primary font-bold text-xs hover:underline">View CV</button>
                    <button className="bg-surface-container-high p-1.5 rounded-lg text-slate-700 hover:text-primary transition-colors">
                      <Edit2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
              {/* Table Row 2 */}
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img alt="Candidate 2 Avatar" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS-y9iVBvJKxWOgMa25YnRtL1vdAM-KCS6GarnrIj0llz5R4nFDOdo7awmrvqQCCyKVpQF7Uvz6qRParQfMYLmdMSvU6JaBdRSgKV65rflMNa4kQfBi7Yd6M263gIZfnpNahU4dIESXz2Nspiuuzg1s_F46Yi1eDaxLfZqI-4RQBWXuxEmeQbOdhjY39jsicgu3ixgn2-E99gUa9FMCplQEHd7gDfR71SmoywpJGJOA_rgx8XBZfOyQKRAplRfH2cCIIWFpWyK2m9i" />
                    <div>
                      <p className="font-bold text-sm text-on-surface">Elena Rodriguez</p>
                      <p className="text-xs text-slate-400">e.rodriguez@tech-corp.com</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary w-[92%]"></div>
                    </div>
                    <span className="text-sm font-black text-secondary">92</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">Python</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">AWS</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">FastAPI</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-[11px] font-black uppercase tracking-tight rounded bg-secondary-fixed text-on-secondary-fixed-variant">Screening</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-primary font-bold text-xs hover:underline">View CV</button>
                    <button className="bg-surface-container-high p-1.5 rounded-lg text-slate-700 hover:text-primary transition-colors">
                      <Edit2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
              {/* Table Row 3 */}
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img alt="Candidate 3 Avatar" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN33DMSzDt5YL1U3kwBfDDthoO64YFBV1ufOsCxCn1GrDJqP70tRT1ZxR1_CjZzo-AhZ1f4eZV1RvuwUFSjbRjdTcdEaVDBHmar0atDOF7q1YvrPvfEGoFBS6k7Xj67V63cDTpYvBQ_ZUlZ2BOSsihY_X00tFdJ0VSn9rZZlQMfQhYw7xWOxHrcWEVDSzE44-7MFe2W6umYJRCpku83W2u_cUPHGNhLtTHcIhEpFiFGVgsZoeVZVbcT6UcPTwhTLM05KrDrciSCvDM" />
                    <div>
                      <p className="font-bold text-sm text-on-surface">Jordan Smith</p>
                      <p className="text-xs text-slate-400">jordan.smith.eng@gmail.com</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary w-[89%]"></div>
                    </div>
                    <span className="text-sm font-black text-secondary">89</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">Java</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">PostgreSQL</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">Docker</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-[11px] font-black uppercase tracking-tight rounded bg-surface-container text-on-surface-variant">New</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-primary font-bold text-xs hover:underline">View CV</button>
                    <button className="bg-surface-container-high p-1.5 rounded-lg text-slate-700 hover:text-primary transition-colors">
                      <Edit2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
