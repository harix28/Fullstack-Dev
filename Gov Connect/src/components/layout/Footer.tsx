import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ExternalLink, Sparkles } from 'lucide-react';
import ROUTES from '@/constants/routes';

export default function Footer() {
  return (
    <footer className="bg-[#12312B] text-white pt-16 pb-12 font-sans border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shadow-sm text-white border border-white/15">
                <Shield className="h-5 w-5 text-[#E4A94F]" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight">
                Gov<span className="text-[#E4A94F]">Connect</span>
              </span>
            </Link>

            <p className="text-[#E4A94F] text-sm font-semibold tracking-wide">
              One Citizen Identity. Every Government Entitlement.
            </p>

            <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-sm">
              An AI-assisted unified citizen empowerment platform. Helping Indian citizens discover welfare schemes, government jobs, manage digital documents, and resolve civic grievances.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs text-white/60">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Assisted Preparation Layer • Direct Portal Handoff</span>
            </div>
          </div>

          {/* Col 2: Citizen Modules */}
          <div className="space-y-3 text-xs">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider">
              Citizen Modules
            </h3>
            <ul className="space-y-2 text-white/75">
              <li>
                <Link to={ROUTES.SCHEMES} className="hover:text-white transition-colors">
                  Welfare Schemes
                </Link>
              </li>
              <li>
                <Link to={ROUTES.JOBS} className="hover:text-white transition-colors">
                  Sarkari Jobs & PSUs
                </Link>
              </li>
              <li>
                <Link to={ROUTES.DOCUMENTS} className="hover:text-white transition-colors">
                  Digital Document Vault
                </Link>
              </li>
              <li>
                <Link to={ROUTES.GRIEVANCES} className="hover:text-white transition-colors">
                  Grievance Redressal
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.ASSISTANT}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  Ask Sarkar AI <Sparkles className="w-3 h-3 text-[#E4A94F]" />
                </Link>
              </li>
              <li>
                <Link to={ROUTES.SERVICES} className="hover:text-white transition-colors">
                  Local Services Locator
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Information & Guide */}
          <div className="space-y-3 text-xs">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider">
              Explore
            </h3>
            <ul className="space-y-2 text-white/75">
              <li>
                <a href="/#motive" className="hover:text-white transition-colors">
                  Problem & Motive
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Citizen Services Suite
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-white transition-colors">
                  How GovConnect Works
                </a>
              </li>
              <li>
                <Link to={ROUTES.LOGIN} className="hover:text-white transition-colors">
                  Sign In to Dashboard
                </Link>
              </li>
              <li>
                <Link to={ROUTES.REGISTER} className="hover:text-white transition-colors">
                  Register Citizen Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Portals Directory */}
          <div className="space-y-3 text-xs">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider">
              Official Portals
            </h3>
            <ul className="space-y-2 text-white/75">
              <li>
                <a
                  href="https://pgportal.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  CPGRAMS Portal <ExternalLink className="w-3 h-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.myscheme.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  myScheme.gov.in <ExternalLink className="w-3 h-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.digilocker.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  DigiLocker <ExternalLink className="w-3 h-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  National Scholarship Portal <ExternalLink className="w-3 h-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href="https://ssc.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  Staff Selection Commission <ExternalLink className="w-3 h-3 text-white/50" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Strip */}
        <div className="pt-8 border-t border-white/10 text-xs text-white/60 space-y-3">
          <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-white/80 leading-relaxed">
            <strong className="text-[#E4A94F]">Notice:</strong> GovConnect is a citizen-assistance platform prototype. Government scheme eligibility, recruitment vacancy dates, and application prerequisites should always be verified on the relevant official government portal. GovConnect prepares your eligibility and complaint drafts, but does not submit applications or store official documents on central government servers.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-[11px] text-white/50">
            <p>&copy; 2026 GovConnect. Designed for India&apos;s 1.4 Billion Citizens.</p>
            <div className="flex items-center gap-4">
              <a href="/#motive" className="hover:underline">
                Project Motive
              </a>
              <a href="/#services" className="hover:underline">
                Services
              </a>
              <a href="/#how-it-works" className="hover:underline">
                Workflow
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
