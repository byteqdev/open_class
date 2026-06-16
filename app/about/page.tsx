'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#04130a] text-white relative overflow-hidden selection:bg-green-500/30 font-['Poppins',_sans-serif]">
      
      {/* EFFECT YA MWANGA WA KIJANI LAINI */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/[0.03] blur-[130px] pointer-events-none select-none z-[1]" />
      
      {/* KONTENA KUU */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 relative z-20 w-full pt-20 md:pt-32 pb-32">

        {/* BUTTON YA KURUDI HOME - Sasa ipo ndani ya container na ina margin thabiti */}
        <div className="mb-10 md:mb-6 flex justify-start">
          <Link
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
          </Link>
        </div>

        {/* ==========================================
            SECTION 1: HERO SECTION 
           ========================================== */}
        <section className="text-center mb-20 lg:mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Empowering Minds <br /> 
              <span className="text-green-500">Without Limits.</span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto opacity-90">
              OpenClass is a premier digital learning ecosystem designed to bridge the gap between 
              ambition and expertise. We provide a borderless platform for acquiring world-class skills.
            </p>
          </motion.div>
        </section>

        {/* ==========================================
            SECTION 2: MISSION & VISION GRID 
           ========================================== */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-24 lg:mb-36"
        >
          {/* Mission Card */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ scale: 1.01, y: -2 }}
            whileTap={{ scale: 0.99 }}
            className="bg-gray-900/40 backdrop-blur-md rounded-[2rem] p-8 sm:p-10 border border-white/5 hover:border-green-500/20 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base opacity-95">
                To democratize education by making high-quality, professional, and technical skills 
                accessible to anyone, anywhere. We believe that financial or geographical barriers 
                should never dictate an individual's potential to grow.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ scale: 1.01, y: -2 }}
            whileTap={{ scale: 0.99 }}
            className="bg-gray-900/40 backdrop-blur-md rounded-[2rem] p-8 sm:p-10 border border-white/5 hover:border-green-500/20 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">Our Vision</h2>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base opacity-95">
                To become the world's most trusted learning platform, fostering a global 
                community of lifelong learners who are equipped to thrive in the rapidly evolving 
                digital economy.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* ==========================================
            SECTION 3: CORE PILLARS SECTION 
           ========================================== */}
        <section className="mb-24 lg:mb-36">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-xs font-bold text-green-500 uppercase tracking-[0.25em] mb-2">Why OpenClass?</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">The Pillars of our Platform</h3>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {/* Pillar 1 */}
            <motion.div 
              variants={itemVariants} 
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="bg-gray-900/30 backdrop-blur-md rounded-[2rem] p-8 border border-white/5 group hover:bg-gray-900/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-green-500 mb-6 border border-white/5 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Practical Skills</h4>
              <p className="text-gray-400 text-sm leading-relaxed opacity-90">
                We focus on high-impact skills that are directly applicable in the modern job market, 
                from software engineering to digital entrepreneurship.
              </p>
            </motion.div>

            {/* Pillar 2 */}
            <motion.div 
              variants={itemVariants} 
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="bg-gray-900/30 backdrop-blur-md rounded-[2rem] p-8 border border-white/5 group hover:bg-gray-900/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-green-500 mb-6 border border-white/5 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Borderless Access</h4>
              <p className="text-gray-400 text-sm leading-relaxed opacity-90">
                Education knows no boundaries. OpenClass is built to run smoothly even in 
                low-bandwidth environments, ensuring no student is left behind.
              </p>
            </motion.div>

            {/* Pillar 3 */}
            <motion.div 
              variants={itemVariants} 
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="bg-gray-900/30 backdrop-blur-md rounded-[2rem] p-8 border border-white/5 group hover:bg-gray-900/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-green-500 mb-6 border border-white/5 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">AI Experience</h4>
              <p className="text-gray-400 text-sm leading-relaxed opacity-90">
                Leveraging the latest in AI to provide personalized learning paths, 
                real-time assistance, and intelligent insights for every student.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* ==========================================
            SECTION 4: CALL TO ACTION (CTA)
           ========================================== */}
        <section>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.005, y: -1 }}
            whileTap={{ scale: 0.995 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            viewport={{ once: true }}
            className="bg-gray-900/20 backdrop-blur-md rounded-[2.5rem] p-8 sm:p-16 text-center border border-white/5 hover:border-green-500/10 shadow-2xl relative overflow-hidden group"
          >
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8 tracking-tight">
              Ready to Start Your Journey?
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Link href="/register" className="w-full sm:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 600, damping: 25 }}
                  className="relative w-full sm:w-auto bg-green-500 text-gray-950 font-black px-8 py-4 rounded-xl text-xs uppercase tracking-widest shadow-[0_4px_20px_rgba(74,222,128,0.2)] hover:shadow-[0_0_35px_rgba(74,222,128,0.5)] overflow-hidden cursor-pointer border border-green-400/20 transition-all duration-300 group/btn"
                >
                  {/* Liquid Gloss reflection ya kisasa kwa kutumia Tailwind transition safi */}
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/[0.35] to-transparent -translate-x-full group-hover/btn:animate-[shimmer_0.8s_infinite] transition-transform duration-1000" />
                  
                  {/* Lensed Deep Gradient */}
                  <span className="absolute inset-0 bg-gradient-to-b from-white/[0.15] via-transparent to-black/[0.08] pointer-events-none" />

                  <span className="relative z-20">Join for Free</span>
                </motion.button>
              </Link>
              
              <Link href="/courses" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto text-white font-bold px-8 py-4 rounded-xl text-xs border border-white/10 hover:bg-white/5 transition-all cursor-pointer bg-zinc-900/20 backdrop-blur-sm">
                  Browse Courses
                </button>
              </Link>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}