import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Globe2,
  FolderOpen,
  MessageSquare,
  Bot,
  Bell,
  Settings,
  Shield,
  Bookmark,
  User,
  Sparkles,
  ChevronRight,
  LucideIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSaved } from '@/context/SavedContext';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';

interface NavItem {
  label: string;
  icon: LucideIcon;
  href: string;
  badge?: string;
  count?: number;
}

export default function Sidebar() {
  const { user } = useAuth();
  const { savedSchemeIds = [], savedJobIds = [] } = useSaved() || {};
  const totalSaved = savedSchemeIds.length + savedJobIds.length;
  const profileCompletion = Math.min(user?.profileCompletion || 85, 100);

  const primaryNavItems: NavItem[] = [
    { label: 'Overview', icon: LayoutDashboard, href: ROUTES.DASHBOARD },
    { label: 'Welfare Schemes', icon: FileText, href: ROUTES.SCHEMES },
    { label: 'Sarkari Jobs', icon: Briefcase, href: ROUTES.JOBS },
    { label: 'Services Directory', icon: Globe2, href: ROUTES.SERVICES },
    { label: 'Document Vault', icon: FolderOpen, href: ROUTES.DOCUMENTS },
    { label: 'Grievance Redressal', icon: MessageSquare, href: ROUTES.GRIEVANCES },
    {
      label: 'Ask Sarkar AI',
      icon: Bot,
      href: ROUTES.ASSISTANT,
      badge: 'AI',
    },
  ];

  const secondaryNavItems: NavItem[] = [
    { label: 'Citizen Profile', icon: User, href: ROUTES.PROFILE },
    {
      label: 'Saved Bookmarks',
      icon: Bookmark,
      href: ROUTES.SAVED || '/dashboard/saved',
      count: totalSaved > 0 ? totalSaved : undefined,
    },
    { label: 'Notifications', icon: Bell, href: ROUTES.NOTIFICATIONS },
    { label: 'Settings & Security', icon: Settings, href: ROUTES.SETTINGS },
  ];

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-full w-[228px] flex-col border-r border-white/10 bg-gradient-to-b from-[#12312B] via-[#163B34] to-[#102924] font-sans md:flex shadow-sm">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <Link to={ROUTES.DASHBOARD} className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white shadow-xs transition-transform group-hover:scale-105">
            <Shield className="h-5 w-5 text-[#E4A94F]" />
          </div>
          <div>
            <span className="block text-base font-bold leading-none tracking-tight text-white">
              Gov<span className="text-[#E4A94F]">Connect</span>
            </span>
            <span className="mt-1 block text-[9px] font-bold tracking-wider uppercase text-white/60">
              Citizen Portal
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4 scrollbar-thin">
        <div>
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CBAB0]">
            Citizen Services
          </p>
          <div className="space-y-1">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  end={item.href === ROUTES.DASHBOARD}
                  className={({ isActive }) =>
                    cn(
                      'group relative flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-150',
                      isActive
                        ? 'bg-white/15 text-white shadow-xs'
                        : 'text-white/75 hover:bg-white/8 hover:text-white'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0 transition-colors',
                            isActive
                              ? 'text-[#E4A94F]'
                              : 'text-white/60 group-hover:text-white'
                          )}
                        />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={cn(
                            'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[9px] font-extrabold',
                            isActive
                              ? 'bg-[#E4A94F] text-[#12312B]'
                              : 'bg-white/10 text-[#E4A94F]'
                          )}
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CBAB0]">
            Citizen Workspace
          </p>
          <div className="space-y-1">
            {secondaryNavItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-150',
                      isActive
                        ? 'bg-white/15 text-white shadow-xs'
                        : 'text-white/75 hover:bg-white/8 hover:text-white'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0 transition-colors',
                            isActive
                              ? 'text-[#E4A94F]'
                              : 'text-white/60 group-hover:text-white'
                          )}
                        />
                        <span>{item.label}</span>
                      </div>
                      {item.count ? (
                        <span
                          className={cn(
                            'flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold',
                            isActive
                              ? 'bg-[#E4A94F] text-[#12312B]'
                              : 'bg-white/15 text-[#E4A94F]'
                          )}
                        >
                          {item.count}
                        </span>
                      ) : null}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom Profile Card */}
      <div className="border-t border-white/10 p-3 space-y-2">
        <Link
          to={ROUTES.PROFILE}
          className="group block rounded-xl border border-white/10 bg-white/[0.06] p-2.5 transition hover:bg-white/10"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-xs font-bold text-white ring-1 ring-white/20">
              {user?.name?.slice(0, 2).toUpperCase() || 'CS'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">
                {user?.name || 'Citizen'}
              </p>
              <p className="truncate text-[10px] text-white/60">
                {user?.state || 'Verified citizen'}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5" />
          </div>

          <div className="mt-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-white/80">
              <span>Profile Readiness</span>
              <span className="text-[#E4A94F] font-bold">{profileCompletion}%</span>
            </div>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#E4A94F] transition-all duration-300"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
          </div>
        </Link>
      </div>
    </aside>
  );
}
