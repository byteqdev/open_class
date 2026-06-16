'use client';

import React, { useState } from 'react';
import Link from 'next/link';
// Tumeongeza useSearchParams hapa
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';

// Kuanzisha Supabase hapa hapa ili kukata mzizi wa path errors
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams(); // Hook ya kusoma query parameters kwenye URL
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    
    try {
      // 1. Log in kupitia Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      if (authData?.user) {
        // 2. Vuta role ya mtumiaji kwa kutumia .maybeSingle() ili kuzuia "Cannot coerce..." error
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', authData.user.id)
          .maybeSingle(); // Njia salama isiyotema error matokeo yakiyumba

        if (profileError) throw profileError;

        // Kama mtumiaji hana profile bado, tunampa default ya 'student'
        const userRole = profile?.role ? profile.role.toLowerCase() : 'student';

        // 3. MREJESHO MPYA (FLOW ENHANCEMENT):
        // Angalia kama kuna ukurasa maalum mtumiaji alitoka (e.g., kule kwenye mada ya forum)
        const redirectTo = searchParams.get('redirectTo');

        if (redirectTo) {
          // Kama alitoka kwenye forum, mrudishe palepale bila kujali role yake
          router.push(redirectTo);
        } else {
          // Kama hana param ya kurejea, endelea na uelekezaji wa kawaida wa kutumia Role
          if (userRole === 'admin') {
            router.push('/admin-dashboard'); 
          } else if (userRole === 'instructor') {
            router.push('/instructor/dashboard'); 
          } else {
            router.push('/dashboard'); 
          }
        }

        router.refresh();
      }
    } catch (error: any) {
      console.error("Login session error:", error);
      setErrorMsg(error.message || "Barua pepe au Nywila si sahihi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden selection:bg-[var(--primary)]/30 selection:text-white bg-[#04130a]">
      
      {/* Background Animated Ambient Gradients */}
      <div className="absolute top-[-25%] left-[-15%] w-[600px] h-[600px] bg-[var(--primary)] opacity-10 rounded-full blur-[130px] pointer-events-none animate-float-slow animate-glow" />
      <div className="absolute bottom-[-25%] right-[-15%] w-[600px] h-[600px] bg-[var(--primary)] opacity-5 rounded-full blur-[130px] pointer-events-none animate-float-reverse animate-pulse-soft" />

      {/* Main Glassmorphic Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="glass w-full max-w-md rounded-2xl p-8 shadow-[0_0_50px_-12px_rgba(0,0,0,0.8)] z-10 hover:border-[var(--primary)]/30 transition-colors duration-300 relative"
      >
        
        {/* Back to Home Button */}
        <div className="absolute top-6 left-6">
          <Link href="/">
            <motion.div 
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center p-2 rounded-xl bg-[var(--background)] border border-white/5 text-gray-400 hover:text-[var(--primary)] hover:border-[var(--primary)]/30 transition-colors cursor-pointer"
              title="Back to home"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </motion.div>
          </Link>
        </div>

        {/* Header / Brand Logo */}
        <div className="text-center mb-8 mt-4">
          <h2 className="text-2xl font-semibold text-white tracking-tight">Welcome Back</h2>
          <p className="text-gray-400 text-sm mt-1.5">Sign in to continue your limitless learning journey</p>
        </div>

        {/* Alert ya Error ikiwaka */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-5 p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl font-medium text-center"
          >
            {errorMsg}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Email Input */}
          <div>
            <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[var(--background)] border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/30 transition-all duration-200 text-sm"
              placeholder="name@domain.com"
            />
          </div>

          {/* Password Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                Password
              </label>
              <Link href="/forgot-password" className="text-xs text-[var(--primary)] hover:brightness-125 hover:underline font-medium transition-all">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[var(--background)] border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/30 transition-all duration-200 text-sm"
              placeholder="••••••••"
            />
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              className="h-4 w-4 rounded bg-[var(--background)] border-white/5 text-[var(--primary)] focus:ring-[var(--primary)] focus:ring-offset-0 cursor-pointer"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400 select-none cursor-pointer hover:text-gray-300 transition-colors">
              Remember this device
            </label>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={isLoading}
            className="w-full bg-[var(--primary)] text-[var(--background)] font-bold py-3 px-4 rounded-xl transition-all duration-200 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center h-11 text-sm mt-6 cursor-pointer"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-[var(--background)]" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              'Sign In'
            )}
          </motion.button>
        </form>

        {/* Split Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
            <span className="bg-[#07190f] px-3 text-gray-500">Or continue with</span>
          </div>
        </div>

        {/* Identity Providers (Social Logins) */}
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="flex items-center justify-center gap-2 py-2.5 border border-white/5 rounded-xl bg-[var(--background)] text-white hover:bg-white/[0.02] hover:border-white/10 transition-all text-sm font-medium cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" />
            </svg>
            Google
          </button>
          <button type="button" className="flex items-center justify-center gap-2 py-2.5 border border-white/5 rounded-xl bg-[var(--background)] text-white hover:bg-white/[0.02] hover:border-white/10 transition-all text-sm font-medium cursor-pointer">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </button>
        </div>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-400 mt-8">
          Don't have an account?{' '}
          <Link href="/register" className="text-[var(--primary)] hover:brightness-125 font-semibold transition-all duration-200">
            Sign up for free
          </Link>
        </p>

      </motion.div>
    </div>
  );
}