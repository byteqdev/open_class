import { getPopularCourses } from "@/lib/actions/course.actions";
import Link from "next/link";
import CourseCard from "./course-card";

export default async function PopularCourses() {
  const courses = await getPopularCourses();

  return (
    /* Background imebadilishwa kutoka #030712 na kuwa #04130a ili kuendana kikamilifu na kurasa kuu */
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#04130a]">
      
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute left-1/2 top-0 h-[450px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/[0.03] blur-[140px]" />
        <div className="absolute right-0 bottom-1/4 h-[350px] w-[350px] rounded-full bg-green-500/[0.01] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER - ILIYOPO KATIKATI KABISA NA NAFASI YA KUTOSHA */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-green-500">
            Popular Courses
          </p>
          
          <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl leading-tight">
            Learn Future Skills
          </h2>
          
          {/* EXPLORE ALL COURSES WITH iOS FLUID LENSED EFFECT */}
          <div className="mt-6 flex justify-center">
            <Link 
              href="/courses" 
              className="group relative flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:border-green-500/30 hover:scale-105 active:scale-98"
            >
              {/* WATER REFLECTION SURFACE */}
              <span className="absolute inset-0 z-0 scale-90 rounded-full bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 shadow-[0_8px_20px_rgba(0,0,0,0.4)] backdrop-blur-md" />
              
              <span className="relative z-10 flex items-center gap-2">
                Explore All Courses
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300 text-zinc-400 group-hover:text-green-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* GRID OF COMPACT CARDS WITH iOS MAGNETIC ZOOM EFFECT */}
        {courses && courses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 auto-rows-fr">
            {courses.map((course: any) => (
              <div 
                key={course.id}
                className="group relative rounded-[24px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(4,19,10,0.7),0_0_30px_rgba(34,197,94,0.05)]"
              >
                {/* iOS GLASS FLUID OVERLAY ON HOVER */}
                <span className="absolute inset-0 z-10 pointer-events-none rounded-[24px] border border-white/0 group-hover:border-white/10 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                
                <CourseCard
                  title={course.title}
                  description={course.short_description}
                  price={course.price}
                  slug={course.slug}
                  thumbnail={course.thumbnail}
                  duration={course.duration}
                  level={course.level}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-white/5 rounded-3xl bg-white/[0.01]">
            <p className="text-zinc-500 text-xs tracking-wide">No featured courses found.</p>
          </div>
        )}

      </div>
    </section>
  );
}