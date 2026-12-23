import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Shield } from 'lucide-react';
import ROUTES from '@/constants/routes';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F6F8F6] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans text-[#142420]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to={ROUTES.HOME} className="inline-flex items-center gap-2.5 mb-6 group">
          <div className="w-10 h-10 rounded-xl bg-[#173B35] flex items-center justify-center text-white shadow-xs transition-transform group-hover:scale-105">
            <Shield className="h-5 w-5 text-[#E4A94F]" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-[#142420]">
            Gov<span className="text-[#2D6A56]">Connect</span>
          </span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-6 sm:px-10 shadow-sm rounded-2xl border border-[#DFE6E1]">
          {!isSubmitted ? (
            <>
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-[#142420]">Reset Citizen Password</h2>
                <p className="mt-2 text-xs sm:text-sm text-[#52665E]">
                  Enter the email address associated with your citizen account and we will send you a verification link.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-[#142420] mb-1">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#DFE6E1] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A56]/30 focus:border-[#2D6A56] bg-white transition"
                    placeholder="citizen@example.com"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-xs text-xs sm:text-sm font-bold text-white bg-[#173B35] hover:bg-[#12312B] focus:outline-none transition cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? 'Sending verification...' : 'Send Password Reset Link'}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-2xl bg-emerald-50 border border-emerald-200/60 mb-5">
                <CheckCircle2 className="h-7 w-7 text-emerald-700" />
              </div>
              <h2 className="text-2xl font-bold text-[#142420] mb-2">Check Your Email</h2>
              <p className="text-xs sm:text-sm text-[#52665E] mb-6 leading-relaxed">
                Password reset instructions have been dispatched to{' '}
                <span className="font-semibold text-[#142420]">{email}</span>.
              </p>
            </div>
          )}

          <div className="mt-6 flex justify-center border-t border-[#DFE6E1] pt-4">
            <Link
              to={ROUTES.LOGIN}
              className="inline-flex items-center text-xs font-bold text-[#173B35] hover:text-[#2D6A56] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
