import { motion } from "framer-motion";

export default function CourseHero({ course }: { course: any }) {
  return (
    <section className="relative pt-36 pb-16 overflow-hidden border-b border-white/5">
      {/* 1. PREMIUM BACKGROUND EFFECTS (Grid & Radial Glow) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f2916_1px,transparent_1px),linear-gradient(to_bottom,#0f2916_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
      <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-green-500/[0.05] blur-[150px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          
          {/* CATEGORY TAG */}
          <div className="inline-flex items-center rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-green-400 backdrop-blur-md">
            Development
          </div>

          {/* MAIN TITLE (Premium Typography) */}
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.15]">
            {course?.title}
          </h1>

          {/* SUBTITLE / DESCRIPTION */}
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-2xl tracking-wide font-normal">
            {course?.short_description || course?.description}
          </p>

          {/* GLASSMORPHISM BADGES */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 backdrop-blur-md">
              <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs font-semibold text-zinc-300">{course?.duration || "12 Hours"}</span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider text-[11px]">
                {course?.level || "Advanced"}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}