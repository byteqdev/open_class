"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      // Saa, Dakika, na Sekunde pekee
      const hms = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });

      setTime(hms);
    };

    updateTime();

    // Inarun kila baada ya sekunde 1 kwa kuwa hakuna milisekunde tena
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Kuingiza Font ya Digital (Orbitron) */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap');
      `}</style>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-[#06150c]/80 px-4 py-2 text-zinc-300 backdrop-blur-xl shadow-[0_0_20px_rgba(34,197,94,0.1)] hover:border-green-500/40 transition-all"
      >
        {/* LIVE DOT WITH GLOW */}
        <div className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
        </div>

        {/* DIGITAL DISPLAY */}
        <div 
          className="flex items-baseline gap-1 font-['Orbitron'] font-bold tracking-widest text-green-400"
          style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.3)' }}
        >
          {/* Saa : Dakika : Sekunde */}
          <span className="text-sm sm:text-base">
            {time || "00:00:00"}
          </span>
        </div>
      </motion.div>
    </>
  );
}