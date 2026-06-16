"use client";

import Image from "next/image";
import Link from "next/link"; // <--- Nimeongeza Link hapa kwa ajili ya usambazaji
import { motion } from "framer-motion";

const institutions = [
  {
    name: "Harvard",
    logo: "/institutions/2181499812556699.jpg",
    href: "https://www.harvard.edu", // <--- Link ya Harvard
  },
  {
    name: "MIT",
    logo: "/institutions/MIT _ Massachusetts Institute of Technology… (2).jpg",
    href: "https://www.mit.edu", // <--- Link ya MIT
  },
  {
    name: "Stanford",
    logo: "/institutions/Stanford University.jpg",
    href: "https://www.stanford.edu", // <--- Link ya Stanford
  },
  {
    name: "Oxford",
    logo: "/institutions/oxford.png",
    href: "https://www.ox.ac.uk", // <--- Link ya Oxford
  },
  {
    name: "Cambridge",
    logo: "/institutions/University of Cambridge.png",
    href: "https://www.cam.ac.uk", // <--- Link ya Cambridge
  },
];

export default function TrustedBy() {
  return (
    <section className="relative py-32">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[300px] w-[200px] -translate-x-1/2 rounded-full bg-green-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* TITLE */}
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-green-300">
            Trusted Worldwide
          </p>

          <h2 className="mt-6 text-4xl font-black tracking-tight md:text-5xl">
            Backed By Leading
            <br />
            Educational Institutions
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            OpenClass collaborates with globally recognized
            universities and organizations to deliver
            world-class digital education experiences.
          </p>
        </div>

        {/* LOGOS GRID WITH iOS FLUID ANIMATION */}
        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-5">

          {institutions.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ 
                scale: 1.05, 
                y: -8,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 18 
              }}
              className="group relative overflow-hidden rounded-[32px] border border-white/5 bg-white/[0.02] transition-all duration-300 hover:border-green-500/20 shadow-lg cursor-pointer"
            >
              {/* TUNAFUNGA KADI NZIMA NDANI YA LINK */}
              <Link 
                href={item.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full h-full px-10 py-14"
              >
                
                {/* iOS WATER & LIQUID REFLECTION BACKGROUND */}
                <span className="absolute inset-0 z-0 scale-95 rounded-[32px] bg-gradient-to-b from-white/[0.06] to-transparent opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 shadow-[0_12px_30px_rgba(0,0,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.15)] backdrop-blur-md" />

                {/* ORIGINAL GREEN BACKGROUND GLOW */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 z-0">
                  <div className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/10 blur-[60px]" />
                </div>

                {/* CONTENT */}
                <div className="relative flex flex-col items-center justify-center z-10">

                  {/* BIGGER LOGO WITH SMOOTH SPRING ZOOM */}
                  <motion.div 
                    className="relative h-16 w-16" 
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 12 }}
                  >
                    <Image
                      src={item.logo}
                      alt={item.name}
                      fill
                      className="object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
                    />
                  </motion.div>

                  {/* NAME */}
                  <h3 className="mt-8 text-xl font-semibold tracking-wide text-zinc-300 transition duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                    {item.name}
                  </h3>

                </div>
              </Link>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}