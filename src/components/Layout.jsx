import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search, Briefcase, Users, LayoutDashboard, BarChart3, Settings, Plus, HelpCircle, Bell,
  CreditCard, Palette, LogOut, UserCog, Kanban
} from 'lucide-react';
import { useStore } from '../store/useStore';
import ToastContainer from './ui/Toast';

export default function Layout({ children }) {
  const location = useLocation();
  const isRecruiterArea = location.pathname.startsWith('/recruiter') || location.pathname.startsWith('/org');
  const isAuthPage = ['/login', '/signup', '/onboarding'].some((p) => location.pathname.startsWith(p));

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-paper">
        {children}
        <ToastContainer />
      </div>
    );
  }

  if (isRecruiterArea) {
    return (
      <div className="flex min-h-screen bg-paper">
        <aside className="hidden md:flex flex-col h-screen w-64 bg-ink text-paper py-6 sticky top-0 overflow-y-auto scrollbar-thin">
          <div className="px-6 mb-8">
            <Link to="/" className="inline-flex items-center">
              <img src="/logo.webp" alt="SmartApply" className="h-10 w-auto" />
            </Link>
            <p className="text-[10px] text-paper/50 font-bold uppercase tracking-[0.2em] mt-3">Recruiter · Premium</p>
          </div>
          <nav className="flex-1 px-3 space-y-1">
            <SideLink to="/recruiter" icon={LayoutDashboard} label="Dashboard" />
            <SideLink to="/recruiter/jobs" icon={Briefcase} label="Active Jobs" />
            <SideLink to="/recruiter/pipeline" icon={Kanban} label="Pipeline" />
            <SideLink to="/recruiter/talent-pool" icon={Users} label="Talent Pool" />
            <SideLink to="/recruiter/analytics" icon={BarChart3} label="Analytics" />
            <div className="pt-4 mt-4 border-t border-paper/15">
              <p className="px-4 text-[10px] font-black text-paper/40 uppercase tracking-[0.2em] mb-2">Organization</p>
              <SideLink to="/org/team" icon={UserCog} label="Team" />
              <SideLink to="/org/branding" icon={Palette} label="Branding" />
              <SideLink to="/org/billing" icon={CreditCard} label="Subscription" />
              <SideLink to="/org/settings" icon={Settings} label="Settings" />
            </div>
          </nav>
          <div className="px-3 mt-4">
            <Link to="/recruiter/jobs/new" className="w-full flex items-center justify-center gap-2 bg-accent text-white py-3 px-4 rounded-xl font-bold text-sm hover:bg-lime hover:text-ink transition-colors">
              <Plus size={18} />
              Post a New Job
            </Link>
            <Link to="/help" className="mt-4 flex items-center gap-3 px-4 py-2 text-paper/60 hover:bg-paper/10 hover:text-paper font-medium rounded-lg transition-colors">
              <HelpCircle size={18} />
              <span className="text-sm">Help Center</span>
            </Link>
          </div>
        </aside>
        <main className="flex-1 flex flex-col min-w-0">
          <RecruiterHeader />
          <div className="flex-1">{children}</div>
          <Footer />
        </main>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <CandidateNav />
      <div className="flex-1">{children}</div>
      <Footer />
      <ToastContainer />
    </div>
  );
}

