import React from 'react';
import { useStore } from '../../store/useStore';
import { Shield, Zap, Globe, Bell } from 'lucide-react';

export default function OrgSettings() {
  const pushToast = useStore((s) => s.pushToast);
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold font-headline mb-6">Organization Settings</h1>

      <div className="space-y-4">
        <Card title="General" icon={Globe}>
          <Row label="Organization name" value="Acme Corporation" />
          <Row label="Industry" value="Software & Tech" />
          <Row label="Size" value="50 — 200 employees" />
          <Row label="Website" value="acme.com" />
        </Card>

        <Card title="Security" icon={Shield}>
          <Toggle label="Require SSO" description="All team members must sign in via your identity provider" />
          <Toggle label="IP allowlist" description="Restrict access to specific IP ranges" />
          <Toggle label="Enforce 2FA" description="All members must have 2FA enabled" defaultOn />
        </Card>

        <Card title="AI Features" icon={Zap}>
          <Toggle label="Auto-rank candidates" description="Run AI scoring on every application" defaultOn />
          <Toggle label="Blind review by default" description="Hide identifying details for new hires until offer stage" defaultOn />
          <Toggle label="Generative interview prep" description="Generate tailored questions per candidate" />
        </Card>

        <Card title="Notifications" icon={Bell}>
          <Toggle label="Slack integration" description="Post new applicants to #hiring channel" />
          <Toggle label="Daily digest email" description="One email per day summarizing activity" defaultOn />
        </Card>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={() => pushToast({ variant: 'success', message: 'Settings saved' })} className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm">Save All</button>
      </div>
    </div>
  );
}

function Card({ title, icon: Icon, children }) {
  return (
    <section className="bg-white rounded-xl border border-ink/10 p-6">
      <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2"><Icon size={18} className="text-ink" /> {title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
function Row({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-ink/10 last:border-0">
      <span className="text-xs font-bold text-ink/40 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
function Toggle({ label, description, defaultOn }) {
  const [on, setOn] = React.useState(!!defaultOn);
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-bold text-sm">{label}</p>
        {description && <p className="text-xs text-ink/60">{description}</p>}
      </div>
      <button onClick={() => setOn(!on)} className={`w-12 h-6 rounded-full relative transition-colors ${on ? 'bg-ink' : 'bg-white'}`}>
        <span className={`absolute top-0.5 h-5 w-5 bg-white rounded-full shadow transition-all ${on ? 'left-6' : 'left-0.5'}`} />
      </button>
    </div>
  );
}
