'use client';

import React, { MouseEvent, useState } from "react";
import Link from "next/link";
import FadeUp from "@/components/animations/fade-up";
import { motion } from "framer-motion";

export default function Hero() {
  const [isHoveringStart, setIsHoveringStart] = useState(false);
  const [isHoveringExplore, setIsHoveringExplore] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    currentTarget.style.setProperty("--x", `${x}px`);
    currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col justify-between">
      
      {/* BACKGROUND VIDEO WITH OBJECT COVER */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/university.mp4" type="video/mp4" />
          Samahani, browser yako haisupport video za background.
        </video>
      </div>

      {/* DARK OVERLAYS */}
      <div className="absolute inset-0 bg-black/55 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#04130a]/40 to-[#04130a] z-[2]" />

      {/* CONTENT - FORCED TO CENTER BOTH VERTICALLY AND HORIZONTALLY */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-20">
        <div className="mx-auto max-w-7xl px-6 w-full flex flex-col items-center justify-center text-center">
          <FadeUp>
            <div className="max-w-3xl flex flex-col items-center justify-center text-center">
              
              {/* TITLE (Centered text) */}
              <h1 className="gradient-text text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl text-center w-full">
                Learn
                <br />
                Without Limits
              </h1>

              {/* DESCRIPTION (Centered paragraph) */}
              <p className="mt-8 max-w-xl text-base leading-relaxed md:text-lg text-zinc-300 text-center mx-auto">
                Modern education powered by AI,
                immersive experiences,
                and world-class instructors.
              </p>
              <br />
   
              {/* ACTIONS (Centered buttons grid) */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center justify-center w-full mt-4">

                {/* Start Learning Button */}
                <motion.div
                  whileHover={{ scale: 1.06, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14 }}
                  className="w-full sm:w-auto"
                >
                  <Link 
                    href="/login" 
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHoveringStart(true)}
                    onMouseLeave={() => setIsHoveringStart(false)}
                    className="group relative block w-full sm:w-auto text-center rounded-2xl bg-green-500 px-8 py-4 font-semibold text-black overflow-hidden shadow-lg shadow-green-500/5 hover:shadow-[0_20px_40px_rgba(34,197,94,0.3)] bg-green-400 border border-green-400/20"
                    style={{
                      transition: 'background-color 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    {/* iOS WATER/FLUID LENS BACKGROUND SHINE */}
                    <span 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                      style={{
                        background: "radial-gradient(140px circle at var(--x, 0px) var(--y, 0px), rgba(255,255,255,0.45), transparent 100%)"
                      }}
                    />
                    
                    {/* GLASS GLOSS REFLECTION OVERLAY */}
                    <span className="absolute inset-0 z-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <span className="relative z-10 block transform group-active:scale-[0.97] transition-transform">
                      Start Learning
                    </span>
                  </Link>
                </motion.div>

                {/* Explore Courses Button */}
                <motion.div
                  whileHover={{ scale: 1.06, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  className="w-full sm:w-auto"
                >
                  <Link 
                    href="/courses" 
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHoveringExplore(true)}
                    onMouseLeave={() => setIsHoveringExplore(false)}
                    className="group relative block w-full sm:w-auto text-center glass rounded-2xl px-8 py-4 font-medium border border-white/5 overflow-hidden shadow-md hover:bg-white/10 hover:border-green-500/30 hover:shadow-[0_20px_40px_rgba(34,197,94,0.1)] transition-all"
                  >
                    {/* iOS INTERACTIVE GREEN GLASS LENS FLUID SHINE */}
                    <span 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0 backdrop-blur-md"
                      style={{
                        background: "radial-gradient(120px circle at var(--x, 0px) var(--y, 0px), rgba(34,197,94,0.25), transparent 100%)"
                      }}
                    />
                    
                    {/* WATER SURFACE SHINE */}
                    <span className="absolute inset-0 z-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <span className="relative z-10 block transform group-active:scale-[0.97] transition-transform">
                      Explore Courses
                    </span>
                  </Link>
                </motion.div>

              </div>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* ─── INTERACTIVE SEPARATOR LINE (Kati ya Hero na Trusted By) ─── */}
      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto pb-1">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-green-500/20 to-transparent relative">
          {/* Glowing node inside the line */}
          <motion.div 
            className="absolute top-0 h-[1.5px] w-24 bg-gradient-to-r from-transparent via-green-400 to-transparent"
            animate={{ x: ["0%", "1000%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

    </section>
  );
}