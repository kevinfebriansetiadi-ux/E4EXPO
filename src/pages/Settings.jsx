import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Bell, Lock, Shield, Download, LogOut, Trash2 } from 'lucide-react';

export default function Settings() {
  const pushToast = useStore((s) => s.pushToast);
  const [prefs, setPrefs] = useState({
    emailNotif: true,
    pushNotif: true,
    weeklyDigest: true,
    profileVisible: true,
    blindReview: true,
    mfa: false
  });
  const toggle = (k) => setPrefs((p) => ({ ...p, [k]: !p[k] }));

  return (
    <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold font-headline mb-8">Settings</h1>

      <Section title="Notifications" icon={Bell}>
        <Toggle label="Email notifications" description="Status changes, interviews, offers" value={prefs.emailNotif} onChange={() => toggle('emailNotif')} />
        <Toggle label="Push notifications" description="Real-time mobile alerts" value={prefs.pushNotif} onChange={() => toggle('pushNotif')} />
        <Toggle label="Weekly job digest" description="Curated matches every Monday" value={prefs.weeklyDigest} onChange={() => toggle('weeklyDigest')} />
      </Section>

      <Section title="Privacy" icon={Shield}>
        <Toggle label="Public profile" description="Let recruiters discover you" value={prefs.profileVisible} onChange={() => toggle('profileVisible')} />
        <Toggle label="Opt into blind review" description="Hide identifying details during screening" value={prefs.blindReview} onChange={() => toggle('blindReview')} />
      </Section>

      <Section title="Security" icon={Lock}>
        <Toggle label="Two-factor authentication" description="Require code on every sign-in" value={prefs.mfa} onChange={() => toggle('mfa')} />
        <button onClick={() => pushToast({ message: 'Password reset email sent' })} className="text-sm font-bold text-ink hover:underline">Change password</button>
      </Section>

      <Section title="Data" icon={Download}>
        <button onClick={() => pushToast({ variant: 'success', message: 'Export prepared. Check email shortly.' })} className="flex items-center gap-2 text-sm font-bold text-ink hover:underline">
          <Download size={14} /> Download my data
        </button>
        <button onClick={() => pushToast({ variant: 'error', message: 'Contact support@smartapply.com to delete your account' })} className="flex items-center gap-2 text-sm font-bold text-red-600 hover:underline">
          <Trash2 size={14} /> Delete account
        </button>
      </Section>

      <button onClick={() => pushToast({ message: 'Signed out' })} className="mt-6 flex items-center gap-2 px-5 py-3 border border-ink/10 rounded-lg text-sm font-bold">
        <LogOut size={14} /> Sign out of all devices
      </button>
    </main>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <section className="bg-white border border-ink/10 rounded-xl p-6 mb-4">
      <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><Icon size={18} className="text-ink" /> {title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Toggle({ label, description, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-bold text-sm text-ink">{label}</p>
        {description && <p className="text-xs text-ink/60">{description}</p>}
      </div>
      <button
        onClick={onChange}
        role="switch"
        aria-checked={value}
        className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-ink' : 'bg-white'}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 bg-white rounded-full shadow transition-all ${value ? 'left-6' : 'left-0.5'}`} />
      </button>
    </div>
  );
}
