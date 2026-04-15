import React from 'react';
import { Search, MapPin, Briefcase, Users, Zap, ChevronDown, DollarSign, Calendar, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative px-6 py-20 lg:py-32 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-tertiary/5 blur-[120px] rounded-full"></div>
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center space-y-8">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-wider uppercase">
              Integrated System for Campus Committees and Job Application
            </span>
            <h1 className="text-5xl lg:text-7xl font-black font-headline tracking-tight max-w-4xl leading-[1.1] text-on-background">
              “Apply once!  <span className="text-primary">Get matched and ranked instantly!”</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl font-medium">
              One platform for registration, interviews, and selection with AI scoring and blind review for fair and objective selection.
            </p>
            {/* Search & Filter Container */}
            <div className="w-full max-w-4xl mt-12 bg-surface-container-lowest p-2 rounded-xl shadow-xl flex flex-col md:flex-row items-center gap-2 ghost-border">
              <div className="flex-1 flex items-center px-4 w-full">
                <Search size={20} className="text-outline mr-3" />
                <input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline font-medium outline-none" placeholder="Search titles, skills, or committees..." type="text" />
              </div>
              <div className="hidden md:block w-px h-8 bg-outline-variant/30"></div>
              <div className="flex-1 flex items-center px-4 w-full">
                <MapPin size={20} className="text-outline mr-3" />
                <input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline font-medium outline-none" placeholder="Location" type="text" />
              </div>
              <button className="w-full md:w-auto bg-primary text-on-primary px-8 py-4 rounded-lg font-bold shadow-lg shadow-primary/20 hover:bg-primary-container transition-all">
                Find Openings
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Bento Grid */}
      <section className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category 1 */}
          <div className="bg-surface-container-lowest p-8 rounded-xl ghost-border hover:shadow-lg transition-all group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Briefcase size={96} />
            </div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Briefcase size={24} className="text-primary" />
              </div>
              <span className="text-sm font-bold text-primary">2.4k Jobs</span>
            </div>
            <h3 className="text-2xl font-black font-headline mb-2">Corporate Roles</h3>
            <p className="text-on-surface-variant text-sm font-medium">Full-time leadership and executive positions across Fortune 500 companies.</p>
          </div>
          {/* Category 2 */}
          <div className="bg-surface-container-lowest p-8 rounded-xl ghost-border hover:shadow-lg transition-all group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Users size={96} />
            </div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 bg-tertiary/10 rounded-lg">
                <Users size={24} className="text-tertiary" />
              </div>
              <span className="text-sm font-bold text-tertiary">158 Openings</span>
            </div>
            <h3 className="text-2xl font-black font-headline mb-2">Committees</h3>
            <p className="text-on-surface-variant text-sm font-medium">Elite governance, advisory boards, and public service steering committees.</p>
          </div>
          {/* Category 3 */}
          <div className="bg-surface-container-lowest p-8 rounded-xl ghost-border hover:shadow-lg transition-all group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Zap size={96} />
            </div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Zap size={24} className="text-secondary" />
              </div>
              <span className="text-sm font-bold text-secondary">840 Leads</span>
            </div>
            <h3 className="text-2xl font-black font-headline mb-2">Freelance</h3>
            <p className="text-on-surface-variant text-sm font-medium">Strategic consulting engagements and fractional leadership opportunities.</p>
          </div>
        </div>
      </section>

      {/* Main Content (Filters + Listings) */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <h4 className="font-headline font-extrabold text-sm uppercase tracking-widest mb-6">Filters</h4>
              <div className="space-y-6">
                {/* Filter Group */}
                <div>
                  <label className="block text-xs font-bold text-outline mb-3 uppercase tracking-tighter">Experience Level</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-outline-variant group-hover:border-primary transition-colors flex items-center justify-center">
                        <div className="w-3 h-3 bg-primary rounded-sm opacity-0 group-hover:opacity-20"></div>
                      </div>
                      <span className="text-sm font-medium">Executive</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-primary bg-primary flex items-center justify-center">
                        <Check size={12} className="text-on-primary" />
                      </div>
                      <span className="text-sm font-bold text-primary">Senior Management</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-outline-variant flex items-center justify-center"></div>
                      <span className="text-sm font-medium">Director</span>
                    </label>
                  </div>
                </div>
                {/* Filter Group */}
                <div>
                  <label className="block text-xs font-bold text-outline mb-3 uppercase tracking-tighter">Field</label>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary text-on-primary px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer">Technology</span>
                    <span className="bg-surface-container-high text-on-surface-variant px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer hover:bg-surface-variant transition-colors">Finance</span>
                    <span className="bg-surface-container-high text-on-surface-variant px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer hover:bg-surface-variant transition-colors">Governance</span>
                    <span className="bg-surface-container-high text-on-surface-variant px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer hover:bg-surface-variant transition-colors">Legal</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
          {/* Listings */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black font-headline">Featured Openings</h2>
              <div className="flex items-center gap-2 text-sm font-bold text-on-surface-variant">
                <span>Sort by:</span>
                <button className="flex items-center gap-1 text-primary">Latest <ChevronDown size={14} /></button>
              </div>
            </div>
            {/* Job Card 1 */}
            <Link to="/job/1" className="block bg-surface-container-lowest rounded-xl p-6 transition-all hover:translate-x-1 relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <img alt="Company Logo" className="w-14 h-14 rounded-xl object-cover bg-surface-container" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuNyC2Wh2um5m9m7Sjk2uwWc0oJxZldvvqnnEiDEBtwxJirqtzijuvfiu6JhR_Bma52Uy0drNBtOe-9Uq0a_lswOa4_q2qleVIjWI9HYnv8jBuEhNibUTJC53dI2HdeKyLM1Jy2X_LEO92Q6Kqe_RkdgbtQNRKLTlRvnkfbLwNgfUBEZ5re-T3Iu8inZGSeKFw6KQDT34Gj0ILLaiVZxpW_AYf7VFKLzOW3q1Rxb_yna7YE5Odyz-xmmkKhae8ku08wOOulFIfuAI0" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-tertiary/10 text-tertiary text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">AI Insights</span>
                      <h3 className="text-xl font-bold font-headline leading-tight">Chief Technology Officer</h3>
                    </div>
                    <p className="text-sm font-medium text-on-surface-variant">QuantumDynamics • San Francisco (Hybrid)</p>
                    <div className="flex flex-wrap gap-4 pt-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-outline">
                        <DollarSign size={14} />
                        $240k – $310k
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-outline">
                        <Calendar size={14} />
                        Apply by Dec 15
                      </div>
                    </div>
                  </div>
                </div>
                <button className="bg-surface-bright text-primary px-6 py-2.5 rounded-lg font-bold border-2 border-primary/10 hover:bg-primary hover:text-on-primary transition-all">
                  View Details
                </button>
              </div>
            </Link>
            {/* Job Card 2 */}
            <Link to="/job/1" className="block bg-surface-container-lowest rounded-xl p-6 transition-all hover:translate-x-1 relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <img alt="Company Logo" className="w-14 h-14 rounded-xl object-cover bg-surface-container" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjDi8qYz0q9CvKOK4ORpvCngMFDZD4qdWcqPwm8cZ48JAvsua-tcSoKNekKOoEs2eIexjTFJy-RO2uGcPwT11riC-jGR8zpBOi3DUuvUkKmYbOnC6EMG18XE1QgFqYT9MS3FV3svyONhtIDCRH9cURlT7iu78Rve8om7tiB4yzVdtgGG37KkdNjBCVRlmmBm_kaiksdvgQEw_Of26ANRnPTqTiIiBGgxyInYzAy8o77SrFFH2dAn2I5bSualHXAe7_e9LYTz4QAEZx" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-secondary/10 text-secondary text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Committee</span>
                      <h3 className="text-xl font-bold font-headline leading-tight">Sustainability Steering Member</h3>
                    </div>
                    <p className="text-sm font-medium text-on-surface-variant">Global Maritime Alliance • Remote / London</p>
                    <div className="flex flex-wrap gap-4 pt-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-outline">
                        <DollarSign size={14} />
                        Honorarium Provided
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-outline">
                        <Calendar size={14} />
                        Apply by Jan 10
                      </div>
                    </div>
                  </div>
                </div>
                <button className="bg-surface-bright text-primary px-6 py-2.5 rounded-lg font-bold border-2 border-primary/10 hover:bg-primary hover:text-on-primary transition-all">
                  View Details
                </button>
              </div>
            </Link>
            {/* Job Card 3 */}
            <Link to="/job/1" className="block bg-surface-container-lowest rounded-xl p-6 transition-all hover:translate-x-1 relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <img alt="Company Logo" className="w-14 h-14 rounded-xl object-cover bg-surface-container" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_mlGDuZallxpEqng-lKk3t-cV83sf3ctAJgsjKm8VYm4GNmDBlJEzJOkWlAGdpXRkzpcSUcocsLi73zJxMBFpFPqbJ9hlKTXvS0E2upvZq6wmjPmXWlX1gFDZaRkGYCmyqOoz5o5jYGreO_UkOzk9DqaBgRIW5roY3xm7Xk4nsh5pjy1LKsH_bVqyIv3z9Mi7vtxsDnjQC3X56HwR8ehTAGQwZlsxv-0ugb5SwO0cjkD_UYtJVGslJ6q4YF5KowKyPy21EINsduhU" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold font-headline leading-tight">VP of Strategy & Growth</h3>
                    </div>
                    <p className="text-sm font-medium text-on-surface-variant">FinScale Systems • New York City, NY</p>
                    <div className="flex flex-wrap gap-4 pt-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-outline">
                        <DollarSign size={14} />
                        $190k – $250k + Equity
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-outline">
                        <Calendar size={14} />
                        Apply by Dec 20
                      </div>
                    </div>
                  </div>
                </div>
                <button className="bg-surface-bright text-primary px-6 py-2.5 rounded-lg font-bold border-2 border-primary/10 hover:bg-primary hover:text-on-primary transition-all">
                  View Details
                </button>
              </div>
            </Link>
            <div className="pt-8 flex justify-center">
              <button className="flex items-center gap-2 font-bold text-primary group">
                Show More Positions
                <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-primary-container rounded-2xl p-10 lg:p-16 relative overflow-hidden text-on-primary">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/10 to-transparent"></div>
          <div className="max-w-2xl relative z-10 space-y-6">
            <h2 className="text-4xl font-black font-headline tracking-tight">Stay ahead of the curve.</h2>
            <p className="text-lg font-medium opacity-90">Join 15,000+ professionals who receive our weekly curated briefing of high-impact opportunities.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/60 focus:ring-2 focus:ring-white/50 outline-none" placeholder="professional@company.com" type="email" />
              <button className="bg-white text-primary font-black px-8 py-3 rounded-lg hover:bg-slate-50 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
