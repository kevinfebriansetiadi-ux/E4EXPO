import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, User as UserIcon, Github, Briefcase, GraduationCap, Building2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Login() {
  const navigate = useNavigate();
  const setUser = useStore((s) => s.setUser);
  const pushToast = useStore((s) => s.pushToast);
  const [email, setEmail] = useState('elena.rod@career.design');
  const [password, setPassword] = useState('password');

  const submit = (e) => {
    e.preventDefault();
    setUser({ id: 'u-1', name: 'Elena Rodriguez', email, role: 'candidate', avatar: 'https://i.pravatar.cc/200?u=elena' });
    pushToast({ variant: 'success', message: 'Welcome back!' });
    navigate('/');
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to SmartApply">
      <form onSubmit={submit} className="space-y-4">
        <AuthInput icon={Mail} type="email" placeholder="Email" value={email} onChange={setEmail} />
        <AuthInput icon={Lock} type="password" placeholder="Password" value={password} onChange={setPassword} />
        <button type="submit" className="w-full py-3 bg-ink text-paper rounded-lg font-bold flex items-center justify-center gap-2"><Zap size={16} /> Sign in</button>
        <div className="flex items-center gap-3 text-xs text-ink/60">
          <div className="flex-1 h-px bg-white" /> or <div className="flex-1 h-px bg-white" />
        </div>
        <button type="button" onClick={submit} className="w-full py-3 border border-ink/10 rounded-lg font-bold text-sm flex items-center justify-center gap-2"><Github size={16} /> Continue with GitHub</button>
        <p className="text-center text-sm text-ink/60">
          New here? <Link to="/signup" className="text-ink font-bold">Create an account</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function Signup() {
  const navigate = useNavigate();
  const setUser = useStore((s) => s.setUser);
  const pushToast = useStore((s) => s.pushToast);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setUser({ id: `u-${Date.now()}`, name: name || 'New User', email, role: 'candidate', avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'U')}` });
    pushToast({ variant: 'success', message: 'Account created!' });
    navigate('/onboarding');
  };

  return (
    <AuthShell title="Create your account" subtitle="Apply once. Get matched everywhere.">
      <form onSubmit={submit} className="space-y-4">
        <AuthInput icon={UserIcon} placeholder="Full name" value={name} onChange={setName} />
        <AuthInput icon={Mail} type="email" placeholder="Email" value={email} onChange={setEmail} />
        <AuthInput icon={Lock} type="password" placeholder="Password (8+ chars)" value={password} onChange={setPassword} />
        <button type="submit" className="w-full py-3 bg-ink text-paper rounded-lg font-bold">Create account</button>
        <p className="text-[11px] text-center text-ink/60">By continuing you agree to our Terms & Privacy.</p>
        <p className="text-center text-sm text-ink/60">
          Already registered? <Link to="/login" className="text-ink font-bold">Sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function Onboarding() {
  const navigate = useNavigate();
  const updateProfile = useStore((s) => s.updateProfile);
  const pushToast = useStore((s) => s.pushToast);
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('');
  const [interests, setInterests] = useState([]);

  const finish = () => {
    updateProfile({ headline: role });
    pushToast({ variant: 'success', message: "You're all set!" });
    navigate('/');
  };

  return (
    <AuthShell title="Let's get you set up" subtitle={`Step ${step + 1} of 3`}>
      <div className="h-1 bg-white rounded-full mb-6 overflow-hidden">
        <div className="h-full bg-ink transition-all" style={{ width: `${((step + 1) / 3) * 100}%` }} />
      </div>
      {step === 0 && (
        <div className="space-y-3">
          <p className="text-sm font-bold text-ink">What describes you best?</p>
          {[
            { key: 'candidate', label: "I'm looking for roles", icon: Briefcase },
            { key: 'student', label: "I'm a student exploring opportunities", icon: GraduationCap },
            { key: 'recruiter', label: "I'm hiring", icon: Building2 }
          ].map((opt) => {
            const Ic = opt.icon;
            return (
              <button key={opt.key} onClick={() => setRole(opt.key)} className={`w-full p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${role === opt.key ? 'border-ink bg-ink/5' : 'border-ink/10 hover:border-ink/30'}`}>
                <Ic size={20} className="text-ink" />
                <span className="font-bold text-sm">{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
      {step === 1 && (
        <div className="space-y-3">
          <p className="text-sm font-bold text-ink">What interests you?</p>
          <div className="flex flex-wrap gap-2">
            {['Technology', 'Design', 'Finance', 'Marketing', 'Research', 'Legal', 'Operations', 'Internships', 'Freelance'].map((i) => {
              const active = interests.includes(i);
              return (
                <button key={i} onClick={() => setInterests((prev) => active ? prev.filter((x) => x !== i) : [...prev, i])} className={`px-4 py-2 rounded-full text-sm font-bold ${active ? 'bg-ink text-paper' : 'bg-white'}`}>{i}</button>
              );
            })}
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-3 text-center py-6">
          <div className="w-16 h-16 mx-auto bg-accent-soft text-ink rounded-full flex items-center justify-center">
            <Zap size={28} />
          </div>
          <h3 className="font-bold font-headline text-lg">You're ready!</h3>
          <p className="text-sm text-ink/60">We've seeded {interests.length} interest{interests.length !== 1 && 's'} and a starter profile. You can refine anytime.</p>
        </div>
      )}
      <div className="flex justify-between mt-6">
        {step > 0 ? <button onClick={() => setStep((s) => s - 1)} className="text-sm font-bold text-ink/60">Back</button> : <span />}
        {step < 2 ? (
          <button onClick={() => setStep((s) => s + 1)} disabled={(step === 0 && !role)} className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm disabled:opacity-50">Continue</button>
        ) : (
          <button onClick={finish} className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm">Enter SmartApply</button>
        )}
      </div>
    </AuthShell>
  );
}

function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-accent to-lime text-white relative overflow-hidden p-12 items-center justify-center">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-violet blur-[100px] opacity-40 rounded-full" />
        <div className="relative z-10 max-w-sm">
          <h1 className="text-5xl font-black font-headline leading-tight mb-3">Apply once. Get matched everywhere.</h1>
          <p className="text-white/80">One profile. Smart matching. Fair, blind AI review. Join 15,000+ candidates.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <Link to="/" className="inline-block mb-8"><img src="/logo.webp" alt="SmartApply" className="h-12 w-auto" /></Link>
          <h2 className="text-2xl font-black font-headline mb-1">{title}</h2>
          <p className="text-sm text-ink/60 mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function AuthInput({ icon: Icon, type = 'text', placeholder, value, onChange }) {
  return (
    <div className="relative">
      <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 bg-paper rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-ink" required />
    </div>
  );
}
