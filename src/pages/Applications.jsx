import React from 'react';
import { Network, Hexagon, Building, BadgeCheck, BookOpen, Lightbulb, Eye } from 'lucide-react';

export default function Applications() {
  return (
    <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight mb-2">My Applications</h1>
        <p className="text-on-surface-variant max-w-2xl">Track your professional growth across current opportunities. We update statuses in real-time as companies move through their selection process.</p>
      </header>

      {/* Stats Overview (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-surface-container-lowest p-6 rounded-xl ghost-border flex flex-col justify-between h-32">
          <span className="text-on-surface-variant font-label text-sm font-semibold uppercase tracking-wider">Total Sent</span>
          <span className="text-3xl font-black font-headline text-primary">24</span>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl ghost-border flex flex-col justify-between h-32 border-l-4 border-tertiary">
          <span className="text-on-surface-variant font-label text-sm font-semibold uppercase tracking-wider">Active Interviews</span>
          <span className="text-3xl font-black font-headline text-tertiary">3</span>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl ghost-border flex flex-col justify-between h-32 border-l-4 border-secondary">
          <span className="text-on-surface-variant font-label text-sm font-semibold uppercase tracking-wider">Growth Milestones</span>
          <span className="text-3xl font-black font-headline text-secondary">8</span>
        </div>
        <div className="bg-primary text-white p-6 rounded-xl flex flex-col justify-between h-32">
          <span className="text-on-primary-container font-label text-sm font-semibold uppercase tracking-wider">Response Rate</span>
          <span className="text-3xl font-black font-headline">68%</span>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold">All Applications</button>
        <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-semibold hover:bg-surface-variant transition-colors">Screening</button>
        <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-semibold hover:bg-surface-variant transition-colors">Interviews</button>
        <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-semibold hover:bg-surface-variant transition-colors">Offers</button>
      </div>

      {/* Application Cards Grid */}
      <div className="space-y-6">
        {/* Application Item 1: Interview State */}
        <div className="bg-surface-container-lowest rounded-xl p-6 ghost-border relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary"></div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                <Network size={32} className="text-tertiary" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-headline text-on-surface">Senior Product Designer</h3>
                <p className="text-on-surface-variant font-medium">Nexus Systems • San Francisco (Remote)</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-xs font-bold rounded-full uppercase tracking-tighter">Interview</span>
                  <span className="text-xs text-outline font-medium">Updated 2 hours ago</span>
                </div>
              </div>
            </div>
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-on-surface-variant">Selection Progress</span>
                <span className="text-xs font-black text-tertiary">Step 3 of 5</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary w-[60%] rounded-full"></div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors">Details</button>
              <button className="px-5 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:scale-[0.98] transition-transform">Schedule Call</button>
            </div>
          </div>
        </div>

        {/* Application Item 2: Feedback Available */}
        <div className="bg-surface-container-lowest rounded-xl p-6 ghost-border relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                <Hexagon size={32} className="text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-headline text-on-surface">Lead Content Strategist</h3>
                <p className="text-on-surface-variant font-medium">Editorial Labs • New York</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full uppercase tracking-tighter">Screening</span>
                  <span className="text-xs text-outline font-medium">Updated 1 day ago</span>
                </div>
              </div>
            </div>
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-on-surface-variant">Selection Progress</span>
                <span className="text-xs font-black text-secondary">Step 2 of 4</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[40%] rounded-full"></div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2 bg-surface-bright border border-outline-variant text-on-primary-fixed-variant text-sm font-bold rounded-lg flex items-center gap-2 hover:bg-white transition-colors">
                <Eye size={16} />
                View Feedback
              </button>
            </div>
          </div>
        </div>

        {/* Application Item 3: Submitted */}
        <div className="bg-surface-container-lowest rounded-xl p-6 ghost-border relative overflow-hidden group hover:shadow-lg transition-all duration-300 opacity-80">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant"></div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                <Building size={32} className="text-outline" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-headline text-on-surface">Visual Designer</h3>
                <p className="text-on-surface-variant font-medium">Studio Bloom • London</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-xs font-bold rounded-full uppercase tracking-tighter">Submitted</span>
                  <span className="text-xs text-outline font-medium">Updated 3 days ago</span>
                </div>
              </div>
            </div>
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-on-surface-variant">Selection Progress</span>
                <span className="text-xs font-black text-outline">Step 1 of 6</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-outline-variant w-[15%] rounded-full"></div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors">Details</button>
            </div>
          </div>
        </div>

        {/* Application Item 4: Growth/Success State */}
        <div className="bg-surface-container-lowest rounded-xl p-6 ghost-border relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-container"></div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                <BadgeCheck size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-headline text-on-surface">Creative Director</h3>
                <p className="text-on-surface-variant font-medium">Pulse Media Group • Austin</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold rounded-full uppercase tracking-tighter">Final Review</span>
                  <span className="text-xs text-outline font-medium">Updated 4 hours ago</span>
                </div>
              </div>
            </div>
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-on-surface-variant">Selection Progress</span>
                <span className="text-xs font-black text-primary">Step 5 of 6</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[85%] rounded-full"></div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:scale-[0.98] transition-transform">Confirm Interest</button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Resource / Editorial Inset */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-br from-primary to-primary-container rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-md">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase mb-4 inline-block">Editorial Insight</span>
            <h2 className="text-3xl font-black font-headline mb-4 leading-tight">Mastering the Post-Interview Narrative.</h2>
            <p className="text-on-primary-container font-medium mb-6">Learn how to frame your follow-up as a strategic contribution rather than just a thank-you note.</p>
            <button className="px-6 py-3 bg-white text-primary rounded-lg font-bold hover:bg-slate-50 transition-colors">Read Article</button>
          </div>
          <div className="absolute right-0 bottom-0 w-64 h-64 opacity-20 pointer-events-none">
            <BookOpen size={180} />
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl ghost-border flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center mb-6">
            <Lightbulb size={36} className="fill-current" />
          </div>
          <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">AI Status Watcher</h3>
          <p className="text-on-surface-variant text-sm mb-6">We've noticed a high response rate for Visual Designers this week. Update your portfolio to capitalize on the trend.</p>
          <a className="text-primary font-bold text-sm underline decoration-primary-fixed decoration-2 underline-offset-4" href="#">Optimize Profile</a>
        </div>
      </div>
    </main>
  );
}
