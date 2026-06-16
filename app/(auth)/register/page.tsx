'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, Variants } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';

// Kuanzisha Supabase hapa hapa ili kukata mzizi wa path errors
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Define variants outside the component with explicit TypeScript type
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    try {
      // 1. Msajili mtumiaji kwenye Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      if (authData?.user) {
        // 2. Insert taarifa zake kwenye table ya 'profiles'
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            {
              id: authData.user.id,
              full_name: formData.name, // Inatupa jina kwenye 'full_name' vizuri
              email: formData.email,
              role: 'student',         // 'student' kama ilivyo kule kwenye DB yako
            },
          ]);

        if (profileError) throw profileError;

        setSuccessMsg('Akaunti imeundwa kikamilifu! Unahamishwa kwenda login...');
        
        // Mpeleke kwenye login baada ya sekunde 2
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      setErrorMsg(error.message || "Kuna shida imetokea wakati wa usajili.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden selection:bg-[var(--primary)]/30 selection:text-white bg-[#04130a]">
      
      {/* Background Ambient Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] bg-[var(--primary)] opacity-10 rounded-full blur-[150px] pointer-events-none animate-float-slow animate-glow" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-[var(--primary)] opacity-5 rounded-full blur-[150px] pointer-events-none animate-float-reverse animate-pulse-soft" />

      {/* Navigation: Back Arrow */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-10 left-10 hidden lg:block"
      >
        <Link href="/">
          <div className="flex items-center gap-3 text-gray-400 hover:text-[var(--primary)] transition-colors group cursor-pointer">
            <div className="p-2 glass rounded-xl group-hover:border-[var(--primary)]/30">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </div>
            <span className="text-sm font-medium tracking-wide">Back to website</span>
          </div>
        </Link>
      </motion.div>

      {/* Main Registration Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass w-full max-w-[500px] rounded-[2.5rem] p-10 lg:p-12 shadow-[0_0_80px_-20px_rgba(0,0,0,0.8)] z-10 relative"
      >
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <motion.h1 
            variants={itemVariants} initial="hidden" animate="visible"
            className="text-3xl font-bold text-white mt-4 tracking-tight"
          >
            Create Account
          </motion.h1>
          <motion.p 
            variants={itemVariants} initial="hidden" animate="visible"
            className="text-gray-400 mt-2 text-sm"
          >
            Join thousands of students learning without limits.
          </motion.p>
        </div>

        {/* Alerts za Kosa au Mafanikio */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="mb-5 p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center font-medium"
          >
            {errorMsg}
          </motion.div>
        )}

        {successMsg && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="mb-5 p-3 text-xs bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-center font-medium"
          >
            {successMsg}
          </motion.div>
        )}

        {/* Social Sign Up */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <motion.button type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="flex items-center justify-center gap-3 py-3 px-4 glass rounded-2xl hover:bg-white/5 transition-all text-sm font-medium text-white border-white/10 cursor-pointer">
             <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
             Google
          </motion.button>
          <motion.button type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="flex items-center justify-center gap-3 py-3 px-4 glass rounded-2xl hover:bg-white/5 transition-all text-sm font-medium text-white border-white/10 cursor-pointer">
             <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5 invert" alt="Github" />
             GitHub
          </motion.button>
        </div>

        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
          <span className="relative bg-[#07190f] px-4 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Or sign up with email</span>
        </div>

        {/* Registration Form */}
        <motion.form 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit} 
          className="space-y-6"
        >
          
          {/* Full Name Field */}
          <motion.div variants={itemVariants}>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2 px-1">Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm"
              placeholder="John Doe"
            />
          </motion.div>

          {/* Email Field */}
          <motion.div variants={itemVariants}>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2 px-1">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm"
              placeholder="john@example.com"
            />
          </motion.div>

          {/* Password Field */}
          <motion.div variants={itemVariants} className="relative">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2 px-1">Create Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm pr-12"
                placeholder="••••••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[var(--primary)] transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.06m0 0l6.303 6.303m0 0L15.388 15.388m1.112-1.112l3.048 3.048m-1.112-1.112A9.96 9.96 0 0121.542 12c-1.274-4.057-5.064-7-9.542-7-1.248 0-2.43.226-3.517.639m0 0L7.05 4.05m0 0L4 7" /></svg>
                )}
              </button>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants} className="pt-4">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -15px rgba(34, 197, 94, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className="w-full bg-[var(--primary)] text-[var(--background)] font-black py-5 rounded-[1.25rem] transition-all duration-300 flex justify-center items-center text-sm tracking-widest uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-[var(--background)] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Get Started Free"
              )}
            </motion.button>
          </motion.div>
        </motion.form>

        {/* Footer Link */}
        <motion.p 
          variants={itemVariants}
          className="text-center text-sm text-gray-500 mt-10"
        >
          Already a member?{' '}
          <Link href="/login" className="text-white hover:text-[var(--primary)] font-bold transition-all underline underline-offset-8 decoration-white/10 hover:decoration-[var(--primary)]">
            Log In
          </Link>
        </motion.p>

      </motion.div>

      {/* Trust Badges */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 flex gap-8 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700"
      >
        <img src="https://www.svgrepo.com/show/303251/mysql-logo.svg" className="h-6 invert" alt="MySQL" />
        <img src="https://www.svgrepo.com/show/354113/nextjs-icon.svg" className="h-6 invert" alt="NextJS" />
      </motion.div>
    </div>
  );
}