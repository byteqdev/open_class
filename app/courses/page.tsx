import { getCourses } from "@/lib/actions/course.actions"; 
import BackgroundEffects from "@/components/shared/background-effects";
import CourseCard from "@/components/marketing/course-card"; 
import Link from "next/link";

export default async function CoursesPage() {
  // 1. Vuta kozi zilizochapishwa (is_published) moja kwa moja kutoka Supabase (Server Component)
  const courses = await getCourses();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04130a] text-white">
      
      {/* BACKGROUND EFFECTS */}
      <BackgroundEffects />

      {/* 2. HERO SECTION */}
      {/* pt-20 kwenye simu na pt-32 kwenye desktop ili kuzuia maudhui kushuka sana kwenye skrini ndogo */}
      <section className="relative pt-20 md:pt-32 pb-12 overflow-hidden">
        
        {/* BUTTON YA KURUDI HOME */}
        {/* mb-10 kwenye simu inalazimisha nafasi ya kutosha chini ya kitufe kabla ya H1 kuanza */}
        <div className="mx-auto max-w-4xl px-6 mb-10 md:mb-6 flex justify-start">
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

        {/* Glow ya kijani laini kwa mbali ya muonekano wa kishua */}
        <div className="absolute left-1/2 top-0 h-[450px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/[0.03] blur-[130px] pointer-events-none select-none" />
        
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          {/* TITLE (Inalingana kabisa na 'Learn Future Skills' ya Home Page) */}
          {/* mt-2 inazuia kichwa cha habari kujisukuma chini zaidi */}
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.2] max-w-3xl mx-auto">
            Discover Courses Designed <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-green-500">
              For The Future
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-2xl mx-auto tracking-wide font-normal opacity-90">
            Learn cutting-edge skills from world-class instructors through
            immersive AI-powered learning experiences.
          </p>
        </div>
      </section>

      {/* 3. MAIN COURSES GRID SECTION */}
      <section className="relative pb-28 pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {courses && courses.length > 0 ? (
            /* Gridi thabiti inayokwenda hadi safu 4 (xl:grid-cols-4) kwenye vioo vikubwa */
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
              {courses.map((course: any) => (
                <CourseCard
                  key={course.id}
                  title={course.title}
                  description={course.short_description || course.description}
                  price={course.price}
                  slug={course.slug}
                  thumbnail={course.thumbnail}
                  duration={course.duration}
                  level={course.level}
                />
              ))}
            </div>
          ) : (
            /* Hali ya dharura (Fallback) ikiwa hakuna kozi zilizopatikana kwenye database */
            <div className="text-center py-20 border border-white/5 rounded-[2rem] bg-white/[0.01] backdrop-blur-sm max-w-xl mx-auto">
              <svg className="w-10 h-10 text-zinc-700 mx-auto mb-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              <p className="text-zinc-500 text-xs font-medium tracking-wide">
                No courses available at the moment. Check back soon!
              </p>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}