function SideLink({ to, icon: Icon, label, exact }) {
  const location = useLocation();
  const active = exact ? location.pathname === to : location.pathname === to || location.pathname.startsWith(to + '/');
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold transition-all ${
        active
          ? 'bg-paper text-ink'
          : 'text-paper/60 hover:text-paper hover:translate-x-1'
      }`}
    >
      <Icon size={18} />
      <span className="text-sm">{label}</span>
    </Link>
  );
}

function CandidateNav() {
  const location = useLocation();
  const user = useStore((s) => s.user);
  const isAuthed = useStore((s) => s.isAuthed);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const logout = useStore((s) => s.logout);
  const unread = useStore((s) => s.notifications.filter((n) => !n.read).length);
  const saved = useStore((s) => s.savedJobIds.length);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="inline-flex items-center">
            <img src="/logo.webp" alt="SmartApply" className="h-10 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" label="Discover" active={location.pathname === '/'} />
            <NavLink to="/applications" label="Applications" active={location.pathname.startsWith('/applications')} />
            <NavLink to="/saved" label={`Saved${saved ? ` (${saved})` : ''}`} active={location.pathname === '/saved'} />
            <NavLink to="/resources" label="Resources" active={location.pathname === '/resources'} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/recruiter" className="hidden md:block text-ink/60 hover:text-ink font-medium px-3 py-2 text-sm">For Recruiters</Link>
          {isAuthed ? (
            <>
              <Link to="/notifications" className="relative p-2 text-ink/70 hover:text-accent transition-colors">
                <Bell size={20} />
                {unread > 0 && <span className="absolute top-1 right-1 w-4 h-4 text-[9px] font-black bg-accent text-white rounded-full flex items-center justify-center">{unread}</span>}
              </Link>
              <div className="relative">
                <button onClick={() => setMenuOpen((v) => !v)} className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-ink overflow-hidden border-2 border-paper">
                    <img alt={user?.name} className="w-full h-full object-cover" src={user?.avatar} />
                  </div>
                </button>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-ink/10 z-50 py-2">
                      <div className="px-4 py-2 border-b border-ink/10">
                        <p className="text-sm font-bold text-ink">{user?.name}</p>
                        <p className="text-xs text-ink/60">{user?.email}</p>
                      </div>
                      <MenuItem to="/profile" label="Profile & CV" onClick={() => setMenuOpen(false)} />
                      <MenuItem to="/settings" label="Settings" onClick={() => setMenuOpen(false)} />
                      <MenuItem to="/billing" label="Billing" onClick={() => setMenuOpen(false)} />
                      <div className="border-t border-ink/10 my-1" />
                      <button
                        onClick={() => { logout(); setMenuOpen(false); navigate('/login'); }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-ink hover:bg-paper"
                      >
                        <LogOut size={14} /> Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="text-ink/60 hover:text-ink font-medium px-3 py-2 text-sm">Sign in</Link>
              <Link to="/signup" className="btn-ink rounded-xl px-5 py-2.5 font-bold text-sm tracking-wide">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, label, active }) {
  return (
    <Link
      to={to}
      className={`relative text-sm font-semibold px-3 py-2 rounded-lg transition-colors ${
        active ? 'text-ink' : 'text-ink/60 hover:text-ink'
      }`}
    >
      {label}
      {active && <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-accent rounded-full" />}
    </Link>
  );
}

function MenuItem({ to, label, onClick }) {
  return <Link to={to} onClick={onClick} className="block px-4 py-2 text-sm text-ink hover:bg-paper">{label}</Link>;
}

function RecruiterHeader() {
  const notifications = useStore((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read).length;
  const user = useStore((s) => s.user);
  return (
    <header className="glass-nav sticky top-0 z-40 flex justify-between items-center px-6 py-3">
      <div className="flex items-center gap-8">
        <Link to="/" className="inline-flex items-center">
          <img src="/logo.webp" alt="SmartApply" className="h-10 w-auto" />
        </Link>
        <div className="hidden lg:flex items-center bg-white border border-ink/10 px-4 py-2 rounded-full w-96">
          <Search size={14} className="text-ink/40 mr-2" />
          <input className="bg-transparent text-sm w-full outline-none placeholder:text-ink/40" placeholder="Search candidates or jobs..." type="text" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/notifications" className="text-ink/70 hover:text-accent p-2 relative transition-colors">
          <Bell size={20} />
          {unread > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-accent rounded-full" />}
        </Link>
        <div className="flex items-center gap-3 pl-4 border-l border-ink/10">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-none">{user?.name || 'Sarah Jenkins'}</p>
            <p className="text-xs text-ink/50">{user?.role === 'recruiter' ? 'Senior Recruiter' : 'Candidate view'}</p>
          </div>
          <img alt={user?.name} className="w-10 h-10 rounded-full object-cover border-2 border-ink" src={user?.avatar || 'https://i.pravatar.cc/80?u=sarah'} />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const location = useLocation();
  const isRecruiterArea = location.pathname.startsWith('/recruiter') || location.pathname.startsWith('/org');
  return (
    <footer className="w-full border-t border-ink/10 bg-paper">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-5 w-full max-w-7xl mx-auto gap-3">
        <div className="space-y-1 text-center md:text-left">
          <img src="/logo.webp" alt="SmartApply" className="h-8 w-auto" />
          <p className="text-sm text-ink/50">© 2026 SmartApply. Apply once, get matched everywhere.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-ink/60">
          {isRecruiterArea && (
            <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ink text-paper font-bold text-sm hover:bg-accent transition-colors">
              <Briefcase size={14} /> For Candidates
            </Link>
          )}
          <Link to="#" className="hover:text-accent transition-colors">Privacy</Link>
          <Link to="#" className="hover:text-accent transition-colors">Terms</Link>
          <Link to="#" className="hover:text-accent transition-colors">Cookies</Link>
          <Link to="#" className="hover:text-accent transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
