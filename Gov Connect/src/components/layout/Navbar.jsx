import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Shield,
  Bell,
  Menu,
  X,
  LogOut,
  User,
  LayoutDashboard,
  Settings,
  Bookmark,
  ArrowRight,
  Globe,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';
import useScrolled from '@/utils/useScrolled';

export default function Navbar() {
  const scrolled = useScrolled();
  const { isAuthenticated, user, logout } = useAuth();
  const { language, setLanguage, isHindi } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate(ROUTES.HOME);
  };

  const getInitials = (name) => {
    if (!name) return 'CS';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const isPublicPage = location.pathname === '/' || location.pathname === '/about';

  return (
    <header className="sticky top-0 z-40 w-full font-sans">
      {/* ── National Tricolor Accent Ribbon ── */}
      <div className="h-1 w-full grid grid-cols-3">
        <div className="h-full bg-[#FF9933]" />
        <div className="h-full bg-white" />
        <div className="h-full bg-[#138808]" />
      </div>

      {/* ── Top Government / Civic Identity Bar ── */}
      <div className="bg-[#12312B] text-white/85 text-[11px] font-medium border-b border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5 tracking-wide">
            <span className="inline-block w-2 h-2 rounded-full bg-[#E4A94F]" />
            <span className="font-bold text-white">GovConnect</span>
            <span className="text-white/40">•</span>
            <span className="text-white/80 hidden sm:inline">
              National Unified Citizen Entitlements & Services Portal
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/10 text-[10px] text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Direct Benefit Transfer (DBT) Mapped
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="tel:1800110040"
              className="hidden md:inline-flex items-center gap-1 text-[11px] text-[#E4A94F] hover:underline"
            >
              <span>📞 1800-11-0040</span>
              <span className="text-white/50 text-[10px]">(Toll-Free 24x7)</span>
            </a>

            {/* Language Switcher */}
            <div className="inline-flex items-center rounded-md bg-white/10 p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={cn(
                  'px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer',
                  language === 'en'
                    ? 'bg-[#E4A94F] text-[#12312B]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={cn(
                  'px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer',
                  language === 'hi'
                    ? 'bg-[#E4A94F] text-[#12312B]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Navigation Bar ── */}
      <nav className={cn('top-nav-surface', scrolled && 'top-nav-scrolled')}>
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-10">
          {/* Brand Logo */}
            <div className="flex items-center gap-10">
            <Link
              to={isAuthenticated ? ROUTES.DASHBOARD : ROUTES.HOME}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#173B35] flex items-center justify-center text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl text-[#142420] tracking-tight">
                    Gov<span className="text-[#2D6A56]">Connect</span>
                  </span>
                  <span className="hidden sm:inline px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#EEF4F0] text-[#173B35] border border-[#DFE6E1]">
                    PORTAL
                  </span>
                </div>
                <span className="hidden sm:inline text-[10px] text-[#52665E] font-medium tracking-tight">
                  Single Citizen Gateway
                </span>
              </div>
            </Link>

            {/* Public Page Quick Links */}
            {isPublicPage && (
              <div className="hidden lg:flex items-center gap-6 pl-8 text-sm font-semibold text-[#52665E]">
                <a
                  href="#services"
                  className="px-3 py-1.5 rounded-lg hover:text-[#173B35] hover:bg-[#EEF4F0] transition-colors"
                >
                  Services
                </a>
                <a
                  href="#motive"
                  className="px-3 py-1.5 rounded-lg hover:text-[#173B35] hover:bg-[#EEF4F0] transition-colors"
                >
                  Why GovConnect
                </a>
                <a
                  href="#how-it-works"
                  className="px-3 py-1.5 rounded-lg hover:text-[#173B35] hover:bg-[#EEF4F0] transition-colors"
                >
                  How It Works
                </a>
                <a
                  href="#faq"
                  className="px-3 py-1.5 rounded-lg hover:text-[#173B35] hover:bg-[#EEF4F0] transition-colors"
                >
                  FAQ
                </a>
              </div>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link to="/demo-profile" className="hidden whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold text-[#173B35] hover:bg-[#EEF4F0] lg:inline-flex">Demo Profile</Link>
            <Link to="/ask-sarkar" className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#EEF4F0] px-3 py-2 text-xs font-bold text-[#173B35] hover:bg-[#DFE6E1] sm:inline-flex">
              <Sparkles className="h-4 w-4" />Ask Sarkar
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  to={ROUTES.DASHBOARD}
                  className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#173B35] text-white font-semibold text-xs hover:bg-[#12312B] transition-all shadow-xs"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Citizen Dashboard</span>
                  <ArrowRight className="w-3 h-3 ml-0.5 opacity-80" />
                </Link>

                <Link
                  to={ROUTES.SAVED || '/dashboard/saved'}
                  className="p-2 text-[#52665E] hover:text-[#173B35] rounded-xl hover:bg-[#EEF4F0] transition-colors"
                  title="Saved Items"
                >
                  <Bookmark className="w-4 h-4" />
                </Link>

                <Link
                  to={ROUTES.NOTIFICATIONS}
                  className="relative p-2 text-[#52665E] hover:text-[#173B35] rounded-xl hover:bg-[#EEF4F0] transition-colors"
                  title="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#E4A94F] ring-2 ring-white" />
                </Link>

                {/* User Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center justify-center h-9 w-9 rounded-xl bg-[#173B35] text-white font-bold text-xs ring-2 ring-[#DFE6E1] hover:ring-[#2D6A56] transition shadow-xs cursor-pointer"
                  >
                    {getInitials(user?.name)}
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl py-2 border border-[#DFE6E1] text-xs font-medium z-50">
                      <div className="px-4 py-2.5 border-b border-[#DFE6E1]">
                        <p className="font-bold text-[#142420] truncate">
                          {user?.name || 'Citizen'}
                        </p>
                        <p className="text-[11px] text-[#7E938B] truncate">
                          {user?.email || 'citizen@govconnect.nic.in'}
                        </p>
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                          Verified Citizen
                        </span>
                      </div>

                      <div className="py-1">
                        <Link
                          to={ROUTES.DASHBOARD}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-[#142420] hover:bg-[#F2F6F3] font-semibold"
                        >
                          <LayoutDashboard className="h-4 w-4 text-[#173B35]" />
                          Citizen Dashboard
                        </Link>
                        <Link
                          to={ROUTES.PROFILE}
                          className="flex items-center gap-2.5 px-4 py-2 text-[#142420] hover:bg-[#F2F6F3]"
                        >
                          <User className="h-4 w-4 text-[#52665E]" />
                          Citizen Profile
                        </Link>
                        <Link
                          to={ROUTES.SAVED || '/dashboard/saved'}
                          className="flex items-center gap-2.5 px-4 py-2 text-[#142420] hover:bg-[#F2F6F3]"
                        >
                          <Bookmark className="h-4 w-4 text-[#E4A94F]" />
                          Saved Items
                        </Link>
                        <Link
                          to={ROUTES.SETTINGS}
                          className="flex items-center gap-2.5 px-4 py-2 text-[#142420] hover:bg-[#F2F6F3]"
                        >
                          <Settings className="h-4 w-4 text-[#52665E]" />
                          Settings
                        </Link>
                      </div>

                      <div className="border-t border-[#DFE6E1] my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-red-600 hover:bg-red-50 text-left font-semibold cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to={ROUTES.LOGIN}
                  className="px-4 py-2 text-xs font-semibold text-[#173B35] border border-[#DFE6E1] hover:bg-[#EEF4F0] rounded-xl transition-colors shadow-2xs"
                >
                  Sign In
                </Link>
                <Link
                  to={ROUTES.REGISTER}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#173B35] hover:bg-[#12312B] rounded-xl transition-all shadow-xs"
                >
                  <span>Register</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#52665E] hover:text-[#142420] rounded-xl hover:bg-[#EEF4F0]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slideout */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#DFE6E1] px-4 pt-3 pb-6 space-y-2">
            <Link to="/demo-profile" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#173B35] hover:bg-[#EEF4F0]">Demo Profile</Link>
            <Link to="/ask-sarkar" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl bg-[#EEF4F0] px-3 py-2 text-sm font-semibold text-[#173B35]">Ask Sarkar AI</Link>
            {isPublicPage && (
              <div className="space-y-1 pb-3 border-b border-[#DFE6E1]">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#142420] hover:bg-[#EEF4F0]"
                >
                  Citizen Services
                </a>
                <a
                  href="#motive"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#142420] hover:bg-[#EEF4F0]"
                >
                  Problem & Motive
                </a>
                <a
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#142420] hover:bg-[#EEF4F0]"
                >
                  How It Works
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#142420] hover:bg-[#EEF4F0]"
                >
                  Frequently Asked Questions
                </a>
              </div>
            )}

            {isAuthenticated ? (
              <div className="space-y-1 pt-2">
                <Link
                  to={ROUTES.DASHBOARD}
                  className="block px-3 py-2.5 rounded-xl text-xs font-bold bg-[#173B35] text-white"
                >
                  Open Citizen Dashboard
                </Link>
                <Link
                  to={ROUTES.PROFILE}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#142420] hover:bg-[#EEF4F0]"
                >
                  My Profile
                </Link>
                <Link
                  to={ROUTES.SAVED || '/dashboard/saved'}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#142420] hover:bg-[#EEF4F0]"
                >
                  Saved Items
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full mt-2 py-2 text-center text-xs font-bold text-red-600 bg-red-50 rounded-xl"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  to={ROUTES.LOGIN}
                  className="w-full py-2.5 text-center text-xs font-semibold text-[#173B35] border border-[#DFE6E1] rounded-xl hover:bg-[#EEF4F0]"
                >
                  Sign In to Account
                </Link>
                <Link
                  to={ROUTES.REGISTER}
                  className="w-full py-2.5 text-center text-xs font-semibold text-white bg-[#173B35] rounded-xl hover:bg-[#12312B]"
                >
                  Register New Citizen Profile
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
