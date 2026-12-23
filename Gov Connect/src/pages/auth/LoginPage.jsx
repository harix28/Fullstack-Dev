import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Shield, AlertCircle, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button, Badge } from '@/components/ui';
import ROUTES from '@/constants/routes';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim()) {
      setError('Please enter your registered email or mobile number.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setIsLoading(true);
    try {
      await login({ emailOrMobile: identifier, password });
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please check your email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans text-[#142420]">
      {/* Left Panel - Modern Civic Branding */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#12312B] via-[#173B35] to-[#1F4E45] text-white flex-col justify-between p-12 relative overflow-hidden">
        <div className="relative z-10">
          <Link to={ROUTES.HOME} className="flex items-center gap-3 mb-14 group">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/15 shadow-sm transition-transform group-hover:scale-105">
              <Shield className="h-5 w-5 text-[#E4A94F]" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Gov<span className="text-[#E4A94F]">Connect</span>
            </span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15 mb-4 text-xs font-semibold backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            National Citizen Services Platform
          </span>

          <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-4 tracking-tight">
            Empowering Citizens.<br />Simplifying Entitlements.
          </h1>
          <p className="text-sm lg:text-base text-white/80 mb-8 max-w-md leading-relaxed">
            Your unified portal for discovering welfare schemes, tracking government recruitment exams, managing digital documents, and AI-assisted grievance redressal.
          </p>

          <div className="space-y-3.5">
            {[
              'Single demographic profile powers instant scheme & job matching',
              'Assisted CPGRAMS-compliant formal grievance letter drafting',
              'Verified local Common Service Centre (CSC) locator',
              'Secure digital document vault with zero-knowledge privacy',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="text-[#E4A94F] w-4 h-4 shrink-0 mt-0.5" />
                <span className="text-white/85 text-xs sm:text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Citizen Security & Privacy Notice */}
        <div className="relative z-10 mt-auto pt-8 border-t border-white/15">
          <p className="text-xs text-white/90 mb-1.5 font-semibold flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#E4A94F]" />
            Data Protection & Privacy
          </p>
          <p className="text-xs text-white/70 leading-relaxed">
            GovConnect secures your citizen profile with client-side encryption. No biometric credentials are collected or uploaded to unauthorized servers.
          </p>
        </div>

        {/* Abstract Background Orbs */}
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#2D6A56]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 -left-20 w-64 h-64 bg-[#E4A94F]/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-1/2 lg:px-20 xl:px-24 py-12 overflow-y-auto">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile Brand */}
          <div className="md:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#173B35] flex items-center justify-center text-white">
              <Shield className="h-5 w-5 text-[#E4A94F]" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#142420]">
              Gov<span className="text-[#2D6A56]">Connect</span>
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142420] tracking-tight">
              Sign In to Citizen Portal
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#52665E]">
              Enter your credentials to access personalized welfare schemes, jobs, and digital document services.
            </p>
          </div>

          {/* Quick Demo Fill Pills */}
          <div className="mt-5 p-3.5 rounded-xl bg-[#F6F8F6] border border-[#DFE6E1]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#173B35] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E4A94F]" />
                Test Credentials (1-Click Demo)
              </span>
              <span className="text-[11px] text-[#52665E]">Password: <code className="bg-white px-1.5 py-0.5 rounded border border-[#DFE6E1] font-mono text-[10px]">govconnect123</code></span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setIdentifier('hari.sharma@example.com');
                  setPassword('govconnect123');
                  setError('');
                }}
                className="px-2.5 py-1.5 text-left rounded-lg bg-white border border-[#DFE6E1] hover:border-[#173B35] hover:bg-emerald-50/50 transition cursor-pointer text-xs"
              >
                <div className="font-bold text-[#142420] truncate">Hari S.</div>
                <div className="text-[10px] text-[#52665E] truncate">Student (MCA)</div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIdentifier('ramesh.patel@example.com');
                  setPassword('govconnect123');
                  setError('');
                }}
                className="px-2.5 py-1.5 text-left rounded-lg bg-white border border-[#DFE6E1] hover:border-[#173B35] hover:bg-emerald-50/50 transition cursor-pointer text-xs"
              >
                <div className="font-bold text-[#142420] truncate">Ramesh P.</div>
                <div className="text-[10px] text-[#52665E] truncate">Farmer (UP)</div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIdentifier('priya.verma@example.com');
                  setPassword('govconnect123');
                  setError('');
                }}
                className="px-2.5 py-1.5 text-left rounded-lg bg-white border border-[#DFE6E1] hover:border-[#173B35] hover:bg-emerald-50/50 transition cursor-pointer text-xs"
              >
                <div className="font-bold text-[#142420] truncate">Priya V.</div>
                <div className="text-[10px] text-[#52665E] truncate">MSME Owner</div>
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-6 bg-red-50 border border-red-200 p-3 rounded-xl flex gap-2 items-center text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="identifier" className="block text-xs font-bold text-[#142420] mb-1">
                Email Address or Registered Mobile
              </label>
              <input
                id="identifier"
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-[#DFE6E1] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A56]/30 focus:border-[#2D6A56] bg-white transition"
                placeholder="e.g. citizen@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold text-[#142420] mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#DFE6E1] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A56]/30 focus:border-[#2D6A56] bg-white transition pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7E938B] hover:text-[#142420] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-[#52665E]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-[#173B35] focus:ring-[#2D6A56]"
                />
                <span>Remember me</span>
              </label>

              <Link
                to={ROUTES.FORGOT_PASSWORD}
                className="font-semibold text-[#173B35] hover:text-[#2D6A56] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#173B35] hover:bg-[#12312B] text-white font-bold rounded-xl transition-all text-xs sm:text-sm shadow-xs hover:shadow cursor-pointer disabled:opacity-50"
            >
              {isLoading ? 'Signing In...' : 'Sign In to Citizen Dashboard'}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-[#52665E]">
            Don&apos;t have a citizen profile?{' '}
            <Link
              to={ROUTES.REGISTER}
              className="font-bold text-[#173B35] hover:text-[#2D6A56] hover:underline inline-flex items-center"
            >
              Register new profile <ArrowRight className="ml-1 w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
