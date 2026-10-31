'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify and try again.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong during registration.');
      }

      router.push('/signin');
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <main className="h-screen w-screen bg-[#FDFCF8] text-black grid grid-cols-1 lg:grid-cols-2 overflow-hidden selection:bg-black selection:text-white">
      
      {/* LEFT PANEL: Luxury Branding */}
      <section className="hidden lg:flex flex-col justify-between bg-[#111111] p-12 xl:p-16 relative overflow-hidden h-full">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 -right-20 w-80 h-80 bg-stone-500/10 rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10">
          <Link 
            href="/" 
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-white hover:text-gray-300 transition-colors"
          >
            Devira Naturals
          </Link>
        </div>

        <div className="relative z-10 max-w-lg">
          <h2 className="text-3xl xl:text-4xl font-light tracking-tight text-white leading-[1.3] mb-4">
            Begin your journey <br /> to balanced skincare.
          </h2>
          <div className="w-12 h-[1px] bg-white/30 mb-4"></div>
          <p className="text-xs xl:text-sm text-gray-400 font-light leading-relaxed max-w-sm">
            Create an account to track orders, curate your personal botanical bag, and receive bespoke recommendations.
          </p>
        </div>

        <div className="relative z-10 flex gap-6 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">
          <span>Cruelty-Free</span>
          <span>•</span>
          <span>Botanical</span>
          <span>•</span>
          <span>Pure</span>
        </div>
      </section>

      {/* RIGHT PANEL: Minimalist Registration Form */}
      <section className="flex flex-col justify-center items-center p-8 sm:p-12 lg:p-16 h-full overflow-y-auto">
        <div className="w-full max-w-[380px] my-auto">
          
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="text-[10px] uppercase tracking-[0.3em] font-bold text-black">
              Devira Naturals
            </Link>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl xl:text-3xl font-light tracking-wide text-black uppercase mb-2">
              Create Account
            </h1>
            <p className="text-xs text-gray-500 font-light">
              Enter your details to register a new profile.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-medium tracking-wide text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative group">
              <label 
                htmlFor="name" 
                className="block text-[10px] uppercase tracking-[0.15em] font-bold text-gray-400 mb-1 transition-colors group-focus-within:text-black"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-1.5 text-sm xl:text-base text-black placeholder-gray-300 focus:outline-none focus:border-black transition-colors rounded-none"
                placeholder="John Doe"
              />
            </div>

            <div className="relative group">
              <label 
                htmlFor="email" 
                className="block text-[10px] uppercase tracking-[0.15em] font-bold text-gray-400 mb-1 transition-colors group-focus-within:text-black"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-1.5 text-sm xl:text-base text-black placeholder-gray-300 focus:outline-none focus:border-black transition-colors rounded-none"
                placeholder="name@example.com"
              />
            </div>

            <div className="relative group">
              <div className="flex items-center justify-between mb-1">
                <label 
                  htmlFor="password" 
                  className="block text-[10px] uppercase tracking-[0.15em] font-bold text-gray-400 transition-colors group-focus-within:text-black"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[10px] uppercase tracking-[0.1em] text-gray-400 hover:text-black transition-colors font-bold"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-1.5 text-sm xl:text-base text-black placeholder-gray-300 focus:outline-none focus:border-black transition-colors rounded-none"
                placeholder="••••••••"
              />
            </div>

            <div className="relative group">
              <label 
                htmlFor="confirmPassword" 
                className="block text-[10px] uppercase tracking-[0.15em] font-bold text-gray-400 mb-1 transition-colors group-focus-within:text-black"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-1.5 text-sm xl:text-base text-black placeholder-gray-300 focus:outline-none focus:border-black transition-colors rounded-none"
                placeholder="••••••••"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white py-3.5 text-[11px] uppercase tracking-[0.25em] font-bold hover:bg-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-[1px] border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating Account</span>
                  </>
                ) : (
                  'Sign Up'
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-light text-gray-500">
            <span>Already have an account?</span>
            <Link 
              href="/signin" 
              className="text-black font-bold uppercase tracking-[0.1em] text-[10px] hover:text-gray-600 transition-colors"
            >
              Sign In
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}