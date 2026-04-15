import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="pt-32 pb-24 px-6 text-center max-w-lg mx-auto">
      <p className="text-[120px] font-black font-headline leading-none text-ink">404</p>
      <h1 className="text-2xl font-headline font-bold mb-2">Page not found</h1>
      <p className="text-ink/60 mb-8">The page you were looking for doesn't exist or has moved.</p>
      <div className="flex gap-3 justify-center">
        <Link to="/" className="px-5 py-3 bg-ink text-paper rounded-lg font-bold text-sm flex items-center gap-2"><Home size={14} /> Home</Link>
        <Link to="/" className="px-5 py-3 border border-ink/10 rounded-lg font-bold text-sm flex items-center gap-2"><Search size={14} /> Browse jobs</Link>
      </div>
    </main>
  );
}
