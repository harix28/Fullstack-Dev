import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Briefcase,
  FolderOpen,
  MessageSquare,
  Bot,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Shield,
  Layers,
  Compass,
  Sparkles,
  Lock,
  Search,
  ExternalLink,
  Award,
  LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';

interface ServiceItem {
  icon: LucideIcon;
  color: string;
  title: string;
  desc: string;
  badge: string;
  actionText: string;
  href: string;
}

export default function LandingPage() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeHeroTab, setActiveHeroTab] = useState<'scheme' | 'job' | 'vault'>('scheme');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'What is the motive of GovConnect?',
      a: 'GovConnect was engineered as a College Major Capstone Project to solve the fragmentation of citizen services in India. Currently, citizens must navigate dozens of disconnected portals (myScheme, CPGRAMS, SSC, NSP, state portals) with confusing bureaucratic jargon. GovConnect consolidates scheme matching, recruitment tracking, document storage, and grievance drafting into one unified citizen interface.',
    },
    {
      q: 'How does the platform protect citizen data?',
      a: 'GovConnect uses a privacy-first, client-side encryption architecture. Your documents and demographic information remain securely stored in your browser memory and are not uploaded to unauthorized third-party databases. You retain full control of your records.',
    },
    {
      q: 'Does GovConnect submit applications on my behalf?',
      a: 'No. Government portals mandate biometric Aadhaar verification, OTPs, and CAPTCHAs for statutory security. GovConnect acts as an intelligent preparation layer: it calculates your eligibility, verifies required documents, and drafts application packages, then provides a 1-click jump to the verified official government portal for final submission.',
    },
    {
      q: 'Does GovConnect support bilingual accessibility?',
      a: 'Yes! GovConnect provides bilingual support in both English and Hindi. Citizens can instantly toggle the language using the switch in the top navigation bar at any moment.',
    },
    {
      q: 'How does the Ask Sarkar AI assistant work?',
      a: 'Ask Sarkar AI leverages modern NLP techniques to understand natural queries in plain language, translate complex gazette rules into simple bullet points, evaluate eligibility parameters, and generate professionally structured formal grievance letters ready for CPGRAMS submission.',
    },
  ];

  const services: ServiceItem[] = [
    {
      icon: FileText,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200/60',
      title: 'Government Welfare Schemes',
      desc: 'Smart matching against central & state schemes with instant eligibility scores based on caste, income, and education criteria.',
      badge: '50+ Verified Schemes',
      actionText: 'Explore Schemes',
      href: ROUTES.SCHEMES,
    },
    {
      icon: Briefcase,
      color: 'bg-[#EEF4F0] text-[#173B35] border-[#DFE6E1]',
      title: 'Sarkari Jobs & Recruitment',
      desc: 'Track UPSC, SSC, Banking, Railways, and State PSUs with qualification fit checklists, deadline countdowns, and official links.',
      badge: '200+ Vacancy Roles',
      actionText: 'View Job Openings',
      href: ROUTES.JOBS,
    },
    {
      icon: FolderOpen,
      color: 'bg-amber-50 text-amber-900 border-amber-200/70',
      title: 'Digital Document Vault',
      desc: 'Securely organize Aadhaar, PAN, marksheets, and income certificates with simulated OCR data extraction for effortless reuse.',
      badge: 'Client-Side Encrypted',
      actionText: 'Open Secure Vault',
      href: ROUTES.DOCUMENTS,
    },
    {
      icon: MessageSquare,
      color: 'bg-blue-50 text-blue-800 border-blue-200/70',
      title: 'AI Grievance Redressal',
      desc: 'Draft formal, legally formatted grievance letters for CPGRAMS and state portals with automated departmental routing recommendations.',
      badge: 'CPGRAMS Format',
      actionText: 'Draft Grievance',
      href: ROUTES.GRIEVANCES,
    },
    {
      icon: Bot,
      color: 'bg-[#EEF4F0] text-[#2D6A56] border-[#DFE6E1]',
      title: 'Ask Sarkar AI Assistant',
      desc: 'Bilingual 24/7 conversational guidance to clarify complex government rules, verify eligibility conditions, and guide next steps.',
      badge: 'Hindi & English',
      actionText: 'Chat with AI',
      href: ROUTES.ASSISTANT,
    },
    {
      icon: MapPin,
      color: 'bg-teal-50 text-teal-800 border-teal-200/60',
      title: 'Local Services Locator',
      desc: 'Find verified nearby Common Service Centres (CSC), municipal offices, hospitals, and emergency helplines with interactive map pins.',
      badge: 'Proximity Filter',
      actionText: 'Locate Centres',
      href: ROUTES.SERVICES,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F6F8F6] text-[#142420] transition-colors">
      <Navbar />

      <main className="flex-grow">
        {/* ── 1. HERO SECTION ── */}
        <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6 lg:px-8 border-b border-[#DFE6E1]/90">
          {/* Subtle Ambient Radial Lighting */}
          <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-full max-w-7xl -z-10 opacity-70">
            <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-[#2D6A56]/10 blur-3xl" />
            <div className="absolute right-1/4 top-20 h-72 w-72 rounded-full bg-[#E4A94F]/10 blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Hero Copy & Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              {/* Trust Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#DFE6E1] shadow-2xs">
                <span className="flex h-2 w-2 rounded-full bg-[#2D6A56] animate-pulse" />
                <span className="text-xs font-bold text-[#142420]">
                  Official Citizen Services Gateway • Prototype
                </span>
                <span className="text-[10px] font-semibold text-[#52665E] hidden sm:inline">
                  | 100% Free & Open
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#142420] leading-[1.12] tracking-tight">
                One Citizen Identity. <br />
                <span className="text-[#2D6A56]">Every Government Benefit.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#52665E] max-w-2xl leading-relaxed">
                GovConnect brings together 50+ central & state welfare schemes, 200+ sarkari recruitments, a private client-side encrypted document vault, and an AI-driven grievance assistant into one dignified, accessible citizen interface.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to={ROUTES.LOGIN}
                  className="inline-flex justify-center items-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl text-white bg-[#173B35] hover:bg-[#12312B] shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <span>Launch Citizen Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={ROUTES.REGISTER}
                  className="inline-flex justify-center items-center px-6 py-3.5 text-sm font-semibold rounded-xl border border-[#DFE6E1] text-[#142420] bg-white hover:bg-[#EEF4F0] hover:border-[#CEDAD2] transition-colors shadow-2xs"
                >
                  Register Citizen Profile
                </Link>
                <a
                  href="#motive"
                  className="inline-flex justify-center items-center px-4 py-3.5 text-xs font-semibold text-[#52665E] hover:text-[#173B35] transition-colors"
                >
                  See Project Motive ↓
                </a>
              </div>

              {/* Stats & Trust Strip */}
              <div className="pt-6 border-t border-[#DFE6E1] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#52665E]">
                <span className="flex items-center gap-1.5 text-[#142420]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#173B35]" /> 50+ Welfare Schemes
                </span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1.5 text-[#142420]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A56]" /> 200+ Sarkari Jobs
                </span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1.5 text-[#142420]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E4A94F]" /> Client-Side OCR Vault
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-[#2D6A56] font-bold">CPGRAMS Ready</span>
              </div>
            </div>

            {/* Right Column: INTERACTIVE HERO PREVIEW CARD */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl border border-[#DFE6E1] relative">
                {/* Simulated Citizen Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#DFE6E1]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#173B35] flex items-center justify-center text-white font-bold shadow-xs">
                      <Shield className="w-5 h-5 text-[#E4A94F]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#142420]">Verified Citizen Profile</h4>
                      <p className="text-[10px] text-[#7E938B]">Priya Sharma • Uttar Pradesh</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-800 border border-emerald-200/60 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                    94% Match
                  </span>
                </div>

                {/* Interactive Mode Tabs */}
                <div className="mt-4 flex rounded-xl bg-[#F6F8F6] p-1 border border-[#DFE6E1]/60">
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('scheme')}
                    className={cn(
                      'flex-1 py-1 text-xs font-bold rounded-lg transition-all',
                      activeHeroTab === 'scheme'
                        ? 'bg-white text-[#173B35] shadow-2xs'
                        : 'text-[#52665E] hover:text-[#142420]'
                    )}
                  >
                    Schemes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('job')}
                    className={cn(
                      'flex-1 py-1 text-xs font-bold rounded-lg transition-all',
                      activeHeroTab === 'job'
                        ? 'bg-white text-[#173B35] shadow-2xs'
                        : 'text-[#52665E] hover:text-[#142420]'
                    )}
                  >
                    Jobs
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('vault')}
                    className={cn(
                      'flex-1 py-1 text-xs font-bold rounded-lg transition-all',
                      activeHeroTab === 'vault'
                        ? 'bg-white text-[#173B35] shadow-2xs'
                        : 'text-[#52665E] hover:text-[#142420]'
                    )}
                  >
                    Vault
                  </button>
                </div>

                {/* Tab Contents */}
                <div className="mt-3 space-y-2.5">
                  {activeHeroTab === 'scheme' && (
                    <>
                      <div className="p-3 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#173B35] text-white flex items-center justify-center font-bold text-xs">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#142420]">PM Kisan Samman Nidhi</p>
                            <p className="text-[10px] text-[#52665E]">₹6,000 / year • Agriculture</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                          98% Match
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#2D6A56] text-white flex items-center justify-center font-bold text-xs">
                            <Award className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#142420]">Post-Matric Scholarship</p>
                            <p className="text-[10px] text-[#52665E]">Higher Education Tuition Aid</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#173B35] bg-[#EEF4F0] px-2 py-0.5 rounded-md border border-[#DFE6E1]">
                          Eligible
                        </span>
                      </div>
                    </>
                  )}

                  {activeHeroTab === 'job' && (
                    <>
                      <div className="p-3 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#2D6A56] text-white flex items-center justify-center font-bold text-xs">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#142420]">SSC CGL Inspector (Central)</p>
                            <p className="text-[10px] text-[#52665E]">Pay Level 7 • Closes in 12 days</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#92400E] bg-[#FEF3C7] px-2 py-0.5 rounded-md border border-amber-300/80">
                          12d left
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#173B35] text-white flex items-center justify-center font-bold text-xs">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#142420]">SBI Probationary Officer</p>
                            <p className="text-[10px] text-[#52665E]">Graduate • 2,000 Vacancies</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#173B35] bg-[#EEF4F0] px-2 py-0.5 rounded-md border border-[#DFE6E1]">
                          Open
                        </span>
                      </div>
                    </>
                  )}

                  {activeHeroTab === 'vault' && (
                    <>
                      <div className="p-3 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#173B35] text-white flex items-center justify-center font-bold text-xs">
                            <FolderOpen className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#142420]">Aadhaar Card (Masked)</p>
                            <p className="text-[10px] text-[#52665E]">Verified OCR • Client-Encrypted</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                          Active
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1] flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
                            <Lock className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#142420]">Income Certificate 2026</p>
                            <p className="text-[10px] text-[#52665E]">Tehsildar Certified • EWS Eligible</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                          Verified
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Hero Card Footer CTA */}
                <div className="mt-4 pt-3.5 border-t border-[#DFE6E1] flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#52665E] flex items-center gap-1">
                    <Lock className="w-3 h-3 text-[#2D6A56]" />
                    Zero-Knowledge Encryption
                  </span>
                  <Link
                    to={ROUTES.LOGIN}
                    className="font-bold text-[#173B35] hover:text-[#2D6A56] flex items-center gap-1"
                  >
                    <span>Try In Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. MOTIVE & PROBLEM STATEMENT ── */}
        <section id="motive" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#DFE6E1]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] text-xs font-bold border border-[#DFE6E1] mb-3">
              <Compass className="w-3.5 h-3.5 text-[#2D6A56]" /> Problem Statement & Motive
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142420] tracking-tight mb-4">
              Bridging the Gap Between Citizens & Public Entitlements
            </h2>
            <p className="text-base text-[#52665E] leading-relaxed">
              India allocates tens of billions of dollars across central and state welfare initiatives. Yet millions of qualifying citizens miss out every year due to fragmented portals, legal gazette jargon, and repetitive administrative friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* The Current Problem */}
            <div className="bg-red-50/60 rounded-2xl p-8 border border-red-200/80 flex flex-col justify-between shadow-2xs">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-700">
                  The Problem in Current Governance
                </span>
                <h3 className="text-xl font-bold text-[#142420] mt-2 mb-4">
                  Fragmented Portals & Bureaucratic Friction
                </h3>
                <ul className="space-y-3.5 text-xs sm:text-sm text-[#52665E]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-600 font-bold shrink-0">✕</span>
                    <span>
                      <strong>50+ Separate Portals:</strong> Citizens must search distinct websites for scholarships, farm subsidies, health aid, and employment.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-600 font-bold shrink-0">✕</span>
                    <span>
                      <strong>Confusing Legal Jargon:</strong> Complex gazette clauses cause citizens to misunderstand eligibility parameters.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-600 font-bold shrink-0">✕</span>
                    <span>
                      <strong>Repetitive Form Filling:</strong> Citizens re-enter identity, caste, and income details for every individual scheme.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-600 font-bold shrink-0">✕</span>
                    <span>
                      <strong>Grievance Abandonment:</strong> Common citizens struggle to identify the correct ministry or draft formal legal complaints.
                    </span>
                  </li>
                </ul>
              </div>
              <p className="text-xs text-red-800/80 mt-6 pt-4 border-t border-red-200/80 font-medium">
                Consequence: Hundreds of thousands of crores in public benefits remain uncollected.
              </p>
            </div>

            {/* Our Engineered Solution */}
            <div className="bg-[#EEF4F0]/60 rounded-2xl p-8 border border-[#DFE6E1] flex flex-col justify-between shadow-2xs">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#173B35]">
                  The GovConnect Architecture
                </span>
                <h3 className="text-xl font-bold text-[#142420] mt-2 mb-4">
                  Single Citizen Interface & Assisted Empowerment
                </h3>
                <ul className="space-y-3.5 text-xs sm:text-sm text-[#52665E]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>Single Verified Profile:</strong> Set up demographics once; instant eligibility calculators evaluate cross-scheme compatibility.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>Plain-Language Rules:</strong> AI translates complicated policy eligibility into visual pass/fail checklists.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>Client-Side Document Vault:</strong> Secure local storage with OCR indexing prevents repetitive certificate uploading.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>Direct Official Portal Hand-off:</strong> Auto-drafts complaint letters and routes directly to authorized central/state portals.
                    </span>
                  </li>
                </ul>
              </div>
              <p className="text-xs text-[#173B35] font-bold mt-6 pt-4 border-t border-[#DFE6E1]">
                Mission: Deliver a zero-friction, dignified civic experience for every Indian citizen.
              </p>
            </div>
          </div>
        </section>

        {/* ── 3. CORE SERVICES SUITE ── */}
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#DFE6E1]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] text-xs font-bold border border-[#DFE6E1] mb-3">
              <Layers className="w-3.5 h-3.5 text-[#2D6A56]" /> Comprehensive Citizen Suite
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142420] tracking-tight mb-4">
              All Citizen Modules in One Unified Platform
            </h2>
            <p className="text-base text-[#52665E]">
              From discovering central and state welfare to monitoring recruitment notices and generating grievance letters, manage everything through a single login.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-2xs hover:shadow-md hover:border-[#2D6A56]/40 hover:-translate-y-0.5 transition-all duration-200 border border-[#DFE6E1] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={cn(
                          'w-11 h-11 rounded-xl flex items-center justify-center border',
                          item.color
                        )}
                      >
                        <Icon size={20} />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] border border-[#DFE6E1]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#142420] mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#52665E] leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    to={ROUTES.LOGIN}
                    className="inline-flex items-center justify-between text-xs font-bold text-[#173B35] hover:text-[#2D6A56] pt-4 border-t border-[#DFE6E1]"
                  >
                    <span>{item.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── 4. HOW IT WORKS WORKFLOW ── */}
        <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#DFE6E1]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142420] tracking-tight mb-4">
              How GovConnect Works in 4 Steps
            </h2>
            <p className="text-base text-[#52665E]">
              A transparent, assisted preparation layer connecting citizens directly to official government portals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Citizen Profile Setup',
                desc: 'Enter demographics, caste category, income bracket, and state once. Secured in your browser.',
              },
              {
                step: '02',
                title: 'Eligibility Computation',
                desc: 'Instant rule matching generates percentage scores and checkmarks across 200+ schemes and recruitments.',
              },
              {
                step: '03',
                title: 'Private Document Vault',
                desc: 'Upload certificates and identity proofs. Simulated OCR validates data fields for instant reuse.',
              },
              {
                step: '04',
                title: '1-Click Official Portal',
                desc: 'Jump directly to the official government portal (myScheme, CPGRAMS, SSC) with ready documents.',
              },
            ].map((st) => (
              <div
                key={st.step}
                className="bg-white rounded-2xl p-6 border border-[#DFE6E1] shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#173B35] text-white flex items-center justify-center font-extrabold text-sm mb-4 shadow-2xs">
                    {st.step}
                  </div>
                  <h4 className="text-base font-bold text-[#142420] mb-2">{st.title}</h4>
                  <p className="text-xs text-[#52665E] leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. CALL TO ACTION ── */}
        <section className="bg-gradient-to-r from-[#12312B] via-[#173B35] to-[#12312B] text-white py-16 px-4 sm:px-6 lg:px-8 border-y border-white/10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#E4A94F] text-xs font-bold border border-white/15">
              <ShieldCheck className="w-4 h-4 text-[#E4A94F]" /> Verified Citizen Gateway
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Discover Benefits You Are Entitled To?
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Log in to your Citizen Dashboard to instantly view matched welfare schemes, sarkari vacancies, document vault, and grievance drafting tools.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to={ROUTES.LOGIN}
                className="px-7 py-3.5 rounded-xl bg-[#E4A94F] hover:bg-[#D99A3E] text-[#12312B] font-bold text-sm transition-all shadow-md flex items-center gap-2"
              >
                <span>Launch Citizen Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={ROUTES.REGISTER}
                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-all border border-white/20"
              >
                Register Citizen Profile
              </Link>
            </div>
          </div>
        </section>

        {/* ── 6. FAQ SECTION ── */}
        <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#142420]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#52665E] mt-2">
              Key questions about our architecture, privacy protections, and official portal hand-offs.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#DFE6E1] bg-white overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-4 sm:p-5 text-left focus:outline-none cursor-pointer hover:bg-[#F6F8F6] transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-[#142420]">{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-[#7E938B] transition-transform duration-200 shrink-0 ml-3',
                      openFaq === index ? 'rotate-180 text-[#173B35]' : ''
                    )}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#52665E] border-t border-[#DFE6E1] pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
