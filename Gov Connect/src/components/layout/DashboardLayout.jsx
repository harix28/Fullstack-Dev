import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Briefcase, Globe2, FolderOpen, MessageSquare,
  Bot, Shield, Search, Bell, Bookmark, User, Settings, LogOut, ChevronDown,
  Menu, X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSaved } from '@/context/SavedContext';
import FloatingAssistantModal from '@/components/common/FloatingAssistantModal';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';
import useScrolled from '@/utils/useScrolled';

const navigation = [
  { label: 'Overview', icon: LayoutDashboard, href: ROUTES.DASHBOARD },
  { label: 'Schemes', icon: FileText, href: ROUTES.SCHEMES },
  { label: 'Jobs', icon: Briefcase, href: ROUTES.JOBS },
  { label: 'Services', icon: Globe2, href: ROUTES.SERVICES },
  { label: 'Documents', icon: FolderOpen, href: ROUTES.DOCUMENTS },
  { label: 'Grievances', icon: MessageSquare, href: ROUTES.GRIEVANCES },
  { label: 'Ask Sarkar', icon: Bot, href: ROUTES.ASSISTANT },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { savedSchemeIds = [], savedJobIds = [] } = useSaved() || {};
  const totalSaved = savedSchemeIds.length + savedJobIds.length;
  const location = useLocation();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const close = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) setAccountOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') {
        setAccountOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  const initials = (user?.name || 'Citizen').split(' ').filter(Boolean).map(part => part[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen w-full bg-[#F6F8F6] font-sans text-[#142420]">
      <header className={cn('sticky top-0 z-40 w-full top-nav-surface', scrolled && 'top-nav-scrolled')}>
        <div className="flex min-h-16 w-full items-center justify-between gap-2 px-4 sm:gap-10 sm:px-6 lg:px-8">
          <Link to={ROUTES.DASHBOARD} className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173B35] text-white">
              <Shield className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">Gov<span className="text-[#2D6A56]">Connect</span></span>
          </Link>
          <nav aria-label="Citizen navigation" className="hidden min-w-0 items-center gap-4 xl:flex">
            {navigation.map(({ label, icon: Icon, href }) => (
              <NavLink key={href} to={href} end={href === ROUTES.DASHBOARD}
                className={({ isActive }) => cn('flex items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors',
                  isActive ? 'bg-[#E1ECE5] text-[#173B35]' : 'text-[#52665E] hover:bg-[#EEF4F0] hover:text-[#173B35]')}>
                <Icon className="h-4 w-4" />{label}
              </NavLink>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 sm:gap-5">
            <Link to={ROUTES.SCHEMES} aria-label="Search schemes" className="hidden rounded-xl p-2 text-[#52665E] hover:bg-[#EEF4F0] sm:block">
              <Search className="h-5 w-5" />
            </Link>
            <Link to={ROUTES.NOTIFICATIONS} aria-label="Notifications" className="rounded-xl p-2 text-[#52665E] hover:bg-[#EEF4F0]">
              <Bell className="h-5 w-5" />
            </Link>
            <div ref={accountRef} className="relative">
              <button type="button" aria-label="Account menu" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-1 rounded-xl border border-[#DFE6E1] bg-white/80 p-1 text-[#52665E]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#173B35] text-xs font-bold text-white">{initials}</span>
                <ChevronDown className="mr-1 h-4 w-4" />
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#DFE6E1] bg-white p-2 shadow-lg">
                  <p className="truncate px-3 py-2 text-sm font-bold">{user?.name || 'Citizen'}</p>
                  {[{ label: 'My profile', icon: User, href: ROUTES.PROFILE }, { label: 'Saved items' + (totalSaved ? ' (' + totalSaved + ')' : ''), icon: Bookmark, href: ROUTES.SAVED }, { label: 'Settings', icon: Settings, href: ROUTES.SETTINGS }].map(({ label, icon: Icon, href }) => (
                    <Link key={href} to={href} onClick={() => setAccountOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#EEF4F0]">
                      <Icon className="h-4 w-4" />{label}
                    </Link>
                  ))}
                  <button type="button" onClick={logout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-700 hover:bg-red-50"><LogOut className="h-4 w-4" />Sign out</button>
                </div>
              )}
            </div>
            <button type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl p-2 text-[#52665E] hover:bg-[#EEF4F0] xl:hidden">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile citizen navigation" className="grid grid-cols-2 gap-1 border-t border-[#DFE6E1] bg-white/95 px-4 py-3 sm:grid-cols-3 xl:hidden">
            {navigation.map(({ label, icon: Icon, href }) => (
              <NavLink key={href} to={href} end={href === ROUTES.DASHBOARD} onClick={() => setMenuOpen(false)}
                className={({ isActive }) => cn('flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold', isActive ? 'bg-[#E1ECE5]' : 'hover:bg-[#EEF4F0]')}>
                <Icon className="h-4 w-4" />{label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main className="w-full p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
      <FloatingAssistantModal />
    </div>
  );
}
