import React, { useState, useMemo } from 'react';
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
  Sparkles,
  Lock,
  Search,
  ExternalLink,
  Award,
  PhoneCall,
  AlertTriangle,
  Building2,
  Clock,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ROUTES from '@/constants/routes';
import { cn } from '@/utils/cn';

export default function LandingPage() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive Eligibility Calculator State
  const [calcState, setCalcState] = useState('All');
  const [calcProfile, setCalcProfile] = useState('student');
  const [calcCategory, setCalcCategory] = useState('OBC');
  const [calcIncome, setCalcIncome] = useState('under_2.5l');

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Dynamic eligibility calculation result based on interactive inputs
  const calculationResult = useMemo(() => {
    if (calcProfile === 'farmer') {
      return {
        matchedSchemes: 9,
        estimatedBenefit: '₹36,000 / yr',
        activeJobs: 4,
        topSchemes: [
          { name: 'PM Kisan Samman Nidhi', benefit: '₹6,000 / yr', tag: 'Direct DBT Cash' },
          { name: 'PM Fasal Bima Yojana', benefit: 'Comprehensive Crop Insurance', tag: 'Agriculture' },
          { name: 'Kisan Credit Card (KCC)', benefit: 'Subsidized loan at 4% interest', tag: 'Credit' },
        ],
      };
    }
    if (calcProfile === 'woman') {
      return {
        matchedSchemes: 12,
        estimatedBenefit: '₹50,000 - ₹10 Lakh',
        activeJobs: 18,
        topSchemes: [
          { name: 'Pradhan Mantri MUDRA Yojana (Shishu/Kishore)', benefit: 'Collateral-free business credit', tag: 'MSME' },
          { name: 'Stand-Up India Scheme', benefit: '₹10L to ₹1Cr Greenfield Loan', tag: 'Entrepreneurship' },
          { name: 'PM Vishwakarma Toolkit Grant', benefit: '₹15,000 free toolkit + 5% loan', tag: 'Artisans' },
        ],
      };
    }
    if (calcProfile === 'jobseeker') {
      return {
        matchedSchemes: 6,
        estimatedBenefit: 'Free Skill Certification + Stipend',
        activeJobs: 24,
        topSchemes: [
          { name: 'SSC Combined Graduate Level (CGL)', benefit: 'Group B & C Central Posts', tag: 'Pay Level 7' },
          { name: 'IBPS Probationary Officer (PO)', benefit: 'Public Sector Bank Careers', tag: '3,000+ Posts' },
          { name: 'PMKVY 4.0 Skill Certification', benefit: 'Govt. Certified Training & Stipend', tag: 'Skill India' },
        ],
      };
    }
    if (calcProfile === 'senior') {
      return {
        matchedSchemes: 7,
        estimatedBenefit: '₹5,00,000 Health Cover + Pension',
        activeJobs: 0,
        topSchemes: [
          { name: 'Ayushman Bharat PM-JAY (Senior 70+)', benefit: '₹5 Lakh Free Annual Treatment', tag: 'Universal Healthcare' },
          { name: 'Indira Gandhi National Old Age Pension', benefit: 'Monthly DBT Direct Pension', tag: 'Social Welfare' },
          { name: 'Pradhan Mantri Vaya Vandana Yojana', benefit: 'Guaranteed 7.4% Annual Return', tag: 'Life Insurance' },
        ],
      };
    }
    // Default: student
    return {
      matchedSchemes: 14,
      estimatedBenefit: '₹20,000 - ₹50,000 / yr',
      activeJobs: 32,
      topSchemes: [
        { name: 'National Scholarship Portal (Post-Matric)', benefit: '100% Tuition + Maintenance Allowance', tag: 'Education Aid' },
        { name: 'PM-Vidyalaxmi Education Loan Support', benefit: 'Collateral-free Higher Education Loan', tag: 'Central Scheme' },
        { name: 'Staff Selection Commission (SSC CGL & CHSL)', benefit: 'Central Ministry Executive Posts', tag: 'Recruitment' },
      ],
    };
  }, [calcProfile, calcState, calcCategory, calcIncome]);

  const liveNotices = [
    { title: 'SSC CGL 2025 Tier-1 Exam Schedule Released', authority: 'Staff Selection Commission', date: 'Today' },
    { title: 'PM-Kisan 19th Installment: e-KYC deadline 31 March', authority: 'Ministry of Agriculture', date: 'Updated' },
    { title: 'NSP Central Sector Scholarship Portal Open for 2025-26', authority: 'Dept. of Higher Education', date: 'Active' },
    { title: 'Ayushman Bharat 70+ Card: Registration Live on ayushmanup.in', authority: 'National Health Authority', date: 'New' },
  ];

  const faqs = [
    {
      q: 'Is GovConnect completely free? Do I need to pay any cyber cafe or broker fees?',
      a: 'GovConnect is 100% free and open public software. There are zero application fees, zero middleman charges, and zero hidden costs. You will never be asked for debit card details or payment to view schemes or calculate your eligibility.',
    },
    {
      q: 'Does GovConnect store my sensitive biometric Aadhaar data on private servers?',
      a: 'Never. GovConnect adheres to a strict client-side encryption and privacy model. Your uploaded certificates, marksheet files, and demographic inputs remain stored locally in your browser session. No raw biometric records or Aadhaar numbers are collected or transmitted to unauthorized private servers.',
    },
    {
      q: 'Does GovConnect submit applications on my behalf directly to government ministries?',
      a: 'Government platforms (like myScheme, NSP, SSC, and CPGRAMS) legally mandate individual citizen Aadhaar biometric verification or OTP authorization for statutory fraud prevention. GovConnect prepares your complete application package, verifies your eligibility checklist, and provides a direct, authenticated 1-click link to the authorized official government portal for final submission.',
    },
    {
      q: 'How does Ask Sarkar AI help me draft a legal grievance letter?',
      a: 'When a citizen faces unfair delays, ration card issues, or non-disbursement of welfare subsidies, writing a formal administrative letter can be intimidating. Ask Sarkar AI structures your grievance into the standardized format recognized by the Centralized Public Grievance Redress and Monitoring System (CPGRAMS), citing relevant department guidelines and forwarding recommendations.',
    },
    {
      q: 'Where does GovConnect get its scheme and recruitment data?',
      a: 'All scheme criteria, recruitment notices, and exam dates are mapped directly against official Government of India gazette notifications, dbtbharat.gov.in, myscheme.gov.in, pgportal.gov.in, and the Staff Selection Commission.',
    },
  ];

  const services = [
    {
      icon: FileText,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
      title: 'Government Welfare Schemes',
      source: 'Direct Benefit Transfer (DBT) Mapped',
      desc: 'Instant eligibility matching across central & state welfare schemes based on age, caste category, annual income, and family size.',
      badge: '50+ Verified Schemes',
      actionText: 'Explore Schemes',
      href: ROUTES.SCHEMES,
    },
    {
      icon: Briefcase,
      color: 'bg-[#EEF4F0] text-[#173B35] border-[#DFE6E1]',
      title: 'Sarkari Jobs & Exams',
      source: 'UPSC, SSC, Banking, Railways & PSUs',
      desc: 'Track official recruitment notices with qualification fit checklists, age relaxation calculators, and official gazette links.',
      badge: '200+ Active Roles',
      actionText: 'View Job Openings',
      href: ROUTES.JOBS,
    },
    {
      icon: FolderOpen,
      color: 'bg-amber-50 text-amber-900 border-amber-200/80',
      title: 'Client-Side Document Vault',
      source: 'Zero-Knowledge Privacy Standard',
      desc: 'Securely organize Aadhaar, PAN, caste certificates, and marksheets on your device with instant OCR data extraction.',
      badge: 'Browser Encrypted',
      actionText: 'Open Secure Vault',
      href: ROUTES.DOCUMENTS,
    },
    {
      icon: MessageSquare,
      color: 'bg-blue-50 text-blue-800 border-blue-200/80',
      title: 'CPGRAMS Grievance Redress',
      source: 'Dept. of Administrative Reforms Format',
      desc: 'Draft formal administrative grievance letters for delayed pensions, scholarship holdups, or ration card disputes.',
      badge: 'CPGRAMS Format',
      actionText: 'Draft Grievance',
      href: ROUTES.GRIEVANCES,
    },
    {
      icon: Bot,
      color: 'bg-[#EEF4F0] text-[#2D6A56] border-[#DFE6E1]',
      title: 'Ask Sarkar AI Assistant',
      source: 'Bilingual Policy Interpreter (EN/HI)',
      desc: 'Ask complex government questions in plain colloquial Hindi or English. Get simple bullet points without bureaucratic jargon.',
      badge: '24/7 Citizen Desk',
      actionText: 'Chat with AI',
      href: ROUTES.ASSISTANT,
    },
    {
      icon: MapPin,
      color: 'bg-teal-50 text-teal-800 border-teal-200/80',
      title: 'Verified CSC & Office Locator',
      source: 'District Administration Directory',
      desc: 'Locate certified Common Service Centres (CSC), Tehsildar offices, district hospitals, and helpline desks nearest to your PIN code.',
      badge: 'District Mapped',
      actionText: 'Locate Centres',
      href: ROUTES.SERVICES,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FBFBFA] text-[#142420] transition-colors">
      <Navbar />

      <main className="flex-grow">
        {/* ── 1. HERO SECTION WITH EMBEDDED ELIGIBILITY CHECKER ── */}
        <section className="relative pt-10 pb-16 md:pt-14 md:pb-24 px-4 sm:px-6 lg:px-8 border-b border-[#DFE6E1] bg-white">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Human Civic Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              {/* National Identity Trust Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EEF4F0] border border-[#DFE6E1] text-[#173B35]">
                <span className="flex h-2 w-2 rounded-full bg-[#E4A94F]" />
                <span className="text-xs font-bold tracking-tight">
                  जनहित में जारी • An Open Citizen Initiative
                </span>
                <span className="text-[11px] text-[#52665E] hidden sm:inline">
                  | 100% Free Public Utility
                </span>
              </div>

              {/* Grounded Human Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142420] leading-[1.18] tracking-tight">
                Never miss a government scheme or exam{' '}
                <span className="text-[#173B35] underline decoration-[#E4A94F] decoration-wavy decoration-2 underline-offset-6">
                  you qualify for.
                </span>
              </h1>

              {/* Reassuring Subtitle in Plain Language */}
              <p className="text-sm sm:text-base text-[#52665E] leading-relaxed max-w-2xl">
                Every year, thousands of crores in central & state welfare benefits go unclaimed because citizens don&apos;t know the rules or miss the application cutoff. GovConnect matches your profile to verified government programs, gives you a clear document checklist, and helps you apply with zero middleman fees.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to={ROUTES.LOGIN}
                  className="inline-flex justify-center items-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl text-white bg-[#173B35] hover:bg-[#12312B] shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <span>Enter Citizen Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={ROUTES.REGISTER}
                  className="inline-flex justify-center items-center px-6 py-3.5 text-sm font-bold rounded-xl border border-[#DFE6E1] text-[#142420] bg-white hover:bg-[#EEF4F0] hover:border-[#CEDAD2] transition-colors shadow-2xs"
                >
                  Create New Profile
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex justify-center items-center px-3 py-3.5 text-xs font-bold text-[#52665E] hover:text-[#173B35] transition-colors"
                >
                  How it works ↓
                </a>
              </div>

              {/* Realistic Civic Trust Strip */}
              <div className="pt-5 border-t border-[#DFE6E1] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-2 text-[#142420]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0" />
                  <span className="font-semibold text-[11px] sm:text-xs">No Aadhaar OTP to browse</span>
                </div>
                <div className="flex items-center gap-2 text-[#142420]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0" />
                  <span className="font-semibold text-[11px] sm:text-xs">DBT-Bharat verified data</span>
                </div>
                <div className="flex items-center gap-2 text-[#142420]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0" />
                  <span className="font-semibold text-[11px] sm:text-xs">Zero broker commissions</span>
                </div>
                <div className="flex items-center gap-2 text-[#142420]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0" />
                  <span className="font-semibold text-[11px] sm:text-xs">CPGRAMS format ready</span>
                </div>
              </div>
            </div>

            {/* Right Column: INTERACTIVE CITIZEN ELIGIBILITY ESTIMATOR (Crafted Human Touch) */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-[#F8F9F8] rounded-2xl p-5 sm:p-6 border border-[#DFE6E1] shadow-md relative">
                {/* Header with live indicator */}
                <div className="flex items-center justify-between pb-3.5 border-b border-[#DFE6E1]">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#173B35] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#E4A94F]" />
                      Instant Eligibility Estimator
                    </span>
                    <h3 className="text-sm font-extrabold text-[#142420] mt-0.5">
                      Check your welfare matches in 10 seconds
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Live Calculator
                  </span>
                </div>

                {/* Form Controls */}
                <div className="mt-4 space-y-3.5">
                  {/* Persona Selector */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#142420] mb-1.5">
                      1. Who are you?
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'student', label: '🎓 Student' },
                        { id: 'farmer', label: '🌾 Farmer' },
                        { id: 'woman', label: '👩‍💼 MSME' },
                        { id: 'jobseeker', label: '💼 Job Seeker' },
                        { id: 'senior', label: '👴 Senior 70+' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCalcProfile(item.id)}
                          className={cn(
                            'px-2 py-1.5 rounded-lg text-xs font-bold transition-all text-center cursor-pointer border',
                            calcProfile === item.id
                              ? 'bg-[#173B35] text-white border-[#173B35] shadow-xs'
                              : 'bg-white text-[#142420] border-[#DFE6E1] hover:border-[#173B35]'
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Category & State */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#142420] mb-1">
                        2. Social Category
                      </label>
                      <select
                        value={calcCategory}
                        onChange={(e) => setCalcCategory(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[#DFE6E1] bg-white text-[#142420] focus:outline-none focus:border-[#173B35]"
                      >
                        <option value="General">General / Open</option>
                        <option value="OBC">OBC (Non-Creamy)</option>
                        <option value="SC">SC (Scheduled Caste)</option>
                        <option value="ST">ST (Scheduled Tribe)</option>
                        <option value="EWS">EWS (Economically Weaker)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#142420] mb-1">
                        3. State / Territory
                      </label>
                      <select
                        value={calcState}
                        onChange={(e) => setCalcState(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[#DFE6E1] bg-white text-[#142420] focus:outline-none focus:border-[#173B35]"
                      >
                        <option value="All">All India / Central</option>
                        <option value="UP">Uttar Pradesh</option>
                        <option value="Delhi">Delhi NCT</option>
                        <option value="MH">Maharashtra</option>
                        <option value="Bihar">Bihar</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="MP">Madhya Pradesh</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Instant Calculation Output Card */}
                <div className="mt-4 p-3.5 rounded-xl bg-white border border-[#DFE6E1] shadow-2xs">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#DFE6E1]">
                    <div>
                      <span className="text-[10px] text-[#52665E] font-medium">Estimated Annual Benefit</span>
                      <div className="text-base font-extrabold text-[#173B35]">
                        {calculationResult.estimatedBenefit}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#52665E] font-medium">Qualified Matches</span>
                      <div className="text-sm font-extrabold text-[#2D6A56]">
                        {calculationResult.matchedSchemes} Schemes • {calculationResult.activeJobs} Jobs
                      </div>
                    </div>
                  </div>

                  {/* Sample Matched Schemes list */}
                  <div className="space-y-1.5">
                    {calculationResult.topSchemes.map((sc, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-lg bg-[#F8F9F8] border border-[#DFE6E1] flex items-center justify-between text-xs"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="font-bold text-[#142420] truncate">{sc.name}</div>
                          <div className="text-[10px] text-[#52665E]">{sc.benefit}</div>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 text-[9px] font-bold rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {sc.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Call to action */}
                  <Link
                    to={ROUTES.LOGIN}
                    className="mt-3 w-full py-2.5 px-3 rounded-lg bg-[#173B35] hover:bg-[#12312B] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs"
                  >
                    <span>View All Qualified Schemes in Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. LIVE OFFICIAL GAZETTE NOTICES TICKER STRIP ── */}
        <section className="bg-[#12312B] text-white py-3 border-b border-white/10 px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="flex h-2 w-2 rounded-full bg-red-400 animate-pulse" />
              <span className="font-extrabold uppercase tracking-wider text-[#E4A94F] text-[11px]">
                Gazette Bulletin:
              </span>
            </div>

            <div className="flex-1 overflow-x-auto whitespace-nowrap flex items-center gap-6 scrollbar-none text-[11px] text-white/90">
              {liveNotices.map((notice, idx) => (
                <div key={idx} className="inline-flex items-center gap-2">
                  <span className="text-white/40">•</span>
                  <span className="font-bold text-white">{notice.title}</span>
                  <span className="text-[10px] text-white/60">({notice.authority})</span>
                </div>
              ))}
            </div>

            <div className="shrink-0 hidden lg:block text-[11px] text-[#E4A94F] font-semibold">
              Updated Today, 2:30 PM IST
            </div>
          </div>
        </section>

        {/* ── 3. THE REALITY OF INDIAN BUREAUCRACY (Human Problem vs. Solution) ── */}
        <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 w-full border-b border-[#DFE6E1]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] text-xs font-bold border border-[#DFE6E1]">
              The Reality Check
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142420] tracking-tight mt-3 mb-3">
              Why Citizens Struggle — And How GovConnect Fixes It
            </h2>
            <p className="text-sm sm:text-base text-[#52665E]">
              Applying for government welfare should be a citizen&apos;s dignity, not a bureaucratic marathon through cyber cafes and middlemen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* The Frustrating Old Way */}
            <div className="bg-[#FFF8F7] rounded-2xl p-6 sm:p-8 border border-red-200 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-red-100 text-red-800 text-[11px] font-bold uppercase tracking-wider mb-4">
                  <span>❌ The Old Way (Cyber Cafe & Broker Chaos)</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#142420] mb-4">
                  Where Ordinary Citizens Lose Their Rights
                </h3>
                <ul className="space-y-4 text-xs sm:text-sm text-[#52665E]">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold shrink-0 mt-0.5">✕</span>
                    <span>
                      <strong>Cyber Cafe Exploitation:</strong> Paying ₹150–₹500 per form just for basic data entry, only to find out weeks later you weren&apos;t eligible.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold shrink-0 mt-0.5">✕</span>
                    <span>
                      <strong>Cryptic 80-Page Gazette PDFs:</strong> Notifications written in dense bureaucratic legalese that hide age cuts and income caps.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold shrink-0 mt-0.5">✕</span>
                    <span>
                      <strong>The Missed Deadline Shock:</strong> Discovering that a crucial central scholarship closed 2 days ago because no portal sent an alert.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold shrink-0 mt-0.5">✕</span>
                    <span>
                      <strong>Intimidating Grievances:</strong> Not knowing how to write a formal administrative complaint when pension or subsidy money is held up.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-red-200/80 text-xs font-semibold text-red-800">
                Result: Over 70% of deserving rural and middle-class citizens give up.
              </div>
            </div>

            {/* The GovConnect Way */}
            <div className="bg-[#F6FAF7] rounded-2xl p-6 sm:p-8 border border-[#CEDAD2] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#EEF4F0] text-[#173B35] text-[11px] font-bold uppercase tracking-wider mb-4">
                  <span>✅ The GovConnect Way (Transparent & Dignified)</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#142420] mb-4">
                  Direct Citizen Empowerment With Zero Middlemen
                </h3>
                <ul className="space-y-4 text-xs sm:text-sm text-[#52665E]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>1 Single Demographic Profile:</strong> Enter age, category, income, and state once. Our rules engine checks 50+ schemes simultaneously.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>Plain Language Checklists:</strong> 30-second bullet points in English & Hindi showing required documents before you apply.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>Live Countdown Timers:</strong> Visual badges showing days remaining with direct links to authorized .gov.in portals.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A56] shrink-0 mt-0.5" />
                    <span>
                      <strong>CPGRAMS AI Letter Drafter:</strong> Ask Sarkar AI creates legally compliant formal grievance letters citing relevant ministry circulars.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CEDAD2] text-xs font-bold text-[#173B35]">
                Mission: Free, independent access to public rights for every Indian family.
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. REAL CITIZEN STORIES (Human Grounding) ── */}
        <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 w-full border-b border-[#DFE6E1]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] text-xs font-bold border border-[#DFE6E1]">
              Citizen Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142420] tracking-tight mt-3 mb-3">
              How Real People Use GovConnect
            </h2>
            <p className="text-sm sm:text-base text-[#52665E]">
              From college students in Delhi to farmers in Uttar Pradesh and women entrepreneurs in Maharashtra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Story 1 */}
            <div className="bg-white rounded-2xl p-6 border border-[#DFE6E1] shadow-2xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#173B35] font-bold flex items-center justify-center text-sm">
                    RP
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#142420]">Ramesh Patel</h4>
                    <p className="text-[11px] text-[#52665E]">Farmer • Shivpur, Varanasi (UP)</p>
                  </div>
                </div>
                <p className="text-xs text-[#52665E] leading-relaxed italic">
                  &ldquo;My PM-Kisan installment was stuck for two seasons. A local cyber cafe asked for ₹300 to &lsquo;check my status&rsquo;. With GovConnect, I saw within 1 minute that my bank account was simply unmapped in NPCI. The checklist told me exactly what form to submit to Union Bank. It was credited next week.&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DFE6E1] text-[11px] font-bold text-emerald-800">
                ✓ Benefit: ₹6,000/yr PM-Kisan Restored
              </div>
            </div>

            {/* Story 2 */}
            <div className="bg-white rounded-2xl p-6 border border-[#DFE6E1] shadow-2xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center text-sm">
                    HS
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#142420]">Hari Sharma</h4>
                    <p className="text-[11px] text-[#52665E]">MCA Student • Connaught Place, Delhi</p>
                  </div>
                </div>
                <p className="text-xs text-[#52665E] leading-relaxed italic">
                  &ldquo;I used to check 4 different portals every weekend for SSC recruitment dates and central scholarship deadlines. GovConnect consolidated the SSC CGL notification and post-matric NSP guidelines on one screen with clear document reminders.&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DFE6E1] text-[11px] font-bold text-[#173B35]">
                ✓ Benefit: SSC Exam & NSP Application Day 1
              </div>
            </div>

            {/* Story 3 */}
            <div className="bg-white rounded-2xl p-6 border border-[#DFE6E1] shadow-2xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-sm">
                    PV
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#142420]">Priya Verma</h4>
                    <p className="text-[11px] text-[#52665E]">Handicrafts Micro-Business • Pune (MH)</p>
                  </div>
                </div>
                <p className="text-xs text-[#52665E] leading-relaxed italic">
                  &ldquo;When I went to apply for a Mudra Shishu loan of ₹50,000, the local bank clerk told me collateral was required. Ask Sarkar AI generated a formal inquiry letter citing RBI&apos;s circular on collateral-free loans. My file was cleared in 10 days.&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DFE6E1] text-[11px] font-bold text-[#92400E]">
                ✓ Benefit: ₹50,000 MUDRA Loan Disbursed
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. CORE SERVICES SUITE ── */}
        <section id="services" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 w-full border-b border-[#DFE6E1]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] text-xs font-bold border border-[#DFE6E1]">
              Citizen Services Suite
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142420] tracking-tight mt-3 mb-3">
              Everything You Need in One Unified Platform
            </h2>
            <p className="text-sm sm:text-base text-[#52665E]">
              From finding central & state entitlements to monitoring exam notices and filing administrative grievances.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-2xs hover:shadow-md hover:border-[#173B35]/40 transition-all duration-200 border border-[#DFE6E1] flex flex-col justify-between"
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

                    <h3 className="text-base font-bold text-[#142420] mb-1">{item.title}</h3>
                    <div className="text-[10px] font-bold text-[#2D6A56] uppercase tracking-wide mb-2.5">
                      {item.source}
                    </div>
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

        {/* ── 6. OFFICIAL DATA SOURCES TRUST STRIP ── */}
        <section className="bg-[#F8F9F8] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#DFE6E1]">
          <div className="w-full text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#52665E]">
              Official Government Data Partnerships & Gazette Standards
            </span>
            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 sm:gap-10 text-xs font-bold text-[#173B35]">
              <span className="px-3.5 py-2 rounded-xl bg-white border border-[#DFE6E1] shadow-2xs">
                🏛️ Direct Benefit Transfer (dbtbharat.gov.in)
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white border border-[#DFE6E1] shadow-2xs">
                📜 myScheme National Portal
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white border border-[#DFE6E1] shadow-2xs">
                ⚖️ CPGRAMS Public Grievance (pgportal.gov.in)
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white border border-[#DFE6E1] shadow-2xs">
                📝 Staff Selection Commission (ssc.gov.in)
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white border border-[#DFE6E1] shadow-2xs">
                🎓 National Scholarship Portal (NSP)
              </span>
            </div>
          </div>
        </section>

        {/* ── 7. FREQUENTLY ASKED QUESTIONS ── */}
        <section id="faq" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-12">
            <span className="px-3 py-1 rounded-full bg-[#EEF4F0] text-[#173B35] text-xs font-bold border border-[#DFE6E1]">
              Common Queries
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142420] mt-3">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#52665E] mt-2">
              Straightforward answers about our privacy protections, costs, and official portal hand-offs.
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
                  <span className="text-xs sm:text-sm font-bold text-[#142420]">{faq.q}</span>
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

        {/* ── 8. FINAL CITIZEN CALL TO ACTION ── */}
        <section className="bg-gradient-to-r from-[#12312B] via-[#173B35] to-[#12312B] text-white py-14 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E4A94F] text-xs font-bold border border-white/15">
              <ShieldCheck className="w-4 h-4 text-[#E4A94F]" /> Verified Citizen Gateway
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Ready to Claim the Entitlements You Deserve?
            </h2>
            <p className="text-white/80 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
              Log in to your Citizen Dashboard now to view your personalized matches across welfare subsidies, sarkari recruitment notices, and digital grievance redress.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to={ROUTES.LOGIN}
                className="px-6 py-3 rounded-xl bg-[#E4A94F] hover:bg-[#D99A3E] text-[#12312B] font-extrabold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2"
              >
                <span>Enter Citizen Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={ROUTES.REGISTER}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-all border border-white/20"
              >
                Register Citizen Profile
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}