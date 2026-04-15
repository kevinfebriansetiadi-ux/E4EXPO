import React from 'react';
import { Check, CreditCard, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';

const PLANS = [
  { key: 'free', name: 'Free', price: 'Rp 0', features: ['5 applications/month', 'Basic AI scoring', 'Standard listing'], cta: 'Current plan' },
  { key: 'premium', name: 'Premium', price: 'Rp 75,000/mo', features: ['Unlimited applications', 'Advanced AI screening', 'Analytics', 'Priority placement', 'Interview AI'], cta: 'Upgrade', highlight: true },
  { key: 'enterprise', name: 'Enterprise', price: 'Contact us', features: ['Branded portal', 'Custom domain', 'Talent database', 'API + SSO', 'Dedicated support'], cta: 'Talk to sales' }
];

export default function Billing() {
  const pushToast = useStore((s) => s.pushToast);
  return (
    <main className="pt-24 pb-16 px-6 max-w-5xl mx-auto">
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-headline">Billing & Plans</h1>
          <p className="text-sm text-ink/60">You're on the Free plan. Upgrade to unlock premium features.</p>
        </div>
      </header>

      <section className="mb-8 p-6 bg-white rounded-xl border border-ink/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-ink/5 rounded-lg flex items-center justify-center text-ink"><CreditCard size={20} /></div>
          <div>
            <p className="text-xs font-bold uppercase text-ink/40 tracking-widest">Payment method</p>
            <p className="font-bold">No card on file</p>
            <p className="text-xs text-ink/60">Add a card to upgrade instantly.</p>
          </div>
        </div>
        <button onClick={() => pushToast({ message: 'Payment form would open here' })} className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm">Add payment method</button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLANS.map((p) => (
          <div key={p.key} className={`rounded-2xl p-6 ${p.highlight ? 'bg-gradient-to-br from-accent to-lime text-white' : 'bg-white border border-ink/10'}`}>
            {p.highlight && <div className="inline-flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-black uppercase mb-2"><Sparkles size={10} /> Best value</div>}
            <h2 className="text-2xl font-black font-headline mb-1">{p.name}</h2>
            <p className={`text-3xl font-black font-headline mb-4 ${p.highlight ? '' : 'text-ink'}`}>{p.price}</p>
            <ul className="space-y-2 mb-6">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check size={16} className={p.highlight ? 'text-white mt-0.5' : 'text-ink mt-0.5'} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => pushToast({ variant: 'info', message: `${p.cta} flow` })}
              className={`w-full py-3 rounded-lg font-bold text-sm ${p.highlight ? 'bg-white text-ink' : 'bg-ink text-paper'}`}
            >{p.cta}</button>
          </div>
        ))}
      </div>
    </main>
  );
}
