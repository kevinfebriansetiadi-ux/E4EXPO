import React from 'react';
import { BookOpen, Video, FileText, Headphones } from 'lucide-react';

const ARTICLES = [
  { title: 'Mastering the Post-Interview Narrative', category: 'Interviews', icon: BookOpen, duration: '6 min read' },
  { title: '10 signals recruiters look for in senior candidates', category: 'Career', icon: FileText, duration: '8 min read' },
  { title: 'Video: Nailing behavioral interviews', category: 'Video', icon: Video, duration: '12 min' },
  { title: 'Podcast: How blind review changes hiring', category: 'Podcast', icon: Headphones, duration: '32 min' },
  { title: 'How to negotiate equity at a startup', category: 'Career', icon: FileText, duration: '10 min read' },
  { title: 'The 1-page portfolio template', category: 'Templates', icon: FileText, duration: 'Template' }
];

export default function Resources() {
  return (
    <main className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold font-headline tracking-tight">Resources</h1>
        <p className="text-ink/60">Guides, templates, and videos to help you land the role.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ARTICLES.map((a) => {
          const Ic = a.icon;
          return (
            <article key={a.title} className="bg-white p-5 rounded-xl border border-ink/10 hover:shadow-lg transition-all cursor-pointer">
              <div className="w-10 h-10 bg-ink/5 text-ink rounded-lg grid place-items-center mb-3">
                <Ic size={18} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-ink/40 mb-1">{a.category} · {a.duration}</p>
              <h3 className="font-headline font-bold text-lg mb-2 leading-tight">{a.title}</h3>
              <p className="text-sm text-ink font-bold">Read →</p>
            </article>
          );
        })}
      </div>
    </main>
  );
}
