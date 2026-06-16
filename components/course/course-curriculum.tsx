export default function CourseCurriculum({ course }: { course: any }) {
  // Mfano wa mtaala (Hapa baadae utafanya map kutoka kwenye database)
  const modules = [
    { id: 1, title: "Introduction to the Course", status: "Preview", isLocked: false },
    { id: 2, title: "Core Concepts & Architecture", status: "Locked", isLocked: true },
    { id: 3, title: "Database Integration with Supabase", status: "Locked", isLocked: true },
    { id: 4, title: "Advanced Framer Motion Animations", status: "Locked", isLocked: true },
  ];

  return (
    <div className="rounded-[24px] border border-white/5 bg-white/[0.01] p-6 sm:p-8 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Course Curriculum</h2>
          <p className="text-xs text-zinc-500 mt-0.5">Learn step-by-step from scratch</p>
        </div>
        <span className="text-xs bg-white/5 border border-white/10 text-zinc-400 px-2.5 py-1 rounded-md font-medium">
          {modules.length} Lessons
        </span>
      </div>
      
      <div className="space-y-2.5">
        {modules.map((mod) => (
          <div 
            key={mod.id} 
            className="group flex items-center justify-between p-4 rounded-xl bg-white/[0.01] border border-white/5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.02] cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              {/* Icon ya Play au Lock */}
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                mod.isLocked ? 'bg-zinc-950 border-white/5 text-zinc-600' : 'bg-green-500/10 border-green-500/20 text-green-400'
              }`}>
                {mod.isLocked ? (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </div>
              <span className="text-xs sm:text-sm font-medium text-zinc-300 truncate group-hover:text-white transition-colors">
                {mod.id}. {mod.title}
              </span>
            </div>

            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
              mod.isLocked ? 'text-zinc-600' : 'text-green-400 bg-green-500/5 border border-green-500/10'
            }`}>
              {mod.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}