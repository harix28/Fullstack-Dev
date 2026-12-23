import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Bot,
  CalendarClock,
  ChevronRight,
  Clock3,
  FileText,
  FolderOpen,
  MapPin,
  MessageSquare,
  Search,
  Shield,
  Sparkles,
  LucideIcon,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import ROUTES from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';
import { useSaved } from '@/context/SavedContext';
import { getSchemes } from '@/services/schemes';
import { getJobs } from '@/services/jobs';
import { LoadingSkeleton } from '@/components/ui';
import { AdminDataStatusModal } from '@/components/common/AiResponseWidgets';

interface QuickLink {
  label: string;
  hint: string;
  badge: string;
  icon: LucideIcon;
  href: string;
  accent: string;
}

const quickLinks: QuickLink[] = [
  {
    label: 'Browse Schemes',
    hint: 'Subsidies, pensions & welfare grants',
    badge: '50+ Verified',
    icon: FileText,
    href: ROUTES.SCHEMES,
    accent: 'bg-emerald-50 text-emerald-800 border-emerald-200/60',
  },
  {
    label: 'Sarkari Jobs',
    hint: 'Central & state recruitment notices',
    badge: '200+ Openings',
    icon: Briefcase,
    href: ROUTES.JOBS,
    accent: 'bg-[#EEF4F0] text-[#173B35] border-[#DFE6E1]',
  },
  {
    label: 'Document Vault',
    hint: 'Verified IDs & certificates with OCR',
    badge: 'Encrypted',
    icon: FolderOpen,
    href: ROUTES.DOCUMENTS,
    accent: 'bg-amber-50 text-amber-900 border-amber-200/70',
  },
  {
    label: 'Grievance Redress',
    hint: 'Draft & route formal complaints',
    badge: 'CPGRAMS Format',
    icon: MessageSquare,
    href: ROUTES.GRIEVANCES,
    accent: 'bg-blue-50 text-blue-800 border-blue-200/70',
  },
];

const popularTags = ['All', 'Scholarship', 'Housing & Energy', 'Healthcare', 'MSME', 'Agriculture'];

