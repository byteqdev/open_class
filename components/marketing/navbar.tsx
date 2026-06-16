"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LiveClock from "@/components/shared/live-clock";
import LanguageDropdown from "@/components/LanguageDropdown"; 
import { motion } from "framer-motion";

import {
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Pricing", href: "/pricing" },
  { label: "Instructors", href: "/instructors" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#04130a]/70 backdrop-blur-xl px-2 sm:px-4">

        {/* Adjusted padding for extra small devices (px-2 to px-4 to px-6) */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#04130a]/70 px-2 sm:px-4 md:px-6 backdrop-blur-2xl md:h-20 w-full">

          {/* LOGO - Responsive scaling wrapper to avoid pushing icons out of bounds */}
          <Link
            href="/"
            className="flex items-center gap-2 transition-transform duration-300 hover:scale-[1.02] shrink-0"
          >
            <div className="relative w-[125px] h-[65px] sm:w-[172px] sm:h-[92px] flex items-center">
              <Image
                src="/logos/open-class.png"
                alt="Open_Class"
                fill
                sizes="(max-w-640px) 125px, 172px"
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* DESKTOP NAV WITH FLUID & LENSED EFFECT */}
          <nav className="hidden items-center gap-1 xl:gap-2 lg:flex bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full relative">
            
            {/* Forum Link with Fluid Animation */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 14 }}
              className="relative rounded-lg px-3 py-1.5"
            >
              <Link 
                href="/forum" 
                className="text-sm font-medium text-zinc-300 hover:text-green-400 transition-colors relative z-10 block"
              >
                Forum
              </Link>
            </motion.div>

            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                className="relative rounded-lg px-3 py-1.5 group"
                whileHover={{ 
                  scale: 1.12,
                  y: -1
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 450, 
                  damping: 15 
                }}
              >
                {/* WATER & LIQUID REFLECTION BACKGROUND (iOS STYLE) */}
                <span className="absolute inset-0 z-0 scale-75 rounded-xl bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 shadow-[0_8px_20px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-md border border-white/10" />
                
                {/* GLOWING LENS UNDER THE ACTIVE TEXT */}
                <span className="absolute -bottom-1 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-green-400 opacity-0 transition-all duration-300 group-hover:w-1/2 group-hover:opacity-100 shadow-[0_0_10px_#4ade80]" />

                <Link
                  href={link.href}
                  className="relative z-10 text-sm font-medium text-zinc-300 transition-colors duration-300 group-hover:text-white"
                  style={{ textShadow: "0 0 1px rgba(255,255,255,0.1)" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

          </nav>

          {/* DESKTOP & MEDIUM ACTIONS - Handled layouts dynamically to avoid breaking layouts */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            
            {/* Hidden on ultra-small screens, jumps in on xs/sm screen */}
            <div className="hidden xs:block">
              <LiveClock />
            </div>
            
            {/* Dropdown stays safe across all widths with micro borders */}
            <div className="border-l border-white/10 pl-1.5 sm:pl-2 shrink-0">
              <LanguageDropdown />
            </div>

            {/* Login hides dynamically on mobile to prevent overflow inside main bar */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
              className="hidden sm:block"
            >
              <Link
                href="/login"
                className="block rounded-xl border border-white/10 px-4 py-2 sm:px-5 sm:py-2.5 text-sm font-medium transition-all hover:bg-white/5 hover:border-white/20 shadow-sm"
              >
                Login
              </Link>
            </motion.div>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 lg:hidden text-white"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>

        </div>

      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-40 transition duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >

        {/* BACKDROP */}
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* PANEL - Made width scalable for narrow screens */}
        <div
          className={`absolute right-0 top-0 flex h-full w-[85%] sm:w-[70%] max-w-[340px] flex-col border-l border-white/10 bg-[#04130a] p-6 sm:p-8 transition duration-500 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >

          {/* TOP */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2.5">
              <Image
                src="/logos/openclass-logo.png"
                alt="Open_Class"
                width={36}
                height={36}
                className="object-contain"
              />
              <div>
                <h2 className="font-black text-white text-sm sm:text-base">
                  Open_Class
                </h2>
                <p className="text-[10px] sm:text-xs text-zinc-500">
                  Learning Platform
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-white"
            >
              <X size={16} />
            </button>

          </div>

          {/* LINKS */}
          <div className="mt-10 sm:mt-14 flex flex-col gap-5 sm:gap-6">
            
            {/* Dynamic injection of Forum on Mobile Drawer */}
            <Link
              href="/forum"
              onClick={() => setOpen(false)}
              className="text-base sm:text-lg font-medium text-zinc-300 transition hover:text-green-400"
            >
              Forum
            </Link>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base sm:text-lg font-medium text-zinc-300 transition hover:text-green-400"
              >
                {link.label}
              </Link>
            ))}

          </div>

          {/* ACTIONS */}
          <div className="mt-auto space-y-4">
            
            {/* TRANSLATION DROPDOWN PLACEMENT ON MOBILE MENU */}
            <div className="flex justify-center border-t border-white/5 pt-4">
              <LanguageDropdown />
            </div>

            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex h-12 sm:h-14 items-center justify-center rounded-2xl border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition-colors"
            >
              Login
            </Link>

          </div>

        </div>

      </div>
    </>
  );
}