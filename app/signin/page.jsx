'use client';

import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function SignInPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      if (session?.user?.role === 'admin') {
        router.replace('/admin/products');
      } else {
        router.replace('/shop');
      }
    }
  }, [status, session, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError('Incorrect email or password. Please try again.');
        setIsSubmitting(false);
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
        <div className="w-8 h-8 border-[1px] border-gray-300 border-t-black rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#FDFCF8] text-black grid grid-cols-1 lg:grid-cols-2 selection:bg-black selection:text-white">
      
      {/* LEFT PANEL: Luxury Branding (Hidden on small screens) */}
      <section className="hidden lg:flex flex-col justify-between bg-[#111111] p-16 xl:p-24 relative overflow-hidden">
        {/* Subtle background glow effect for depth */}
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
          <h2 className="text-4xl xl:text-5xl font-light tracking-tight text-white leading-[1.3] mb-6">
            The essence of pure <br /> botanical formulations.
          </h2>
          <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
          <p className="text-sm text-gray-400 font-light leading-relaxed max-w-sm">
            Access your curated collection, manage your daily rituals, and explore our newest arrivals designed for balanced, radiant skin.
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

      {/* RIGHT PANEL: Minimalist Form */}
      <section className="flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 relative">
        <div className="w-full max-w-[400px]">
          
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="lg:hidden text-center mb-16">
            <Link href="/" className="text-[10px] uppercase tracking-[0.3em] font-bold text-black">
              Devira Naturals
            </Link>
          </div>

          <div className="mb-14">
            <h1 className="text-3xl font-light tracking-wide text-black uppercase mb-3">
              Sign In
            </h1>
            <p className="text-sm text-gray-500 font-light">
              Enter your details to access your account.
            </p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-medium tracking-wide text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Email Input */}
            <div className="relative group">
              <label 
                htmlFor="email" 
                className="block text-[10px] uppercase tracking-[0.15em] font-bold text-gray-400 mb-2 transition-colors group-focus-within:text-black"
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
                className="w-full bg-transparent border-b border-gray-300 py-2.5 text-base text-black placeholder-gray-300 focus:outline-none focus:border-black transition-colors rounded-none"
                placeholder="name@example.com"
              />
            </div>

            {/* Password Input */}
            <div className="relative group">
              <div className="flex items-center justify-between mb-2">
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
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-2.5 text-base text-black placeholder-gray-300 focus:outline-none focus:border-black transition-colors rounded-none"
                placeholder="••••••••"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white py-5 text-[11px] uppercase tracking-[0.25em] font-bold hover:bg-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-[1px] border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authenticating</span>
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </div>
          </form>

          {/* Footer Links */}
          <div className="mt-14 flex flex-col items-center gap-4 text-xs font-light text-gray-500">
            <Link href="#" className="hover:text-black transition-colors underline-offset-4 hover:underline">
              Forgot your password?
            </Link>
            <div className="flex gap-2">
              <span>Don't have an account?</span>
              <Link 
                href="/signup" 
                className="text-black font-bold uppercase tracking-[0.1em] text-[10px] hover:text-gray-600 transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}