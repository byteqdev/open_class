'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { handleEnrollment } from '@/lib/actions/enrollment';
import { Video, Award, Dumbbell, ShieldCheck, HelpCircle } from 'lucide-react';

interface CourseSidebarProps {
  course: {
    id: string;
    price: number;
    discount_price?: number;
    is_free: boolean;
    [key: string]: any; // Kwa ajili ya data zingine zinazokuja kutoka kwenda kwenye object ya kozi
  };
}

export default function CourseSidebar({ course }: CourseSidebarProps) {
  // Piga hesabu ya bei ya sasa au kama ni bure
  const displayPrice = course.is_free ? 'Bure' : `Tsh ${Number(course.price).toLocaleString()}`;
  const originalPrice = course.discount_price ? `Tsh ${Number(course.discount_price).toLocaleString()}` : 'Tsh 99,000';

  return (
    <div className="w-full max-w-[400px] bg-[#0C0C0C] border border-white/5 rounded-2xl p-6 sticky top-24 space-y-6">
      
      {/* 1. PRICE SECTION */}
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
          Course Investment
        </span>
        <div className="flex items-baseline gap-3 mt-1">
          <span className="text-3xl font-black text-white">
            {displayPrice}
          </span>
          {!course.is_free && (
            <span className="text-sm text-zinc-500 line-through font-normal">
              {originalPrice}
            </span>
          )}
        </div>
      </div>

      {/* 2. ENROLL BUTTON SECTION (Server Action + Framer Motion) */}
      <form action={handleEnrollment.bind(null, course.id)} className="w-full">
        <motion.button
          type="submit"
          whileHover={
            course.is_free
              ? { scale: 1.02, boxShadow: "0px 0px 25px rgba(236, 230, 230, 0.62)" }
              : { scale: 1.02, boxShadow: "0px 0px 25px rgba(16, 185, 129, 0.4)" }
          }
          whileTap={{ scale: 0.97 }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 10,
            mass: 0.5
          }}
          className={
            course.is_free
              ? "w-full relative z-10 bg-white/5 hover:bg-white/10 text-emerald-400 font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 tracking-wider uppercase text-sm cursor-pointer shadow-lg select-none border border-emerald-500/20"
              : "w-full relative z-10 bg-white-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 tracking-wider uppercase text-sm cursor-pointer shadow-lg select-none"
          }
        >
          <span className="relative z-10 pointer-events-none">
            {course.is_free ? "Enroll now" : "Enroll Now"}
          </span>
        </motion.button>
      </form>

      {/* 3. WHAT'S INCLUDED SECTION */}
      <div className="pt-6 border-t border-white/5 space-y-4 text-xs">
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
          This Course Includes:
        </p>

        {/* Video Lectures */}
        <div className="flex items-center justify-between text-zinc-400">
          <div className="flex items-center gap-2.5">
            <Video size={16} className="text-emerald-500/60" />
            <span>Full HD Videos</span>
          </div>
          <span className="font-medium text-white">On-Demand</span>
        </div>

        {/* Exercises */}
        <div className="flex items-center justify-between text-zinc-400">
          <div className="flex items-center gap-2.5">
            <Dumbbell size={16} className="text-emerald-500/60" />
            <span>Practical Exercises</span>
          </div>
          <span className="font-medium text-white">Included</span>
        </div>

        {/* Certificate */}
        <div className="flex items-center justify-between text-zinc-400">
          <div className="flex items-center gap-2.5">
            <Award size={16} className="text-emerald-500/60" />
            <span>Verified Certificate</span>
          </div>
          <span className="font-medium text-white">Yes</span>
        </div>

        {/* Support */}
        <div className="flex items-center justify-between text-zinc-400">
          <div className="flex items-center gap-2.5">
            <HelpCircle size={16} className="text-emerald-500/60" />
            <span>Instructor Support</span>
          </div>
          <span className="font-medium text-white">24/7 Live</span>
        </div>
      </div>

      {/* 4. SECURITY FOOTER */}
      <div className="pt-4 border-t border-white/5 flex items-center gap-2 justify-center text-[10px] text-zinc-500">
        <ShieldCheck size={14} className="text-emerald-500/40" />
        <span>Secure checkout. Access granted instantly.</span>
      </div>

    </div>
  );
}