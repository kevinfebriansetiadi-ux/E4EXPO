import React from 'react';
import { User, Link as LinkIcon, Globe, Code, Brush, FileText, Trash2, Brain, Briefcase, Plus, BadgeCheck, Zap } from 'lucide-react';

export default function Profile() {
  return (
    <main className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
      {/* Dashboard Header */}
      <header className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary mb-2">Profile & CV</h1>
            <p className="text-on-surface-variant max-w-xl">This data will be used to autofill your applications for a 1-click experience.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-primary text-on-primary rounded-lg font-bold flex items-center gap-2 hover:opacity-90 transition-all scale-95 duration-200 ease-in-out">
              <FileText size={18} />
              Save All Changes
            </button>
          </div>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column: Personal Info & Portfolio (4 Cols) */}
        <div className="md:col-span-4 space-y-6">
          {/* Personal Info */}
          <section className="bg-surface-container-lowest p-8 rounded-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-20"></div>
            <h2 className="text-lg font-bold font-headline text-primary mb-6 flex items-center gap-2">
              <User size={20} />
              Personal Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-outline uppercase tracking-wider mb-1 block">Full Name</label>
                <input className="w-full bg-surface-container-low border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary text-on-surface font-medium outline-none" type="text" defaultValue="Elena Rodriguez" />
              </div>
              <div>
                <label className="text-xs font-bold text-outline uppercase tracking-wider mb-1 block">Email Address</label>
                <input className="w-full bg-surface-container-low border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary text-on-surface font-medium outline-none" type="email" defaultValue="elena.rod@career.design" />
              </div>
              <div>
                <label className="text-xs font-bold text-outline uppercase tracking-wider mb-1 block">Location</label>
                <input className="w-full bg-surface-container-low border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary text-on-surface font-medium outline-none" type="text" defaultValue="Barcelona, Spain" />
              </div>
            </div>
          </section>

          {/* Portfolio Links */}
          <section className="bg-surface-container-lowest p-8 rounded-xl">
            <h2 className="text-lg font-bold font-headline text-primary mb-6 flex items-center gap-2">
              <LinkIcon size={20} />
              Digital Presence
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors cursor-pointer group">
                <Globe size={18} className="text-outline group-hover:text-primary" />
                <span className="text-sm font-medium text-on-surface">elenarodriguez.design</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors cursor-pointer group">
                <Code size={18} className="text-outline group-hover:text-primary" />
                <span className="text-sm font-medium text-on-surface">github.com/elenarod</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors cursor-pointer group">
                <Brush size={18} className="text-outline group-hover:text-primary" />
                <span className="text-sm font-medium text-on-surface">behance.net/elena_rod</span>
              </div>
              <button className="w-full py-2 border-2 border-dashed border-outline-variant rounded-lg text-sm text-outline font-bold hover:border-primary hover:text-primary transition-colors">
                + Add Link
              </button>
            </div>
          </section>
        </div>

        {/* Middle Column: CV & Skills (5 Cols) */}
        <div className="md:col-span-5 space-y-6">
          {/* CV Upload & Preview */}
          <section className="bg-surface-container-lowest p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold font-headline text-primary flex items-center gap-2">
                <FileText size={20} />
                Resume/CV
              </h2>
              <span className="px-2 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-black uppercase rounded">Verified</span>
            </div>
            {/* File Preview Card */}
            <div className="relative rounded-xl border border-outline-variant/30 overflow-hidden bg-surface-bright group">
              <div className="h-40 bg-slate-100 flex items-center justify-center overflow-hidden">
                <img alt="CV Preview" className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoTExw8xlCqxkZZTdOcty6qC2WryitlFANf5iyq5X5gn8c1AcnxoSAlCk9wJpS9EGtBOv9hqdyaWhiXxGeDW0XYk62rOzmA1d_kZiAlxzofOfl49hJpIJrmvzqf99J2ACugCO3cQaE3s3Wd_zl8t9lIPovO_59AOylUKLwJFZ-ckpON-Ll0tY2U541U9HEKp4XpE8-wtk0SnuTp8MpMgeAKJr3_GyXOk10-_2HWjTMdeRoA3z7F6NER3eNPnf9YfA2EmN68Y4CH4UX" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white">
                    <FileText size={14} />
                    <span className="text-xs font-bold">Rodriguez_CV_2024.pdf</span>
                  </div>
                  <span className="text-[10px] text-white/80">Uploaded 2d ago</span>
                </div>
              </div>
              <div className="p-4 flex gap-2">
                <button className="flex-1 py-2 bg-surface-container-high rounded-lg text-xs font-bold hover:bg-primary hover:text-on-primary transition-all text-on-surface">Replace File</button>
                <button className="px-3 py-2 bg-surface-container-high rounded-lg text-xs font-bold hover:bg-error hover:text-on-error transition-all text-on-surface">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </section>

          {/* Skills Tags */}
          <section className="bg-surface-container-lowest p-8 rounded-xl border-l-4 border-tertiary">
            <h2 className="text-lg font-bold font-headline text-primary mb-6 flex items-center gap-2">
              <Zap size={20} />
              Core Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-full">Product Design</span>
              <span className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-full">UI/UX Strategy</span>
              <span className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-full">Design Systems</span>
              <span className="px-4 py-2 bg-surface-container-high text-on-surface-variant text-xs font-bold rounded-full">React Native</span>
              <span className="px-4 py-2 bg-surface-container-high text-on-surface-variant text-xs font-bold rounded-full">Prototyping</span>
              <span className="px-4 py-2 bg-surface-container-high text-on-surface-variant text-xs font-bold rounded-full">User Research</span>
              <span className="px-4 py-2 bg-surface-container-high text-on-surface-variant text-xs font-bold rounded-full">Bento Grids</span>
              <button className="px-4 py-2 border-2 border-dashed border-outline-variant text-outline text-xs font-bold rounded-full hover:border-tertiary hover:text-tertiary transition-all">+ Add Skill</button>
            </div>
          </section>
        </div>

        {/* Right Column: Experience (3 Cols) */}
        <div className="md:col-span-3">
          <section className="bg-surface-container-lowest p-8 rounded-xl h-full">
            <h2 className="text-lg font-bold font-headline text-primary mb-8 flex items-center gap-2">
              <Briefcase size={20} />
              Experience
            </h2>
            <div className="space-y-8 relative">
              {/* Timeline Line */}
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-100"></div>
              {/* Item 1 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 bg-white border-2 border-secondary rounded-full flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <h3 className="text-sm font-black text-on-surface">Senior Designer</h3>
                <p className="text-xs font-bold text-secondary mb-1">Luminary Digital</p>
                <p className="text-[11px] text-outline font-medium">2021 — Present</p>
              </div>
              {/* Item 2 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 bg-white border-2 border-outline-variant rounded-full flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-outline-variant rounded-full"></div>
                </div>
                <h3 className="text-sm font-black text-on-surface">UI Architect</h3>
                <p className="text-xs font-bold text-on-surface-variant mb-1">Streamline Apps</p>
                <p className="text-[11px] text-outline font-medium">2018 — 2021</p>
              </div>
              {/* Item 3 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-6 h-6 bg-white border-2 border-outline-variant rounded-full flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-outline-variant rounded-full"></div>
                </div>
                <h3 className="text-sm font-black text-on-surface">Junior Designer</h3>
                <p className="text-xs font-bold text-on-surface-variant mb-1">Creative Pulse</p>
                <p className="text-[11px] text-outline font-medium">2016 — 2018</p>
              </div>
              <button className="w-full py-3 bg-surface-container-low rounded-lg text-xs font-bold text-primary flex items-center justify-center gap-2 hover:bg-primary-fixed transition-colors">
                <Plus size={14} />
                Add Experience
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Career Concierge AI Section (Editorial Utility Pattern) */}
      <div className="mt-12 bg-gradient-to-r from-primary to-primary-container rounded-2xl p-1 overflow-hidden">
        <div className="bg-surface-bright/95 backdrop-blur-md rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-[10px] font-black uppercase mb-4">
              <Zap size={14} className="fill-current" />
              AI Optimization
            </div>
            <h3 className="text-2xl font-extrabold font-headline text-primary mb-2">Enhance your application power</h3>
            <p className="text-on-surface-variant">Our career concierge analyzed your profile. By adding 2 more portfolio links, you'll reach a <span className="text-secondary font-bold">Top 5% Talent</span> ranking in the Design category.</p>
          </div>
          <div className="w-full md:w-auto">
            <button className="w-full md:w-auto px-8 py-4 bg-tertiary text-on-tertiary rounded-xl font-bold hover:translate-x-1 transition-transform">
              Run Profile Scan
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
