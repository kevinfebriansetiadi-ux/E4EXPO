import React from 'react';
import { ArrowLeft, CheckCircle, Heart, Plane, Laptop, TrendingUp, Zap, BadgeCheck, Group, Sparkles, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function JobDetail() {
  return (
    <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
      {/* Breadcrumb & Back Action */}
      <div className="mb-8 flex items-center gap-2 text-on-surface-variant">
        <Link to="/" className="flex items-center gap-1 hover:text-primary transition-colors">
          <ArrowLeft size={18} />
          <span className="font-label font-medium">Back to Jobs</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Job Details Content */}
        <div className="lg:col-span-8 space-y-12">
          {/* Hero Section: Editorial Header */}
          <header className="relative overflow-hidden rounded-xl p-8 md:p-12 hero-gradient text-white">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center overflow-hidden ghost-border">
                  <img alt="Tech Startup Logo" className="w-12 h-12 object-contain" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsFFeOOWq1SctQOJ3lmmSdSSYGYSk878G9zkUugs7d4LyG5jYlKi3xwmp-TSP-UUQtcVr_CTc56nYsMmq7Be0gUy2JHYuwWd2RVxVfxvwAybNkvBY2rkq3Z7uzom475yyzFskIK4ALMpAQvcFQY2cb8Yckh9O-4gGGDeK4l0X1CoN_QT4yyuw4a3URuok1d5QdPxbD1OclzyHLTFFFArT8XGBx3YYiq9menkhm-h-66TBq9S1Top1RgU0L-im_Aby1pM8-79XpuGZA" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tight leading-tight">Software Engineer</h1>
                  <p className="text-lg opacity-90 font-medium">Luminary Tech Solutions • Remote, US</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm ghost-border text-sm font-medium">Full-time</span>
                <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm ghost-border text-sm font-medium">$140k – $180k</span>
                <span className="px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-bold">New Post</span>
              </div>
            </div>
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-tertiary rounded-full blur-[100px] opacity-30"></div>
          </header>
          {/* Editorial Content Sections */}
          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-black font-headline tracking-tight mb-4 text-on-surface">The Role</h2>
              <div className="text-on-surface-variant leading-relaxed text-lg font-body space-y-4">
                <p>As a Software Engineer at Luminary Tech Solutions, you will be part of an elite squad redefining how generative AI integrates with enterprise workflows. We are looking for engineers who care deeply about developer experience, performance, and building resilient distributed systems.</p>
                <p>You'll work closely with product and design to craft high-fidelity interfaces and the robust backend services that power them. We value autonomy, curiosity, and the drive to solve complex architectural challenges.</p>
              </div>
            </section>
            <section className="bg-surface-container-low p-8 rounded-xl border-l-4 border-tertiary">
              <h2 className="text-2xl font-black font-headline tracking-tight mb-4 text-on-surface">Key Requirements</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-tertiary mt-0.5" />
                  <span className="text-on-surface-variant font-medium">5+ years of experience with React, TypeScript, and Node.js.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-tertiary mt-0.5" />
                  <span className="text-on-surface-variant font-medium">Deep understanding of AWS infrastructure and serverless paradigms.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-tertiary mt-0.5" />
                  <span className="text-on-surface-variant font-medium">Proven track record of shipping complex features in a fast-paced environment.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-tertiary mt-0.5" />
                  <span className="text-on-surface-variant font-medium">Passion for high-performance UI and fluid user interactions.</span>
                </li>
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-black font-headline tracking-tight mb-4 text-on-surface">Benefits & Growth</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-surface-container-lowest ghost-border hover:bg-white transition-colors">
                  <Heart size={24} className="text-secondary mb-2" />
                  <h4 className="font-bold font-headline mb-1 text-on-surface">Health & Wellness</h4>
                  <p className="text-sm text-on-surface-variant">Premium medical, dental, and vision coverage for you and your dependents.</p>
                </div>
                <div className="p-5 rounded-xl bg-surface-container-lowest ghost-border hover:bg-white transition-colors">
                  <Plane size={24} className="text-secondary mb-2" />
                  <h4 className="font-bold font-headline mb-1 text-on-surface">Flexible Time Off</h4>
                  <p className="text-sm text-on-surface-variant">Unlimited PTO with a mandatory 2-week minimum annual recharge.</p>
                </div>
                <div className="p-5 rounded-xl bg-surface-container-lowest ghost-border hover:bg-white transition-colors">
                  <Laptop size={24} className="text-secondary mb-2" />
                  <h4 className="font-bold font-headline mb-1 text-on-surface">Home Office Stipend</h4>
                  <p className="text-sm text-on-surface-variant">$3,000 yearly budget to build your perfect workspace.</p>
                </div>
                <div className="p-5 rounded-xl bg-surface-container-lowest ghost-border hover:bg-white transition-colors">
                  <TrendingUp size={24} className="text-secondary mb-2" />
                  <h4 className="font-bold font-headline mb-1 text-on-surface">Equity & Growth</h4>
                  <p className="text-sm text-on-surface-variant">Generous equity package and $5,000 annual learning stipend.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
        {/* Right Column: Sidebar Actions & Transparency */}
        <aside className="lg:col-span-4 space-y-6 sticky top-24">
          {/* Quick Apply Card */}
          <div className="p-6 rounded-xl bg-white ambient-shadow border border-surface-container-high relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3">
              <Zap size={64} className="text-tertiary opacity-20 rotate-12 fill-current" />
            </div>
            <h3 className="text-xl font-black font-headline mb-4 text-on-surface">Fast-Track Application</h3>
            <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
              SmartApply will automatically populate your professional summary, skill sets, and work history into this company's ATS.
            </p>
            <div className="space-y-3">
              <button className="w-full py-4 rounded-lg bg-primary text-white font-headline font-extrabold flex items-center justify-center gap-2 hover:bg-primary-container transition-all active:scale-95">
                <Zap size={18} className="fill-current" />
                Apply with 1-Click
              </button>
              <p className="text-[10px] text-center text-slate-400 font-medium uppercase tracking-widest">
                Autofilled from Profile
              </p>
              <div className="pt-4 border-t ghost-border mt-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                  <img alt="User Profile Avatar" className="w-10 h-10 rounded-full border-2 border-white" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT-00oabtzu1Clt9y6zEJB2PR_ikB-JHUMlTlmX_SA398BlwX7kSSAUH5bcc2zhWPibLh_VnjfNGF520BIcd2h-00YuoqlU-w7g5zRseFaDLvHfO6eiQKbCaT_Lvqt1dCKRuAXW_VKlzH6nOZE-Eoc_AgR6r6eapjDshJ_ljVyMqF-27u_wvmot2oVcfdC7Ii5WjycuRTUWw3qMSLxv8syqBUzV4yItuAXV-UuwTDT0vZzHjQlgxEKpTGGbw1msct9CE8hDqdKzM4L" />
                  <div>
                    <p className="text-xs font-bold font-headline text-on-surface">Ready to send</p>
                    <p className="text-[10px] text-on-surface-variant">Profile 98% Complete</p>
                  </div>
                  <BadgeCheck size={18} className="text-secondary ml-auto" />
                </div>
              </div>
            </div>
          </div>
          {/* Transparency Section */}
          <div className="p-6 rounded-xl bg-surface-container-low border border-surface-container">
            <h3 className="text-sm font-black font-headline uppercase tracking-widest text-on-surface-variant mb-6">Live Insights</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                    <Group size={20} />
                  </div>
                  <div>
                    <p className="text-lg font-black font-headline leading-none text-on-surface">32</p>
                    <p className="text-xs text-on-surface-variant font-medium">Total Applicants</p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-surface-container-low"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-400 border-2 border-surface-container-low"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-500 border-2 border-surface-container-low"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <p className="text-xs font-bold font-headline text-on-surface">Screening phase</p>
                  <p className="text-[10px] text-secondary font-bold">Currently Active</p>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-1/3 rounded-full"></div>
                </div>
                <p className="text-[10px] text-on-surface-variant">The hiring team is currently reviewing the first batch of candidates.</p>
              </div>
              <div className="p-4 rounded-lg bg-surface-container-lowest ghost-border flex items-center gap-3">
                <Sparkles size={18} className="text-tertiary fill-current" />
                <p className="text-xs font-medium text-on-surface-variant">Your profile is a <span className="text-tertiary font-bold">High Match</span> for this role's requirements.</p>
              </div>
            </div>
          </div>
          <button className="w-full py-3 rounded-lg ghost-border text-on-surface font-headline font-bold hover:bg-surface-container transition-colors flex items-center justify-center gap-2">
            <Bookmark size={18} />
            Save for later
          </button>
        </aside>
      </div>
    </main>
  );
}
