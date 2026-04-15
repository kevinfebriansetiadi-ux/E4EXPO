import React from 'react';
import { CreditCard, Check, Sparkles, TrendingUp } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function Subscription() {
  const sub = useStore((s) => s.subscription);
  const pushToast = useStore((s) => s.pushToast);
  const usagePct = (sub.usage.aiCreditsUsed / sub.usage.aiCreditsLimit) * 100;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold font-headline">Subscription</h1>
        <p className="text-sm text-ink/60">Current plan, usage, and billing.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-accent to-lime text-white rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-black uppercase tracking-widest opacity-80">Current Plan</p>
            <Sparkles size={20} className="opacity-70" />
          </div>
          <h2 className="text-4xl font-black font-headline">{sub.tier}</h2>
          <p className="opacity-80 text-sm">{sub.price} · {sub.seats} seats · Renews {sub.renewsAt}</p>
          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/20">
            <Stat label="Jobs posted" value={sub.usage.jobsPosted} />
            <Stat label="Apps reviewed" value={sub.usage.applicationsReviewed} />
            <Stat label="AI credits" value={`${sub.usage.aiCreditsUsed}/${sub.usage.aiCreditsLimit}`} />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-ink/10 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={18} className="text-violet" />
            <h3 className="font-headline font-bold">AI Credit Usage</h3>
          </div>
          <p className="text-3xl font-black font-headline mb-2">{Math.round(usagePct)}%</p>
          <div className="h-2 bg-white rounded-full overflow-hidden mb-2">
            <div className="h-full bg-gradient-to-r from-accent to-violet" style={{ width: `${usagePct}%` }} />
          </div>
          <p className="text-xs text-ink/60 mb-auto">{sub.usage.aiCreditsLimit - sub.usage.aiCreditsUsed} credits remaining this cycle</p>
          <button onClick={() => pushToast({ message: 'Buy credits flow' })} className="mt-3 text-sm font-bold text-ink hover:underline text-left">Buy more credits →</button>
        </div>
      </div>

      <section className="bg-white rounded-xl border border-ink/10 p-6 mb-4">
        <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><CreditCard size={18} /> Payment Method</h2>
        <div className="flex items-center justify-between p-4 bg-paper rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-gradient-to-br from-accent to-violet rounded flex items-center justify-center text-white text-[10px] font-black">VISA</div>
            <div>
              <p className="font-bold text-sm">•••• •••• •••• 4242</p>
              <p className="text-xs text-ink/40">Expires 12/28</p>
            </div>
          </div>
          <button onClick={() => pushToast({ message: 'Update card' })} className="text-sm font-bold text-ink hover:underline">Update</button>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-ink/10 p-6">
        <h2 className="font-headline font-bold text-lg mb-4">Invoices</h2>
        <div className="space-y-2">
          {[
            { id: 'INV-0012', date: 'Apr 14, 2026', amount: 'Rp 300,000', status: 'Paid' },
            { id: 'INV-0011', date: 'Mar 14, 2026', amount: 'Rp 300,000', status: 'Paid' },
            { id: 'INV-0010', date: 'Feb 14, 2026', amount: 'Rp 300,000', status: 'Paid' }
          ].map((inv) => (
            <div key={inv.id} className="flex items-center justify-between p-3 bg-paper rounded-lg">
              <div>
                <p className="font-bold text-sm">{inv.id}</p>
                <p className="text-xs text-ink/40">{inv.date} · {inv.amount}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs font-bold text-ink"><Check size={12} /> {inv.status}</span>
                <button className="text-xs font-bold text-ink hover:underline">Download</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (<div><p className="text-2xl font-black font-headline">{value}</p><p className="text-[10px] font-bold uppercase tracking-widest opacity-70">{label}</p></div>);
}
