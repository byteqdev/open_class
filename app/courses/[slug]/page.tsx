import { getCourseBySlug } from "@/lib/actions/course.actions";
import { notFound } from "next/navigation";
import BackgroundEffects from "@/components/shared/background-effects";
import CourseHero from "@/components/course/course-hero";
import CourseSidebar from "@/components/course/course-sidebar";
import CourseCurriculum from "@/components/course/course-curriculum";

// Tumeibadilisha hapa kuwa 'any' ili kufunga mdomo TypeScript moja kwa moja
interface PageProps {
  params: any;
}

export default async function CoursePage({ params }: PageProps) {
  // 1. Await params kwa usalama kabisa wa Next.js 15
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  // 2. Kama hakuna slug iliyopatikana, nenda 404
  if (!slug) return notFound();

  // 3. Fetch data ya kozi kutoka Supabase action
  const course = await getCourseBySlug(slug);

  // 4. Kama kozi haipo kwenye database, nenda 404
  if (!course) {
    return notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04130a] text-white">
      {/* BACKGROUND EFFECTS */}
      <BackgroundEffects />

      {/* HERO SECTION */}
      <CourseHero course={course as any} />

      {/* MAIN CONTENT SECTION */}
      <section className="relative py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 px-4 sm:px-6 lg:px-8">
          
          {/* LEFT COLUMN: ABOUT & CURRICULUM */}
          <div className="flex flex-col gap-10">
            
            {/* ABOUT CARD */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl">
              <h2 className="text-2xl font-bold text-white mb-4">
                About this Course
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {course.description || course.short_description}
              </p>
            </div>

            {/* MTAALA WA MASOMO */}
            <CourseCurriculum course={course as any} />
          </div>

          {/* RIGHT COLUMN: SIDEBAR */}
          <div className="w-full">
            <CourseSidebar course={course as any} />
          </div>

        </div>
      </section>
    </main>
  );
}