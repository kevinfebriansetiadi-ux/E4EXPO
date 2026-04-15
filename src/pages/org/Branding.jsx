import React from 'react';
import { Palette, Globe, Image as ImageIcon, Check } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function Branding() {
  const branding = useStore((s) => s.branding);
  const update = useStore((s) => s.updateBranding);
  const pushToast = useStore((s) => s.pushToast);

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold font-headline">Branded Portal</h1>
        <p className="text-sm text-ink/60">Customize the candidate-facing portal on your custom domain. (Enterprise)</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="bg-white rounded-xl border border-ink/10 p-6">
          <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><Palette size={18} className="text-ink" /> Theme</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-ink/40 uppercase tracking-wider mb-1 block">Portal name</label>
              <input value={branding.portalName} onChange={(e) => update({ portalName: e.target.value })} className="w-full bg-paper rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ink" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <ColorField label="Primary color" value={branding.primaryColor} onChange={(v) => update({ primaryColor: v })} />
              <ColorField label="Accent color" value={branding.accentColor} onChange={(v) => update({ accentColor: v })} />
            </div>
            <div>
              <label className="text-xs font-bold text-ink/40 uppercase tracking-wider mb-1 block">Logo URL</label>
              <input value={branding.logoUrl} onChange={(e) => update({ logoUrl: e.target.value })} placeholder="https://..." className="w-full bg-paper rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ink" />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-ink/10 p-6">
          <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><Globe size={18} className="text-ink" /> Custom Domain</h2>
          <input value={branding.customDomain} onChange={(e) => update({ customDomain: e.target.value })} placeholder="careers.yourcompany.com" className="w-full bg-paper rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ink mb-3" />
          <div className="p-4 bg-accent-soft text-ink rounded-lg text-xs">
            <p className="font-bold mb-1">DNS setup</p>
            <code className="block bg-white/40 rounded p-2 font-mono">CNAME {branding.customDomain || 'careers.yourcompany.com'} → portal.smartapply.io</code>
          </div>
        </section>

        <section className="lg:col-span-2 bg-white rounded-xl border border-ink/10 p-6">
          <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><ImageIcon size={18} className="text-ink" /> Preview</h2>
          <div className="rounded-xl overflow-hidden border border-ink/10">
            <div className="p-6" style={{ background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.accentColor})` }}>
              <p className="text-white text-3xl font-black font-headline">{branding.portalName || 'Your Portal'}</p>
              <p className="text-white/80 text-sm">Careers at {branding.portalName || 'your company'}</p>
            </div>
            <div className="p-6 bg-paper">
              <p className="text-sm text-ink/60">Candidates will see this banner with your branding and colors. Every email, ATS view, and embed reflects the same theme.</p>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-5 flex justify-end">
        <button onClick={() => pushToast({ variant: 'success', message: 'Branding saved' })} className="px-6 py-2 bg-ink text-paper rounded-lg font-bold text-sm flex items-center gap-2"><Check size={14} /> Save Changes</button>
      </div>
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs font-bold text-ink/40 uppercase tracking-wider mb-1 block">{label}</label>
      <div className="flex items-center gap-2">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-10 h-10 rounded cursor-pointer border border-ink/10" />
        <input value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 bg-paper rounded-lg px-3 py-2 text-sm font-mono outline-none" />
      </div>
    </div>
  );
}
