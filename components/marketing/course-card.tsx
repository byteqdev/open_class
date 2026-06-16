"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface CourseCardProps {
  title: string;
  description: string;
  price: number | string;
  slug: string;
  thumbnail: string;
  duration?: string;
  level?: string;
}

export default function CourseCard({
  title,
  description,
  price,
  slug,
  thumbnail,
  duration,
  level,
}: CourseCardProps) {
  
  const formattedPrice = typeof price === 'number' 
    ? price === 0 ? 'Free' : `$${price}.00`
    : price;

  return (
    <motion.div
      whileHover={{ 
        scale: 1.02,
        y: -2
      }}
      transition={{ 
        type: "spring", 
        stiffness: 400, 
        damping: 25 
      }}
      className="w-full max-w-[380px] mx-auto"
    >
      <Link 
        href={`/courses/${slug}`}
        className="group flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-md transition-all duration-300 hover:border-green-500/30 hover:bg-green-500/[0.02] hover:shadow-[0_0_25px_rgba(34,197,94,0.06)] h-[100px]"
      >
        
        {/* 1. KUSHOTO: IKONI/THUMBNAIL NDOGO YA MRABA */}
        <div className="relative w-14 h-14 shrink-0 overflow-hidden rounded-xl bg-zinc-900/50 border border-white/10 flex items-center justify-center">
          <Image
            src={thumbnail || "/images/course-placeholder.jpg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
            sizes="56px"
          />
        </div>

        {/* 2. KULIA: MAANDISHI NA BEI (COMPACT LAYOUT) */}
        <div className="flex flex-col flex-1 min-w-0 justify-center">
          
          {/* TITLE (Ndogo na safi ya mstari mmoja) */}
          <h3 className="text-sm font-bold text-white tracking-tight truncate group-hover:text-green-400 transition-colors duration-300">
            {title}
          </h3>

          {/* PRICE (Bei tulivu chini ya jina kama picha yako) */}
          <p className="text-xs font-medium text-zinc-400 mt-0.5 group-hover:text-green-300/90 transition-colors duration-300">
            {formattedPrice}
          </p>

          {/* TECH BADGES / MINI ICONS PLACEHOLDER */}
          <div className="flex items-center gap-1 mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-4 h-4 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[8px] text-zinc-400 font-bold">
              JS
            </div>
            <div className="w-4 h-4 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[8px] text-zinc-400 font-bold">
              TS
            </div>
            {duration && (
              <span className="text-[9px] text-zinc-500 font-medium ml-1">
                • {duration}
              </span>
            )}
          </div>

        </div>

        {/* 3. MSHALE WA KUSHUA WA KUTELEZA (Hover indicator) */}
        <div className="text-zinc-600 group-hover:text-green-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 pr-1 shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </div>

      </Link>
    </motion.div>
  );
}