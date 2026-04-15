import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, MapPin, Briefcase, Users, Zap, Check, ChevronDown, DollarSign, Calendar, ArrowLeft, CheckCircle, Heart, Plane, Laptop, TrendingUp, Bookmark, Sparkles, Network, Hexagon, Building, BadgeCheck, BookOpen, Lightbulb, LayoutDashboard, BarChart3, Settings, Plus, HelpCircle, Bell, Palette, Terminal, Brain, Filter, Download, Edit2, User, Link as LinkIcon, Globe, Code, Brush, FileText, Trash2 } from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();
  const isRecruiter = location.pathname.startsWith('/recruiter');

  if (isRecruiter) {
    return (
      <div className="flex min-h-screen bg-surface-container-low">
        {/* SideNavBar */}
        <aside className="hidden md:flex flex-col h-screen w-64 bg-slate-50 border-r border-slate-200 py-6 sticky top-0 overflow-y-auto">
          <div className="px-6 mb-8">
            <h1 className="text-lg font-bold text-blue-800 tracking-tight font-headline">Recruiter Portal</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">Enterprise Tier</p>
          </div>
          <div className="flex-1 px-3 space-y-1">
            <Link to="/recruiter" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 border-l-4 border-blue-700 font-medium transition-transform hover:translate-x-1">
              <LayoutDashboard size={18} />
              <span className="text-sm">Dashboard</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 font-medium transition-transform hover:translate-x-1">
              <Briefcase size={18} />
              <span className="text-sm">Active Jobs</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 font-medium transition-transform hover:translate-x-1">
              <Users size={18} />
              <span className="text-sm">Talent Pool</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 font-medium transition-transform hover:translate-x-1">
              <BarChart3 size={18} />
              <span className="text-sm">Analytics</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 font-medium transition-transform hover:translate-x-1">
              <Settings size={18} />
              <span className="text-sm">Settings</span>
            </Link>
          </div>
          <div className="px-3 mt-auto">
            <button className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-3 px-4 rounded-lg font-semibold text-sm shadow-sm hover:opacity-90 transition-all">
              <Plus size={18} />
              Post a New Job
            </button>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <Link to="#" className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:bg-slate-100 font-medium rounded-lg">
                <HelpCircle size={18} />
                <span className="text-sm">Help Center</span>
              </Link>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col">
          <header className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center px-6 py-3 shadow-sm">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-black text-blue-700 tracking-tighter font-headline"><img src="Logo SmartApply dengan lensa pembesar copy.png" alt="logo" width="150" height="50" /></Link>
              <div className="hidden lg:flex items-center bg-surface-container px-4 py-2 rounded-full ghost-border w-96">
                <Search size={14} className="text-slate-400 mr-2" />
                <input className="bg-transparent border-none focus:ring-0 text-sm w-full font-body outline-none" placeholder="Search candidates or jobs..." type="text" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-slate-600 hover:text-blue-600 p-2 relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-tertiary rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold leading-none">Sarah Jenkins</p>
                  <p className="text-xs text-slate-500">Senior Recruiter</p>
                </div>
                <img alt="User Profile Avatar" className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKXXA1J4I_7KQMhjvvZP8r-SssAEJg_72oe_jfITOBhfRQVK2hYKUjmKu4kRzya1BRAfCzWxMnpMRCjwQeXry3kC9C_8kIlLD82MjNvjbHu2oBXwEn5O7gTiQ39qzwwi3t6h1f6UlUrTaz_0sVnOYiYOwGlWGSl27mgXPdMIUL3tf9ZOOJRmJHM02JcPuPdCwbymvC4AZd8HpHdNWbYhZmp9arRq9jO6Tgd1C33vK4zr1JRapKGrxN8w5XeRpV1tgtHolEnM2UCSyn" />
              </div>
            </div>
          </header>
          {children}
          <footer className="mt-auto w-full border-t border-slate-200 bg-slate-50 py-8 px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <span className="font-bold text-slate-900 tracking-tight">SmartApply</span>
                <p className="text-xs font-normal text-slate-500 mt-1">© 2024 SmartApply Editorial Utility. All rights reserved.</p>
              </div>
              <div className="flex gap-8">
                <Link to="#" className="text-sm text-slate-500 hover:text-slate-800 transition-all font-medium">Privacy Policy</Link>
                <Link to="#" className="text-sm text-slate-500 hover:text-slate-800 transition-all font-medium">Terms of Service</Link>
                <Link to="#" className="text-sm text-slate-500 hover:text-slate-800 transition-all font-medium">Cookie Settings</Link>
                <Link to="#" className="text-sm text-slate-500 hover:text-slate-800 transition-all font-medium">Contact Support</Link>
              </div>
            </div>
          </footer>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm">
        <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-black text-blue-700 tracking-tighter font-headline"><img src="Logo SmartApply dengan lensa pembesar copy.png" alt="logo" width="150" height="50" /></Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className={`font-medium transition-colors ${location.pathname === '/' ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-slate-600 hover:text-blue-600'}`}>Discover</Link>
              <Link to="/applications" className={`font-medium transition-colors ${location.pathname === '/applications' ? 'text-blue-700 border-b-2 border-blue-700 pb-1' : 'text-slate-600 hover:text-blue-600'}`}>Applications</Link>
              <Link to="#" className="font-medium text-slate-600 hover:text-blue-600 transition-colors">Resources</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/recruiter" className="hidden md:block text-slate-600 hover:text-blue-700 font-medium px-4 py-2">For Recruiters</Link>
            <Link to="/profile" className="flex items-center gap-2">
               <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white">
                <img alt="User Profile Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcUDah8F7Qnj74J-vw9hWlZiie9dKHQ831T5tsaDA-hG4zlkJT-IjGsFSy14MdPf0WxvMXMYr2vW0Nfd2d8005dFMbzNaEyePTPll-7VFe_ViNLtzwbYixIKFOLGiXmMRFVEZrt9Qr0XvscWP50eMAu8GRnKsoyZIzj6fyV1FNXRHdfU-ITrZaplIeNqweAdbNz4BjS5_eSQs5qtZrnjrTU8DUXRZ51dvK-JhN15MfFRWfZNRmWwKlj4Zr5OqcbnxKDgonFqrX1_gq" />
              </div>
            </Link>
            <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:bg-primary-container transition-all active:scale-95">Sign In</button>
          </div>
        </div>
      </nav>
      <div className="flex-1">
        {children}
      </div>
      <footer className="w-full border-t border-slate-200 bg-slate-50">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full max-w-7xl mx-auto">
          <div className="space-y-4 text-center md:text-left mb-8 md:mb-0">
            <span className="text-xl font-bold text-slate-900">SmartApply</span>
            <p className="text-sm text-slate-500 font-normal">© 2024 SmartApply Editorial Utility. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="#" className="text-sm font-normal text-slate-500 hover:text-slate-800 transition-all underline decoration-blue-500">Privacy Policy</Link>
            <Link to="#" className="text-sm font-normal text-slate-500 hover:text-slate-800 transition-all underline decoration-blue-500">Terms of Service</Link>
            <Link to="#" className="text-sm font-normal text-slate-500 hover:text-slate-800 transition-all underline decoration-blue-500">Cookie Settings</Link>
            <Link to="#" className="text-sm font-normal text-slate-500 hover:text-slate-800 transition-all underline decoration-blue-500">Contact Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