export default function DashboardOverview() {
  const { user } = useAuth();
  const {
    isSchemeSaved,
    toggleSaveScheme,
    isJobSaved,
    toggleSaveJob,
    savedSchemeIds = [],
    savedJobIds = [],
  } = useSaved() || {};
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [isAdminStatusOpen, setIsAdminStatusOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchScope, setSearchScope] = useState<'schemes' | 'jobs'>('schemes');
  const [allSchemes, setAllSchemes] = useState<any[]>([]);
  const [allJobs, setAllJobs] = useState<any[]>([]);
  const [catalogueError, setCatalogueError] = useState('');

  useEffect(() => {
    let active = true;

    Promise.all([getSchemes(), getJobs()])
      .then(([schemeItems, jobItems]) => {
        if (!active) return;
        setAllSchemes(Array.isArray(schemeItems) ? schemeItems : []);
        setAllJobs(Array.isArray(jobItems) ? jobItems : []);
      })
      .catch((error) => {
        if (active) setCatalogueError(error?.message || 'Unable to fetch listings');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const schemes = useMemo(() => allSchemes.slice(0, 3), [allSchemes]);
  const jobs = useMemo(() => allJobs.slice(0, 3), [allJobs]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.name ? user.name.split(' ')[0] : 'Citizen';

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = searchKeyword.trim();
    if (!trimmed) return;

    const baseRoute =
      searchScope === 'jobs'
        ? ROUTES.JOBS || '/dashboard/jobs'
        : ROUTES.SCHEMES || '/dashboard/schemes';
    navigate(`${baseRoute}?search=${encodeURIComponent(trimmed)}`);
  };

  const handleTagClick = (tag: string) => {
    const baseRoute = ROUTES.SCHEMES || '/dashboard/schemes';
    navigate(tag === 'All' ? baseRoute : `${baseRoute}?search=${encodeURIComponent(tag)}`);
  };

  const upcomingDeadlines = useMemo(() => {
    const now = Date.now();
    return [
      ...allSchemes
        .filter((item) => item.deadline)
        .map((item) => ({ ...item, type: 'scheme' })),
      ...allJobs
        .filter((item) => item.applicationDeadline)
        .map((item) => ({
          ...item,
          type: 'job',
          deadline: item.applicationDeadline,
        })),
    ]
      .filter((item) => {
        const timestamp = new Date(item.deadline).getTime();
        return Number.isFinite(timestamp) && timestamp >= now;
      })
      .sort(
        (a, b) =>
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      )
      .slice(0, 4);
  }, [allSchemes, allJobs]);

  const profileCompletion = Math.min(user?.profileCompletion || 85, 100);
  const totalSaved = savedSchemeIds.length + savedJobIds.length;
  const savedListings = [
    ...allSchemes
      .filter((item) => savedSchemeIds.includes(item.id))
      .map((item) => ({ ...item, kind: 'Scheme', href: `/schemes/${item.id}` })),
    ...allJobs
      .filter((item) => savedJobIds.includes(item.id))
      .map((item) => ({ ...item, kind: 'Job', href: `/jobs/${item.id}` })),
  ].slice(0, 3);

  const ringCircumference = 2 * Math.PI * 28;
  const ringOffset =
    ringCircumference - (profileCompletion / 100) * ringCircumference;

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-12 font-sans text-[#142420]">
      {/* ── 1. TOP HERO BANNER & PROFILE READINESS ── */}
      <section className="grid gap-4 lg:grid-cols-12 items-stretch">
        {/* Left Hero Card */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#12312B] via-[#173B35] to-[#1F4E45] p-6 text-white shadow-sm flex flex-col justify-between">
          {/* Subtle Ambient Decorative Glows */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#E4A94F]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#2D6A56]/20 blur-2xl" />

          <div className="relative z-10 space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#E4A94F]" />
                <span>Unified Citizen Gateway</span>
                {user?.state && (
                  <>
                    <span className="text-white/30">•</span>
                    <span className="text-white/90 font-semibold">{user.state}</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {greeting}, {firstName}.
              </h1>
              <p className="mt-1 max-w-xl text-xs sm:text-sm leading-relaxed text-white/80">
                Discover welfare benefits, sarkari recruitments, and track official submissions tailored to your demographic profile.
              </p>
            </div>

            {/* Quick Unified Search Bar */}
            <div className="pt-1">
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-black/10"
              >
                <div className="flex flex-1 items-center gap-2.5 px-2">
                  <Search className="h-4 w-4 shrink-0 text-[#7E938B]" />
                  <input
                    value={searchKeyword}
                    onChange={(event) => setSearchKeyword(event.target.value)}
                    placeholder={
                      searchScope === 'jobs'
                        ? 'Search government recruitment notices, departments…'
                        : 'Search schemes, scholarships, subsidies, loans…'
                    }
                    aria-label="Search citizen portal"
                    className="min-w-0 flex-1 bg-transparent py-1.5 text-xs sm:text-sm text-[#142420] outline-none placeholder:text-[#7E938B]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#DFE6E1] pt-2 sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0">
                  <div className="inline-flex rounded-xl bg-[#F6F8F6] p-1 border border-[#DFE6E1]/60">
                    <button
                      type="button"
                      onClick={() => setSearchScope('schemes')}
                      className={cn(
                        'rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer',
                        searchScope === 'schemes'
                          ? 'bg-white text-[#173B35] shadow-2xs'
                          : 'text-[#52665E] hover:text-[#173B35]'
                      )}
                    >
                      Schemes
                    </button>
                    <button
                      type="button"
                      onClick={() => setSearchScope('jobs')}
                      className={cn(
                        'rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer',
                        searchScope === 'jobs'
                          ? 'bg-white text-[#173B35] shadow-2xs'
                          : 'text-[#52665E] hover:text-[#173B35]'
                      )}
                    >
                      Jobs
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#E4A94F] px-4 py-2 text-xs sm:text-sm font-bold text-[#12312B] transition hover:bg-[#D99A3E] cursor-pointer shadow-xs"
                  >
                    <span>Search</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Popular Query Filter Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="mr-1 text-white/60 text-[11px]">Popular:</span>
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagClick(tag)}
                    className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/85 transition hover:bg-white/20 cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Citizen Profile Readiness Card */}
        <div className="lg:col-span-4 rounded-2xl border border-[#DFE6E1] bg-white p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#DFE6E1]">
              <div>
                <h2 className="text-sm font-bold text-[#142420]">Citizen Profile Readiness</h2>
                <p className="text-[11px] text-[#52665E]">Eligibility matching score</p>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-800 border border-emerald-200/60">
                Verified
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              {/* Circular Meter */}
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                <svg className="h-20 w-20 -rotate-90 transform" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="5"
                    fill="transparent"
                    className="text-[#EEF4F0]"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="text-[#2D6A56] transition-all duration-500"
                  />
                </svg>
                <span className="absolute text-sm font-extrabold text-[#142420]">
                  {profileCompletion}%
                </span>
              </div>

              {/* Counts Breakdown */}
              <div className="min-w-0 flex-1 space-y-1.5">
                {[
                  { label: 'Matching Schemes', value: allSchemes.length || '50+' },
                  { label: 'Recruitment Notices', value: allJobs.length || '200+' },
                  { label: 'Saved Bookmarks', value: totalSaved },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl bg-[#F6F8F6] px-3 py-1.5 border border-[#DFE6E1]/50"
                  >
                    <span className="text-[11px] text-[#52665E] font-medium">{item.label}</span>
                    <span className="text-xs font-bold text-[#142420]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link
            to={ROUTES.PROFILE}
            className="mt-4 flex items-center justify-between rounded-xl bg-[#EEF4F0] px-3.5 py-2.5 text-xs font-bold text-[#173B35] transition hover:bg-[#DFE6E1]"
          >
            <span>Complete Profile Details</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Catalogue Error Alert if any */}
      {catalogueError && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs text-red-800"
        >
          <span>Could not load catalogue data: {catalogueError}</span>
        </div>
      )}

      {/* ── 2. QUICK SERVICES ACCESS BENTO ── */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#142420]">Core Citizen Services</h2>
            <p className="text-xs text-[#52665E]">
              Jump directly to discovery, documents, or redressal
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                to={item.href}
                className="group relative flex items-center gap-3 rounded-2xl border border-[#DFE6E1] bg-white p-3.5 shadow-2xs transition hover:border-[#2D6A56]/40 hover:shadow-md"
              >
                <div
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
                    item.accent
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-xs sm:text-sm font-bold text-[#142420] group-hover:text-[#173B35]">
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7E938B] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#173B35]" />
                  </div>
                  <p className="truncate text-[11px] text-[#52665E]">{item.hint}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 3. MAIN TWO-COLUMN CONTENT GRID ── */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: Schemes & Jobs Discovery Listings */}
        <div className="lg:col-span-8 space-y-6">
          {/* Schemes Section */}
          <section className="overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFE6E1] px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-[#142420]">Recommended Schemes</h2>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200/60">
                    Direct Official Links
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#52665E]">
                  Confirm eligibility criteria on the official portal before applying.
                </p>
              </div>

              <Link
                to={ROUTES.SCHEMES}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF4F0] px-3.5 py-1.5 text-xs font-bold text-[#173B35] transition hover:bg-[#DFE6E1]"
              >
                <span>View All Schemes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#DFE6E1]">
              {isLoading ? (
                <div className="px-6 py-6">
                  <LoadingSkeleton count={2} type="card" className="py-3" />
                </div>
              ) : schemes.length ? (
                schemes.map((scheme) => {
                  const saved = isSchemeSaved ? isSchemeSaved(scheme.id) : false;

                  return (
                    <article
                      key={scheme.id}
                      className="group flex items-start justify-between gap-3 p-4 sm:p-5 transition hover:bg-[#F6F8F6]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#EEF4F0] px-2 py-0.5 text-[10px] font-bold text-[#173B35] border border-[#DFE6E1]">
                            {scheme.level || scheme.ministry || scheme.category || 'Central Scheme'}
                          </span>
                          {scheme.category && scheme.level && (
                            <span className="text-[11px] text-[#7E938B]">
                              • {scheme.category}
                            </span>
                          )}
                          {scheme.deadline && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B57422]">
                              <CalendarClock className="h-3 w-3" />
                              Closes {scheme.deadline}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/schemes/${scheme.id}`}
                          className="mt-1.5 block text-sm font-bold text-[#142420] transition group-hover:text-[#173B35]"
                        >
                          {scheme.title}
                        </Link>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52665E]">
                          {scheme.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaveScheme && toggleSaveScheme(scheme.id, scheme.title)}
                        aria-label={saved ? 'Remove saved scheme' : 'Save scheme'}
                        className={cn(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer',
                          saved
                            ? 'border-[#2D6A56]/30 bg-[#EEF4F0] text-[#173B35]'
                            : 'border-[#DFE6E1] bg-white text-[#7E938B] hover:border-[#2D6A56] hover:text-[#173B35]'
                        )}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </article>
                  );
                })
              ) : (
                <div className="px-6 py-10 text-center">
                  <p className="text-xs font-medium text-[#52665E]">
                    No schemes currently available.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Jobs Section */}
          <section className="overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFE6E1] px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-[#142420]">Latest Sarkari Recruitment Notices</h2>
                <p className="mt-0.5 text-xs text-[#52665E]">
                  Review official employment gazettes and qualification requirements.
                </p>
              </div>
              <Link
                to={ROUTES.JOBS}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF4F0] px-3.5 py-1.5 text-xs font-bold text-[#173B35] transition hover:bg-[#DFE6E1]"
              >
                <span>View All Jobs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#DFE6E1]">
              {isLoading ? (
                <div className="px-6 py-6">
                  <LoadingSkeleton count={2} type="card" className="py-3" />
                </div>
              ) : jobs.length ? (
                jobs.map((job) => {
                  const saved = isJobSaved ? isJobSaved(job.id) : false;

                  return (
                    <article
                      key={job.id}
                      className="group flex items-start justify-between gap-3 p-4 sm:p-5 transition hover:bg-[#F6F8F6]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#EEF4F0] px-2 py-0.5 text-[10px] font-bold text-[#173B35] border border-[#DFE6E1]">
                            {job.organization}
                          </span>
                          {job.level && (
                            <span className="text-[11px] text-[#7E938B]">
                              • {job.level}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/jobs/${job.id}`}
                          className="mt-1.5 block text-sm font-bold text-[#142420] transition group-hover:text-[#173B35]"
                        >
                          {job.title}
                        </Link>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-[#52665E]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#7E938B]" />
                            {job.location || 'All India'}
                          </span>
                          {job.applicationDeadline && (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#173B35]">
                              <Clock3 className="h-3.5 w-3.5 text-[#2D6A56]" />
                              Apply by {job.applicationDeadline}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaveJob && toggleSaveJob(job.id, job.title)}
                        aria-label={saved ? 'Remove saved job' : 'Save job'}
                        className={cn(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer',
                          saved
                            ? 'border-[#2D6A56]/30 bg-[#EEF4F0] text-[#173B35]'
                            : 'border-[#DFE6E1] bg-white text-[#7E938B] hover:border-[#2D6A56] hover:text-[#173B35]'
                        )}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </article>
                  );
                })
              ) : (
                <div className="px-6 py-10 text-center">
                  <p className="text-xs font-medium text-[#52665E]">
                    No job notices currently available.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Rail: Saved Items, Deadlines & Assistant */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Saved Items Widget */}
          <section className="rounded-2xl border border-[#DFE6E1] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#DFE6E1]">
              <div>
                <h2 className="text-sm font-bold text-[#142420]">Saved Bookmarks</h2>
                <p className="text-[11px] text-[#52665E]">For quick application follow-up</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#173B35]">
                <Bookmark className="h-4 w-4 text-[#E4A94F]" />
              </span>
            </div>

            <div className="mt-3 divide-y divide-[#DFE6E1]">
              {savedListings.length ? (
                savedListings.map((item) => (
                  <Link
                    key={`${item.kind}-${item.id}`}
                    to={item.href}
                    className="flex items-center gap-2.5 py-2.5 hover:text-[#173B35] transition"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F6F8F6] text-[#173B35] border border-[#DFE6E1]">
                      {item.kind === 'Scheme' ? (
                        <FileText className="h-3.5 w-3.5" />
                      ) : (
                        <Briefcase className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-bold text-[#142420]">
                        {item.title}
                      </span>
                      <span className="block text-[10px] text-[#7E938B]">{item.kind}</span>
                    </span>
                  </Link>
                ))
              ) : (
                <p className="py-3 text-xs text-[#52665E]">
                  {totalSaved
                    ? `${totalSaved} saved items — view in bookmarks.`
                    : 'Your saved schemes and jobs will appear here.'}
                </p>
              )}
            </div>

            <Link
              to={ROUTES.SAVED || '/dashboard/saved'}
              className="mt-2 flex w-full items-center justify-between rounded-xl bg-[#EEF4F0] px-3.5 py-2 text-xs font-bold text-[#173B35] transition hover:bg-[#DFE6E1]"
            >
              <span>View All Saved Bookmarks</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          {/* Upcoming Deadlines Widget */}
          <section className="rounded-2xl border border-[#DFE6E1] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#DFE6E1]">
              <div>
                <h2 className="text-sm font-bold text-[#142420]">Closing Deadlines</h2>
                <p className="text-[11px] text-[#52665E]">Sorted by nearest date</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#173B35]">
                <Clock3 className="h-4 w-4" />
              </span>
            </div>

            {upcomingDeadlines.length ? (
              <ul className="mt-3 space-y-2">
                {upcomingDeadlines.map((item) => {
                  const daysLeft = Math.max(
                    0,
                    Math.ceil(
                      (new Date(item.deadline).getTime() - Date.now()) / 86400000
                    )
                  );
                  const isUrgent = daysLeft <= 7;

                  return (
                    <li
                      key={`${item.type}-${item.id}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#DFE6E1] bg-[#F6F8F6] p-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#142420]">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-[#7E938B]">
                          {item.type === 'job' ? 'Job Recruitment' : 'Welfare Scheme'}
                        </p>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-lg px-2 py-0.5 text-[10px] font-bold',
                          isUrgent
                            ? 'bg-[#FEF3C7] text-[#92400E] border border-amber-300/80'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200/60'
                        )}
                      >
                        {daysLeft === 0 ? 'Today' : `${daysLeft}d left`}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 rounded-xl bg-[#F6F8F6] p-3 text-center text-xs text-[#52665E]">
                No upcoming deadlines in current listings.
              </p>
            )}
          </section>

          {/* Ask Sarkar AI Callout */}
          <Link
            to={ROUTES.ASSISTANT}
            className="group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#12312B] via-[#173B35] to-[#1F4E45] p-4 text-white shadow-xs transition hover:shadow-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#E4A94F] backdrop-blur-xs">
              <Bot className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-white">Ask Sarkar AI Assistant</span>
              <span className="mt-0.5 block text-[11px] text-white/75">
                Rules & eligibility questions in Hindi & English
              </span>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-white/80 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Catalogue Source & Status button */}
          <button
            type="button"
            onClick={() => setIsAdminStatusOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl border border-[#DFE6E1] bg-white px-4 py-3 text-left text-xs font-semibold text-[#52665E] transition hover:border-[#2D6A56] hover:bg-[#F6F8F6] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#173B35]" />
              <span>Catalogue source & sync status</span>
            </span>
            <ChevronRight className="h-4 w-4 text-[#7E938B]" />
          </button>
        </aside>
      </div>

      <AdminDataStatusModal
        isOpen={isAdminStatusOpen}
        onClose={() => setIsAdminStatusOpen(false)}
      />
    </div>
  );
}
