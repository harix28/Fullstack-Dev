import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Globe2,
  FolderOpen,
  MoreHorizontal,
  X,
  MessageSquare,
  Bot,
  Bell,
  Bookmark,
  User,
  Settings,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSaved } from '@/context/SavedContext';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';

export default function MobileNav() {
  const { user, logout } = useAuth();
  const { savedSchemeIds = [], savedJobIds = [] } = useSaved() || {};
  const totalSaved = savedSchemeIds.length + savedJobIds.length;
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const mainItems = [
    {
      label: 'Overview',
      icon: LayoutDashboard,
      href: ROUTES.DASHBOARD || '/dashboard',
    },
    {
      label: 'Schemes',
      icon: FileText,
      href: ROUTES.SCHEMES || '/dashboard/schemes',
    },
    {
      label: 'Jobs',
      icon: Briefcase,
      href: ROUTES.JOBS || '/dashboard/jobs',
    },
    {
      label: 'Vault',
      icon: FolderOpen,
      href: ROUTES.DOCUMENTS || '/dashboard/documents',
    },
    {
      label: 'Grievance',
      icon: MessageSquare,
      href: ROUTES.GRIEVANCES || '/dashboard/grievances',
    },
  ];

  const moreItems = [
    {
      label: 'Services Directory',
      hint: 'Browse citizen services',
      icon: Globe2,
      href: ROUTES.SERVICES || '/dashboard/services',
    },
    {
      label: 'Ask Sarkar AI',
      hint: 'Instant public service assistant',
      icon: Bot,
      href: ROUTES.ASSISTANT || '/dashboard/assistant',
    },
    {
      label: 'My Citizen Profile',
      hint: 'Manage eligibility & details',
      icon: User,
      href: ROUTES.PROFILE || '/dashboard/profile',
    },
    {
      label: 'Saved Items',
      hint: 'Bookmarked schemes & jobs',
      icon: Bookmark,
      href: ROUTES.SAVED || '/dashboard/saved',
      badge: totalSaved > 0 ? totalSaved : undefined,
    },
    {
      label: 'Notifications',
      hint: 'Alerts and deadline reminders',
      icon: Bell,
      href: ROUTES.NOTIFICATIONS || '/dashboard/notifications',
    },
    {
      label: 'Settings',
      hint: 'Language, security & preferences',
      icon: Settings,
      href: ROUTES.SETTINGS || '/dashboard/settings',
    },
  ];

  const handleNavigation = (href) => {
    navigate(href);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logout();
    setDrawerOpen(false);
    navigate(ROUTES.HOME || '/');
  };

  return (
    <>
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0F2924]/45 backdrop-blur-xs md:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Bottom Sheet Drawer */}
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl border-t border-[#DFE6E1] bg-[#FAFBF9] pb-20 shadow-xl transition-transform duration-300 ease-out md:hidden',
          drawerOpen ? 'translate-y-0' : 'translate-y-full'
        )}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-[#D5DFD9]" />

        <div className="p-4">
          <div className="mb-3 flex items-center justify-between border-b border-[#E8EEEA] pb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#173B35] text-xs font-bold text-white">
                {user?.name?.slice(0, 2).toUpperCase() || 'CS'}
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1B2C28]">
                  {user?.name || 'Citizen Account'}
                </h3>
                <p className="text-[11px] text-[#687872]">
                  {user?.state || 'GovConnect Citizen Portal'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="rounded-xl p-1.5 text-[#687872] hover:bg-[#EEF3EF] hover:text-[#1B2C28]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-1">
            {moreItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavigation(item.href)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[#EEF3EF]"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#235344] shadow-2xs">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#1B2C28]">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-[#687872]">
                        {item.hint}
                      </span>
                    </span>
                  </span>

                  <span className="flex items-center gap-2">
                    {item.badge && (
                      <span className="rounded-full bg-[#EAF2ED] px-2 py-0.5 text-xs font-bold text-[#235344]">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="h-4 w-4 text-[#889690]" />
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50/70 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Tab Bar */}
      <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-[#DFE6E1] bg-white/95 px-1.5 backdrop-blur-md md:hidden">
        {mainItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.href}
              end={item.label === 'Overview'}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex flex-1 flex-col items-center justify-center gap-1 py-1 transition-colors',
                  isActive ? 'text-[#173B35]' : 'text-[#7C8B85]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'flex h-7 w-11 items-center justify-center rounded-full transition-colors',
                      isActive ? 'bg-[#173B35] text-[#E4A94F]' : 'bg-transparent'
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-[10px] font-semibold">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={() => setDrawerOpen(!drawerOpen)}
          className={cn(
            'flex flex-1 flex-col items-center justify-center gap-1 py-1 transition-colors',
            drawerOpen ? 'text-[#173B35]' : 'text-[#7C8B85]'
          )}
        >
          <span
            className={cn(
              'relative flex h-7 w-11 items-center justify-center rounded-full transition-colors',
              drawerOpen ? 'bg-[#EAF2ED] text-[#173B35]' : 'bg-transparent'
            )}
          >
            <MoreHorizontal className="h-5 w-5" />
            {totalSaved > 0 && (
              <span className="absolute right-1.5 top-1 h-2 w-2 rounded-full bg-[#E4A94F]" />
            )}
          </span>
          <span className="text-[10px] font-semibold">More</span>
        </button>
      </nav>
    </>
  );
}
