import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, MapPin, Briefcase, Users, Zap, ChevronDown, DollarSign, Calendar, Check,
  Bookmark, Filter, ArrowUpRight, Sparkles, Star, Shield, TrendingUp
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../store/useStore';
import { FIELDS, EXPERIENCE_LEVELS, WORK_TYPES, EMPLOYMENT_TYPES, JOB_CATEGORIES } from '../data/seed';
import { formatSalary, formatDate } from '../lib/format';
import EmptyState from '../components/ui/EmptyState';

gsap.registerPlugin(ScrollTrigger);

const SORTS = [
  { key: 'latest', label: 'Latest' },
  { key: 'salary', label: 'Highest Pay' },
  { key: 'deadline', label: 'Closing Soon' },
  { key: 'applicants', label: 'Fewest Applicants' }
];

/* -------- Magnetic button -------- */
function Magnetic({ as: Tag = 'button', children, className = '', ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, { x: (e.clientX - r.left - r.width/2) * 0.25, y: (e.clientY - r.top - r.height/2) * 0.25, duration: 0.4, ease: 'power3.out' });
  };
  const onLeave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  return <Tag ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`magnetic ${className}`} {...rest}>{children}</Tag>;
}

/* -------- Spotlight card (hover glow follows cursor) -------- */
function Spotlight({ children, className = '', ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return <div ref={ref} onMouseMove={onMove} className={`spotlight ${className}`} {...rest}>{children}</div>;
}

/* -------- Count up with ScrollTrigger -------- */
function CountUp({ to, suffix = '', duration = 2 }) {
  const ref = useRef(null);
  useEffect(() => {
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: to, duration, ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      onUpdate: () => { if (ref.current) ref.current.textContent = Math.round(obj.v).toLocaleString() + suffix; },
    });
    return () => tween.kill();
  }, [to, suffix, duration]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Home() {
  const jobs = useStore((s) => s.jobs);
  const savedJobIds = useStore((s) => s.savedJobIds);
  const toggleSaved = useStore((s) => s.toggleSaved);
  const pushToast = useStore((s) => s.pushToast);

  const [query, setQuery] = useState('');
  const [locQuery, setLocQuery] = useState('');
  const [levels, setLevels] = useState([]);
  const [fields, setFields] = useState([]);
  const [workTypes, setWorkTypes] = useState([]);
  const [employment, setEmployment] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState('latest');
  const [sortOpen, setSortOpen] = useState(false);

  const toggle = (setter) => (value) =>
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));

  const filtered = useMemo(() => {
    let result = [...jobs];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.skills?.some((s) => s.toLowerCase().includes(q))
      );
    }
    if (locQuery) {
      const lq = locQuery.toLowerCase();
      result = result.filter((j) => j.location.toLowerCase().includes(lq));
    }
    if (levels.length) result = result.filter((j) => levels.includes(j.experience));
    if (fields.length) result = result.filter((j) => fields.includes(j.field));
    if (workTypes.length) result = result.filter((j) => workTypes.includes(j.workType));
    if (employment.length) result = result.filter((j) => employment.includes(j.employmentType));
    if (categories.length) result = result.filter((j) => categories.includes(j.category));

    switch (sortBy) {
      case 'salary':
        result.sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0)); break;
      case 'deadline':
        result.sort((a, b) => new Date(a.deadline) - new Date(b.deadline)); break;
      case 'applicants':
        result.sort((a, b) => a.applicantCount - b.applicantCount); break;
      default:
        result.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    }
    return result;
  }, [jobs, query, locQuery, levels, fields, workTypes, employment, categories, sortBy]);

  const hasFilters = levels.length + fields.length + workTypes.length + employment.length + categories.length;
  const clearAll = () => { setLevels([]); setFields([]); setWorkTypes([]); setEmployment([]); setCategories([]); };

  const heroRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.word');
      if (words?.length) {
        gsap.from(words, { y: 60, opacity: 0, rotate: 3, duration: 0.9, ease: 'power4.out', stagger: 0.06 });
      }
      gsap.from('.hero-chip', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' });
      gsap.from('.hero-sub', { y: 20, opacity: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' });
      gsap.from('.hero-search', { y: 30, opacity: 0, duration: 0.9, delay: 0.5, ease: 'power3.out' });
      gsap.from('.float-card', { y: 40, opacity: 0, duration: 0.9, delay: 0.7, stagger: 0.12, ease: 'power3.out' });

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 24, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        });
      });

      gsap.to('.parallax-slow', {
        yPercent: 15, ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filtered.length]);

  const headline = ['Apply', 'once.', 'Get', 'matched', 'instantly.'];
  const companyLogos = [
    { name: 'Google', slug: 'google' },
    { name: 'Meta', slug: 'meta' },
    { name: 'Stripe', slug: 'stripe' },
    { name: 'Notion', slug: 'notion' },
    { name: 'Figma', slug: 'figma' },
    { name: 'Airbnb', slug: 'airbnb' },
    { name: 'Spotify', slug: 'spotify' },
    { name: 'Linear', slug: 'linear' },
    { name: 'Shopify', slug: 'shopify' },
    { name: 'Anthropic', slug: 'anthropic' },
    { name: 'Vercel', slug: 'vercel' },
    { name: 'GitHub', slug: 'github' },
  ];
  const catCounts = {
    Corporate: jobs.filter((j) => j.category === 'Corporate').length,
    Internship: jobs.filter((j) => j.category === 'Internship').length,
    Freelance: jobs.filter((j) => ['Freelance', 'Campus'].includes(j.category)).length,
  };

  return (
    <main className="pt-16">
      {/* ============ HERO ============ */}
      <section ref={heroRef} className="relative px-6 pt-12 pb-16 overflow-hidden">
        <div className="aurora parallax-slow" />
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="noise" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center">
            <span className="hero-chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur border border-ink/10 text-[11px] font-bold tracking-[0.2em] uppercase text-ink">
              <Sparkles size={12} className="text-accent" />
              Internships · research · freelance
            </span>

            <h1
              ref={headlineRef}
              className="mt-5 font-headline font-black tracking-[-0.03em] leading-[0.95] text-[clamp(2.75rem,8vw,6rem)] max-w-5xl text-ink"
            >
              {headline.map((w, i) => (
                <span key={i} className="word inline-block mr-[0.25em]">
                  {i === 3 ? <span className="shiny-text italic font-serif font-normal">{w}</span> : w}
                </span>
              ))}
            </h1>

            <p className="hero-sub mt-5 text-base md:text-lg text-ink/70 max-w-2xl font-medium">
              One profile. AI scoring, blind review, and ranked matches — so you spend time preparing, not re-uploading CVs.
            </p>

            {/* Search pill */}
            <div className="hero-search w-full max-w-3xl mt-6 bg-white rounded-2xl p-2 flex flex-col md:flex-row items-stretch gap-2 shadow-[0_30px_80px_-20px_rgba(10,10,18,0.25)] border border-ink/5">
              <div className="flex-1 flex items-center px-4 py-2">
                <Search size={18} className="text-ink/40 mr-3" />
                <input
                  value={query} onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent text-ink placeholder:text-ink/40 font-medium outline-none"
                  placeholder="Search titles, skills, companies..." />
              </div>
              <div className="hidden md:block w-px bg-ink/10 my-2" />
              <div className="flex-1 flex items-center px-4 py-2">
                <MapPin size={18} className="text-ink/40 mr-3" />
                <input
                  value={locQuery} onChange={(e) => setLocQuery(e.target.value)}
                  className="w-full bg-transparent text-ink placeholder:text-ink/40 font-medium outline-none"
                  placeholder="Campus or remote" />
              </div>
              <Magnetic className="btn-ink rounded-xl px-7 py-3.5 font-bold text-sm tracking-wide flex items-center justify-center gap-2">
                Find openings <ArrowUpRight size={16} className="arrow-anim" />
              </Magnetic>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-ink/60">
              <div className="flex items-center gap-2"><Shield size={14} /> Blind review</div>
              <div className="flex items-center gap-2"><Star size={14} className="text-accent" /> 4.9 student rating</div>
              <div className="flex items-center gap-2"><TrendingUp size={14} /> 72% match in 3 tries</div>
            </div>
          </div>

          {/* Floating preview cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="float-card tilt-card bg-white rounded-2xl p-6 border border-ink/5 relative">
              <span className="sticker absolute -top-3 -left-3 bg-accent text-white text-[10px] font-black tracking-widest px-3 py-1 rounded-full">LIVE</span>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-ink text-paper grid place-items-center font-black">Q</div>
                <div>
                  <p className="text-sm font-bold">Quantum Dynamics</p>
                  <p className="text-xs text-ink/50">AI Research Intern</p>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-black font-headline">94<span className="text-base text-accent">%</span></p>
                  <p className="text-[10px] uppercase tracking-widest text-ink/50">match score</p>
                </div>
                <div className="flex -space-x-1">
                  {[0,1,2].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-white" style={{ background: ['#2f6bff','#6e25f6','#d4ff3f'][i] }} />)}
                </div>
              </div>
            </div>

            <div className="float-card tilt-card bg-ink text-paper rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 dot-bg" />
              <p className="relative text-xs uppercase tracking-[0.2em] text-paper/60 font-bold">This week</p>
              <p className="relative mt-4 font-headline text-4xl font-black leading-tight">
                <CountUp to={jobs.length * 120 + 238} /> <span className="text-accent">openings</span>
              </p>
              <p className="relative mt-2 text-sm text-paper/70">across internships, freelance & research labs</p>
              <div className="relative mt-5 flex gap-2 flex-wrap">
                {['Tech','Finance','Research','Design','Policy'].map(t => (
                  <span key={t} className="text-[10px] font-bold px-2 py-1 rounded-full border border-paper/30">{t}</span>
                ))}
              </div>
            </div>

            <div className="float-card tilt-card bg-accent-soft rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-accent/30 blur-2xl" />
              <p className="relative text-xs uppercase tracking-[0.2em] font-bold text-ink/60">Your pipeline</p>
              <div className="relative mt-4 space-y-2">
                {[
                  { s: 'Applied', n: 12, c: 'bg-ink' },
                  { s: 'Interviewing', n: 4, c: 'bg-violet' },
                  { s: 'Offers', n: 1, c: 'bg-accent' },
                ].map(row => (
                  <div key={row.s} className="flex items-center justify-between bg-white/60 rounded-lg px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${row.c}`} />
                      <span className="text-sm font-semibold text-ink">{row.s}</span>
                    </div>
                    <span className="text-sm font-black text-ink">{row.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <section className="py-6 border-y border-ink/10 bg-ink text-paper overflow-hidden">
        <div className="marquee">
          {[0,1].map((k) => (
            <div key={k} className="marquee-track" aria-hidden={k===1}>
              {companyLogos.map((c, i) => (
                <span key={i} className="flex items-center gap-3 whitespace-nowrap shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                  <img
                    src={`https://cdn.simpleicons.org/${c.slug}/f6f1e7`}
                    alt={c.name}
                    className="h-7 w-auto"
                    loading="lazy"
                  />
                  <span className="text-xl md:text-2xl font-headline font-black tracking-tight">{c.name}</span>
                  <span className="text-accent ml-3">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ ANIMATED BODY ============ */}
      <div className="bg-wrap">
        <div className="bg-squares" />
        <div className="bg-orbs">
          <span className="bg-orb a" />
          <span className="bg-orb b" />
          <span className="bg-orb c" />
        </div>

        <div className="bg-content">
      {/* ============ CATEGORIES ============ */}
      <section className="max-w-7xl mx-auto px-6 pt-6 pb-4">
        <div className="flex items-end justify-between mb-4 reveal">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-ink/50 font-bold">01 — Explore</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-headline font-black tracking-tight text-ink">
              Three ways <span className="squiggle">in</span>.
            </h2>
          </div>
          <p className="hidden md:block max-w-xs text-sm text-ink/60">
            Every opportunity is scored against your profile. No cold apply, no black box.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { key: 'Corporate', tag: `${catCounts.Corporate} open`, title: 'Corporate', stat: '94%', bg: 'bg-white', accent: 'text-accent', sub: 'Full-time across tech, finance, design.' },
            { key: 'Internship', tag: `${catCounts.Internship} open`, title: 'Internships', stat: '72', bg: 'bg-ink text-paper', accent: 'text-lime', sub: 'Paid internships and research placements.' },
            { key: 'Freelance', tag: `${catCounts.Freelance} open`, title: 'Freelance', stat: '5.2k', bg: 'bg-accent-soft', accent: 'text-violet', sub: 'Contracts and campus leadership.' },
          ].map((c, i) => (
            <button
              key={i}
              onClick={() => setCategories([c.key])}
              className={`tilt-card reveal rounded-3xl p-5 ${c.bg} border border-ink/5 relative overflow-hidden min-h-[180px] flex flex-col justify-between text-left`}
            >
              <Spotlight className="absolute inset-0" />
              <span className="absolute top-5 right-5 text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">{c.tag}</span>
              <div className="relative">
                <div className="p-3 rounded-xl bg-white/60 backdrop-blur inline-flex">
                  {c.key === 'Corporate' ? <Briefcase size={22} /> : c.key === 'Internship' ? <Users size={22} /> : <Zap size={22} />}
                </div>
              </div>
              <div className="relative">
                <p className="font-headline text-5xl font-black leading-none">{c.stat}<span className="text-xl align-top">↗</span></p>
                <h3 className="mt-3 font-headline text-2xl font-black">{c.title}</h3>
                <p className="mt-1 text-sm opacity-70">{c.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============ LISTINGS ============ */}
      <section className="max-w-7xl mx-auto px-6 pt-4 pb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="w-full lg:w-64 space-y-5 lg:sticky lg:top-20 lg:self-start reveal">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter size={14} />
                <h4 className="font-headline font-black text-sm uppercase tracking-[0.2em]">Filter</h4>
              </div>
              {hasFilters > 0 && (
                <button onClick={clearAll} className="text-[11px] font-bold text-accent hover:underline">Clear all</button>
              )}
            </div>

            <FilterGroup label="Category" options={JOB_CATEGORIES} selected={categories} onToggle={toggle(setCategories)} chips />
            <FilterGroup label="Experience" options={EXPERIENCE_LEVELS} selected={levels} onToggle={toggle(setLevels)} />
            <FilterGroup label="Field" options={FIELDS} selected={fields} onToggle={toggle(setFields)} chips />
            <FilterGroup label="Work type" options={WORK_TYPES} selected={workTypes} onToggle={toggle(setWorkTypes)} />
            <FilterGroup label="Employment" options={EMPLOYMENT_TYPES} selected={employment} onToggle={toggle(setEmployment)} />

            <div className="p-5 rounded-2xl bg-accent-soft border border-accent/30">
              <Sparkles size={16} className="text-accent" />
              <p className="mt-3 text-sm font-bold text-ink leading-snug">Let AI draft your first 5 applications.</p>
              <button className="mt-4 text-xs font-black uppercase tracking-widest text-accent flex items-center gap-1 group">
                Try auto-apply <ArrowUpRight size={14} className="arrow-anim" />
              </button>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-end justify-between mb-4 reveal">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-ink/50 font-bold">02 — Featured</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-headline font-black tracking-tight text-ink">
                  {filtered.length} opening{filtered.length !== 1 && 's'}.
                </h2>
                <p className="text-sm text-ink/50 mt-1">{query || locQuery ? 'Matching your search' : "Sorted by what's fresh this week"}</p>
              </div>
              <div className="relative">
                <button onClick={() => setSortOpen((v) => !v)} className="flex items-center gap-2 text-sm font-bold bg-white px-4 py-2 rounded-full border border-ink/10">
                  <span className="text-ink/50">Sort:</span>
                  <span>{SORTS.find((s) => s.key === sortBy).label}</span>
                  <ChevronDown size={14} />
                </button>
                {sortOpen && (
                  <>
                    <div className="fixed inset-0 z-20" onClick={() => setSortOpen(false)} />
                    <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-ink/10 z-30 py-1">
                      {SORTS.map((s) => (
                        <button
                          key={s.key}
                          onClick={() => { setSortBy(s.key); setSortOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-paper ${sortBy === s.key ? 'text-accent font-bold' : 'text-ink'}`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={Search}
                title="No openings match these filters"
                description="Try clearing filters or broadening your search."
                action={<button onClick={clearAll} className="btn-ink rounded-xl px-5 py-2 font-bold text-sm">Clear filters</button>}
              />
            ) : (
              <div className="space-y-3">
                {filtered.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    saved={savedJobIds.includes(job.id)}
                    onToggleSave={() => {
                      toggleSaved(job.id);
                      pushToast({ variant: 'success', message: savedJobIds.includes(job.id) ? 'Removed from saved' : 'Saved to your list' });
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="max-w-7xl mx-auto px-6 pt-4 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
          {[
            { n: 15000, s: '+', l: 'Students matched' },
            { n: 420, s: '+', l: 'Partner orgs' },
            { n: 94, s: '%', l: 'Offer acceptance' },
            { n: 7, s: 'd', l: 'Avg. time to offer' },
          ].map((s, i) => (
            <div key={i} className="border-t-2 border-ink pt-3">
              <p className="font-headline text-4xl md:text-5xl font-black tracking-tight text-ink">
                <CountUp to={s.n} suffix={s.s} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink/50 font-bold">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="max-w-7xl mx-auto px-6 pb-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-paper p-8 lg:p-10 reveal">
          <div className="absolute inset-0 dot-bg opacity-20" />
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute -left-10 -bottom-10 w-64 h-64 rounded-full bg-violet/40 blur-3xl" />
          <div className="relative z-10 grid md:grid-cols-2 gap-6 items-end">
            <div>
              <span className="inline-block text-[10px] uppercase tracking-[0.25em] font-bold text-paper/60 sticker bg-paper/10 border border-paper/20 px-3 py-1 rounded-full">Weekly digest</span>
              <h2 className="mt-4 font-headline text-4xl md:text-5xl font-black tracking-tight">
                Stay ahead of <span className="italic font-serif font-normal text-accent">the curve.</span>
              </h2>
              <p className="mt-3 text-paper/70 max-w-md">
                Join 15,000+ students who get a curated brief of high-impact internships, research labs, and roles every Sunday.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input className="flex-1 bg-paper/10 border border-paper/20 rounded-xl px-4 py-3 text-paper placeholder:text-paper/40 outline-none focus:border-accent" placeholder="you@university.edu" type="email" />
              <Magnetic className="bg-accent text-paper font-black px-7 py-3 rounded-xl hover:bg-lime hover:text-ink transition-colors">
                Subscribe
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
        </div>
      </div>
    </main>
  );
}

/* ============ Subcomponents ============ */

function FilterGroup({ label, options, selected, onToggle, chips }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-ink/40 font-bold mb-3">{label}</p>
      {chips ? (
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => {
            const active = selected.includes(opt);
            return (
              <button
                key={opt}
                onClick={() => onToggle(opt)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition ${
                  active ? 'bg-ink text-paper' : 'bg-white border border-ink/10 hover:bg-ink hover:text-paper'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {options.map((opt) => {
            const active = selected.includes(opt);
            return (
              <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                <span className={`w-5 h-5 rounded-md border grid place-items-center transition ${active ? 'bg-ink border-ink' : 'border-ink/20 group-hover:border-ink/50'}`}>
                  {active && <Check size={12} className="text-paper" />}
                </span>
                <input type="checkbox" checked={active} onChange={() => onToggle(opt)} className="sr-only" />
                <span className={`text-sm ${active ? 'font-bold text-ink' : 'font-medium text-ink/70'}`}>{opt}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

function JobCard({ job, saved, onToggleSave }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className="spotlight tilt-card group block bg-white rounded-2xl p-6 border border-ink/5 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <Link to={`/job/${job.id}`} className="flex items-start gap-5 flex-1 min-w-0">
          <div className="w-14 h-14 rounded-xl bg-ink text-paper grid place-items-center font-black font-headline text-xl shrink-0">
            {job.company[0]}
          </div>
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              {job.aiHighlight && <span className="text-[10px] font-black tracking-[0.2em] px-2 py-0.5 rounded bg-accent text-white uppercase">AI Pick</span>}
              {job.highPriority && <span className="text-[10px] font-black tracking-[0.2em] px-2 py-0.5 rounded bg-violet text-white uppercase">Priority</span>}
              <span className="text-[10px] uppercase tracking-widest text-ink/40 font-bold">{job.company}</span>
            </div>
            <h3 className="text-2xl font-headline font-black leading-tight text-ink truncate">{job.title}</h3>
            <p className="text-sm text-ink/60 mt-1">{job.location} · {job.workType}</p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-ink/70">
              <span className="flex items-center gap-1.5"><DollarSign size={13} />{formatSalary(job)}</span>
              <span className="flex items-center gap-1.5"><Calendar size={13} />Apply by {formatDate(job.deadline)}</span>
              <span>{job.applicantCount} applicants</span>
            </div>
          </div>
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleSave}
            aria-label="Save job"
            className={`p-2.5 rounded-lg border transition ${
              saved ? 'bg-ink border-ink text-paper' : 'border-ink/10 text-ink/60 hover:border-ink'
            }`}
          >
            <Bookmark size={16} className={saved ? 'fill-current' : ''} />
          </button>
          <Link to={`/job/${job.id}`} className="btn-ink rounded-xl px-5 py-2.5 font-bold text-sm tracking-wide flex items-center gap-2">
            View <ArrowUpRight size={14} className="arrow-anim" />
          </Link>
        </div>
      </div>
    </div>
  );
}
