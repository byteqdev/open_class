'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { toast } from 'sonner'; // 1. Leta toast hapa

// TypeScript Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Hapa utaunganisha na backend yako baadae (Supabase au API Endpoint)
    console.log("Sending Message:", form);

    setTimeout(() => {
      setIsLoading(false);
      
      // 2. Badala ya alert(), tunatupa toast ya kisasa kabisa hapa
      toast.success("Message sent successfully!", {
        description: "Tutakupigia au kukujibu kupitia email ndani ya masaa 24.",
        style: {
          background: "var(--card, #030d07)", // Inasoma background ya kadi zako giza
          border: "1px solid rgba(34, 197, 94, 0.2)", // Border nyembamba ya kijani
          color: "#fff",
          fontFamily: "'Poppins', sans-serif",
        },
      });

      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col justify-center items-center px-4 py-12 lg:py-24 relative overflow-hidden selection:bg-[var(--primary)]/30 selection:text-white">
      
      {/* BACKGROUND AMBIENT GLOWS */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[var(--primary)] opacity-10 rounded-full blur-[150px] pointer-events-none animate-float-slow" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] bg-[var(--primary)] opacity-5 rounded-full blur-[150px] pointer-events-none animate-float-reverse" />

<div className="mb-8 sm:mb-4 flex justify-start">
          <a
            href="/" 
            className="group inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition-colors bg-zinc-900/40 hover:bg-zinc-900/80 px-4 py-2 rounded-xl border border-zinc-800/60 shadow-sm"
          >
            <svg 
              className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth="2.5" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Homepage
          </a>
        </div>

      {/* TOP HEADER SECTION */}
      <div className="text-center max-w-2xl mb-16 z-10">
        <h1 className="text-4xl lg:text-5xl font-black text-white tracking-tight mt-2">
          Get in Touch
        </h1>
        <p className="text-gray-400 mt-4 text-base lg:text-lg">
          Have a question or want to partner with us? Reach out, our team is ready to help you without limits.
        </p>
      </div>


      {/* MAIN CONTENT GRID (Split Layout) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 z-10 px-2 lg:px-6"
      >
        
        {/* UPANDE WA KUSHOTO: Contact Information (Cards) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6 justify-center">
          
          {/* Card 1: Email */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="glass rounded-[2rem] p-6 lg:p-8 flex items-start gap-5 hover:border-[var(--primary)]/20 transition-all duration-300"
          >
            <div className="p-4 bg-[var(--card)] rounded-2xl border border-white/5 text-[var(--primary)]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 17.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Us</h3>
              <p className="text-white font-semibold text-lg mt-1 break-all">openclasstz@info.com</p>
              <p className="text-gray-400 text-xs mt-1">Response within 24 hours</p>
            </div>
          </motion.div>

          {/* Card 2: Location */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="glass rounded-[2rem] p-6 lg:p-8 flex items-start gap-5 hover:border-[var(--primary)]/20 transition-all duration-300"
          >
            <div className="p-4 bg-[var(--card)] rounded-2xl border border-white/5 text-[var(--primary)]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Our Headquarters</h3>
              <p className="text-white font-semibold text-lg mt-1">Dar es Salaam, Tanzania</p>
              <p className="text-gray-400 text-xs mt-1">Kigamboni, Kibada road</p>
            </div>
          </motion.div>

          {/* Card 3: Phone */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="glass rounded-[2rem] p-6 lg:p-8 flex items-start gap-5 hover:border-[var(--primary)]/20 transition-all duration-300"
          >
            <div className="p-4 bg-[var(--card)] rounded-2xl border border-white/5 text-[var(--primary)]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone </h3>
              <p className="text-white font-semibold text-lg mt-1">+255 636 604 577</p>
            </div>
          </motion.div>

        </div>

        {/* UPANDE WA KULIA: Contact Form Box */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="col-span-1 lg:col-span-7 glass rounded-[2.5rem] p-8 lg:p-10 shadow-[0_0_60px_-15px_rgba(0,0,0,0.7)]"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Input Row: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm"
                  placeholder="your email"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm"
                placeholder="How can we help?"
              />
            </div>

            {/* Message Box */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[var(--background)] border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/10 transition-all duration-300 text-sm resize-none"
                placeholder="Write your message here..."
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.01, boxShadow: "0 20px 40px -15px rgba(34, 197, 94, 0.25)" }}
                whileTap={{ scale: 0.99 }}
                disabled={isLoading}
                type="submit"
                className="w-full bg-[var(--primary)] text-[var(--background)] font-black py-5 rounded-2xl transition-all duration-300 flex justify-center items-center text-sm tracking-widest uppercase cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-3 border-[var(--background)] border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Send Message"
                )}
              </motion.button>
            </div>

          </form>
        </motion.div>

      </motion.div>
    </div>
  );
}