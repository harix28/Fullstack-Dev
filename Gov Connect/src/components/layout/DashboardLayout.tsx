import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Bell,
  Shield,
  Bookmark,
  User,
  LogOut,
  Settings,
  LayoutDashboard,
  FileText,
  Briefcase,
  Globe2,
  FolderOpen,
  MessageSquare,
  Bot,
  ChevronDown,
  Search,
  Sparkles,
} from 'lucide-react';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import { useAuth } from '@/context/AuthContext';
import { useSaved } from '@/context/SavedContext';
import FloatingAssistantModal from '@/components/common/FloatingAssistantModal';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { savedSchemeIds = [], savedJobIds = [] } = useSaved() || {};
  const totalSaved = savedSchemeIds.length + savedJobIds.length;
  const location = useLocation();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileSidebarOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getPageMeta = () => {
    const path = location.pathname;

    if (path === '/dashboard' || path === '/dashboard/overview') {
      return {
        title: 'Citizen Command Center',
        subtitle: 'Personalized welfare schemes, jobs, and digital document services',
      };
    }
    if (path.includes('jobs')) {
      return {
        title: 'Government Jobs & Recruitment',
        subtitle: 'Verified central and state government vacancy notices & deadlines',
      };
    }
    if (path.includes('documents')) {
      return {
        title: 'Digital Document Vault',
        subtitle: 'Client-side encrypted citizen certificates and identity records',
      };
    }
    if (path.includes('grievances')) {
      return {
        title: 'Grievance Redressal Assistant',
        subtitle: 'Draft CPGRAMS-compliant formal petitions with departmental routing',
      };
    }
    if (path.includes('assistant') || path.includes('ask-sarkar')) {
      return {
        title: 'Ask Sarkar AI Assistant',
        subtitle: 'Bilingual instant guidance for citizen rules and eligibility',
      };
    }
    if (path.includes('notifications')) {
      return {
        title: 'Citizen Notifications & Deadlines',
        subtitle: 'Official updates, closing alerts, and status changes',
      };
    }
    if (path.includes('profile')) {
      return {
        title: 'My Citizen Profile',
        subtitle: 'Demographics, caste category, income, and state eligibility',
      };
    }
    if (path.includes('saved')) {
      return {
        title: 'Saved Items & Bookmarks',
        subtitle: 'Your shortlisted schemes and upcoming job notices',
      };
    }
    if (path.includes('settings')) {
      return {
        title: 'Settings & Security',
        subtitle: 'Account privacy, language preferences, and security settings',
      };
    }

    return {
      title: 'Welfare Schemes Catalogue',
      subtitle: 'Central & State subsidy and assistance schemes matching your profile',
    };
  };

  const getInitials = (name?: string) => {
    if (!name) return 'CS';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const mobileDrawerLinks = [
    { label: 'Overview', icon: LayoutDashboard, href: ROUTES.DASHBOARD },
    { label: 'Welfare Schemes', icon: FileText, href: ROUTES.SCHEMES },
    { label: 'Sarkari Jobs', icon: Briefcase, href: ROUTES.JOBS },
    { label: 'Services Directory', icon: Globe2, href: ROUTES.SERVICES },
    { label: 'Document Vault', icon: FolderOpen, href: ROUTES.DOCUMENTS },
    { label: 'Grievance Redress', icon: MessageSquare, href: ROUTES.GRIEVANCES },
    { label: 'Ask Sarkar AI', icon: Bot, href: ROUTES.ASSISTANT },
  ];

  const { title, subtitle } = getPageMeta();

  return (
    <div className="min-h-screen bg-[#F6F8F6] font-sans text-[#142420]">
      <Sidebar />

      {/* Mobile Slide-Over Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Unified Mobile Slide-Over Drawer */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 transform flex-col border-r border-white/10 bg-gradient-to-b from-[#12312B] via-[#163B34] to-[#102924] shadow-2xl transition-transform duration-300 ease-in-out md:hidden',
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link
            to={ROUTES.DASHBOARD}
            onClick={() => setMobileSidebarOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
              <Shield className="h-5 w-5 text-[#E4A94F]" />
            </div>
            <span className="text-base font-bold text-white">
              Gov<span className="text-[#E4A94F]">Connect</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-xl p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-4">
          <div className="space-y-1">
            <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CBAB0]">
              Citizen Services
            </p>
            {mobileDrawerLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  end={item.href === ROUTES.DASHBOARD}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition',
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#E4A94F]" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-white/10 pt-4">
            <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CBAB0]">
              Account
            </p>
            <Link
              to={ROUTES.PROFILE}
              onClick={() => setMobileSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10"
            >
              <User className="h-4 w-4" />
              <span>My Profile</span>
            </Link>
            <Link
              to={ROUTES.SAVED || '/dashboard/saved'}
              onClick={() => setMobileSidebarOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10"
            >
              <span className="flex items-center gap-3">
                <Bookmark className="h-4 w-4 text-[#E4A94F]" />
                <span>Saved Items</span>
              </span>
              {totalSaved > 0 && (
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-[#E4A94F]">
                  {totalSaved}
                </span>
              )}
            </Link>
            <Link
              to={ROUTES.NOTIFICATIONS}
              onClick={() => setMobileSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10"
            >
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </Link>
            <Link
              to={ROUTES.SETTINGS}
              onClick={() => setMobileSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-bold text-red-300 transition hover:bg-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#DFE6E1]/90 civic-glass px-4 sm:px-6 md:ml-[228px] shadow-2xs">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation drawer"
            className="rounded-xl p-2 text-[#52665E] hover:bg-[#EEF4F0] hover:text-[#173B35] md:hidden"
            onClick={() => setMobileSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-[#142420] sm:text-base">
              {title}
            </h1>
            <p className="hidden truncate text-xs text-[#52665E] sm:block">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search Trigger */}
          <Link
            to={ROUTES.SCHEMES}
            aria-label="Search schemes and services"
            className="flex h-9 w-9 items-center justify-center gap-2 rounded-xl border border-[#DFE6E1] bg-white text-[#52665E] transition hover:border-[#2D6A56] hover:text-[#173B35] sm:w-56 sm:justify-start sm:px-3 shadow-2xs"
          >
            <Search className="h-4 w-4 shrink-0 text-[#7E938B]" />
            <span className="hidden truncate text-xs sm:block text-[#7E938B]">Search schemes & jobs…</span>
            <kbd className="hidden sm:inline-block ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#EEF4F0] text-[#52665E] border border-[#DFE6E1]">
              /
            </kbd>
          </Link>

          {/* Saved Items */}
          <Link
            to={ROUTES.SAVED || '/dashboard/saved'}
            className="hidden items-center gap-1.5 rounded-xl border border-[#DFE6E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#173B35] transition hover:border-[#2D6A56] hover:bg-[#EEF4F0] sm:inline-flex shadow-2xs"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#E4A94F]" />
            <span>Saved</span>
            {totalSaved > 0 && (
              <span className="rounded-full bg-[#EEF4F0] px-1.5 py-0.2 text-[10px] font-bold text-[#173B35]">
                {totalSaved}
              </span>
            )}
          </Link>

          {/* Notifications */}
          <Link
            to={ROUTES.NOTIFICATIONS}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFE6E1] bg-white text-[#52665E] transition hover:border-[#2D6A56] hover:text-[#173B35] shadow-2xs"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#E4A94F] ring-2 ring-white" />
          </Link>

          {/* User Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2 rounded-xl border border-[#DFE6E1] bg-white p-1 pr-2 transition hover:border-[#2D6A56] shadow-2xs cursor-pointer"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#173B35] text-xs font-bold text-white shadow-2xs">
                {getInitials(user?.name)}
              </div>
              <span className="hidden max-w-28 truncate text-xs font-bold text-[#142420] sm:block">
                {user?.name ? user.name.split(' ')[0] : 'Citizen'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#7E938B]" />
            </button>

            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#DFE6E1] bg-white p-2 shadow-xl z-50 text-xs">
                <div className="px-3 py-2 border-b border-[#DFE6E1]">
                  <p className="font-bold text-[#142420] truncate">
                    {user?.name || 'Citizen'}
                  </p>
                  <p className="text-[11px] text-[#7E938B] truncate">
                    {user?.email || 'citizen@govconnect.nic.in'}
                  </p>
                </div>

                <div className="mt-1 space-y-0.5">
                  <Link
                    to={ROUTES.PROFILE}
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-[#142420] hover:bg-[#EEF4F0]"
                  >
                    <User className="h-4 w-4 text-[#2D6A56]" />
                    <span>My Citizen Profile</span>
                  </Link>
                  <Link
                    to={ROUTES.SAVED || '/dashboard/saved'}
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 font-medium text-[#142420] hover:bg-[#EEF4F0]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Bookmark className="h-4 w-4 text-[#E4A94F]" />
                      <span>Saved Items</span>
                    </span>
                    {totalSaved > 0 && (
                      <span className="rounded-full bg-[#EEF4F0] px-2 py-0.5 text-[10px] font-bold text-[#173B35]">
                        {totalSaved}
                      </span>
                    )}
                  </Link>
                  <Link
                    to={ROUTES.SETTINGS}
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-[#142420] hover:bg-[#EEF4F0]"
                  >
                    <Settings className="h-4 w-4 text-[#52665E]" />
                    <span>Settings & Privacy</span>
                  </Link>
                </div>

                <div className="my-1.5 border-t border-[#DFE6E1]" />

                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="pb-24 md:ml-[228px] md:pb-12">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      <MobileNav />
      <FloatingAssistantModal />
    </div>
  );
}
