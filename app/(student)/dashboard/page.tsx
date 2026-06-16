'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');

interface StudentProfile {
  id: string;
  full_name: string;
  email: string;
  role: string;
  avatar_url?: string;
  cover_url?: string;
}

interface EnrolledCourse {
  id: string;
  completed: boolean; 
  created_at: string;
  courses: {
    id: string;
    title: string;
    image_url?: string;
    thumbnail_url?: string; 
    profiles: {
      full_name: string;
    } | null;
  } | null;
}

interface StudentCertificate {
  id: string;
  issued_at: string;
  certificate_url: string;
  courses: {
    title: string;
    profiles: {
      full_name: string;
    } | null;
  } | null;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } }
};

export default function StudentDashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);
  const [certificates, setCertificates] = useState<StudentCertificate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home'); 
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    overallProgress: 0
  });

  const milestones = [
    { id: 1, title: 'The First Step', desc: 'Enroll in your very first course on OpenClass', done: true },
    { id: 2, title: 'Deep Diver', desc: 'Reach a milestone of 50% progress in any active course', done: true },
    { id: 3, title: 'Certified Expert', desc: 'Successfully complete a course and claim your professional certificate', done: false },
  ];

  const getInitials = (name: string | undefined) => {
    if (!name) return 'OC';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return router.push('/login');

        const { data: profileData } = await supabase
          .from('profiles')
          .select('id, full_name, email, role, avatar_url, cover_url')
          .eq('id', session.user.id)
          .maybeSingle();
        
        if (profileData?.role?.toLowerCase() === 'admin') return router.push('/dashboard');
        if (profileData?.role?.toLowerCase() === 'instructor') return router.push('/instructor/dashboard');
        
        setProfile(profileData);

        const { data: enrollmentData, error: enrollError } = await supabase
          .from('enrollments')
          .select(`
            id,
            completed,
            created_at,
            courses (
              id,
              title,
              thumbnail_url,
              image_url,
              profiles!courses_instructor_id_fkey (
                full_name
              )
            )
          `)
          .eq('user_id', session.user.id);

        if (!enrollError && enrollmentData) {
          const typedEnrollments = enrollmentData as unknown as EnrolledCourse[];
          setEnrolledCourses(typedEnrollments);

          const total = typedEnrollments.length;
          const completed = typedEnrollments.filter(c => c.completed === true).length;
          const avgProgress = total > 0 ? Math.round((completed / total) * 100) : 0;

          setStats({ totalCourses: total, completedCourses: completed, overallProgress: avgProgress });
        }

        const { data: certificateData, error: certError } = await supabase
          .from('certificates')
          .select(`
            id,
            issued_at,
            certificate_url,
            courses (
              title,
              profiles!courses_instructor_id_fkey (
                full_name
              )
            )
          `)
          .eq('student_id', session.user.id);

        if (!certError && certificateData) {
          setCertificates(certificateData as unknown as StudentCertificate[]);
        }

      } catch (err) {
        console.error("Dashboard ecosystem retrieval error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('error') === 'subscription_expired') {
      alert("Your instructor billing plan has expired. To restore workspace permissions, please complete the settlement renewal.");
    }

    fetchDashboardData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const handleUpgradePayment = async () => {
    setIsPaying(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2500)); 
      if (profile) {
        const { error } = await supabase
          .from('profiles')
          .update({ role: 'instructor' })
          .eq('id', profile.id);

        if (error) throw error;
        setPaymentSuccess(true);
        setTimeout(() => {
          router.push('/instructor/dashboard');
          router.refresh();
        }, 2000);
      }
    } catch (err) {
      console.error(err);
      alert("Payment confirmation failed. Please try again.");
    } finally {
      setIsPaying(false);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-[#04130a] font-['Poppins',sans-serif] flex items-center justify-center text-white"><div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    /* Font ya Poppins na background ya homepage (#04130a) imewekwa hapa chini */
    <div className="min-h-screen bg-[#04130a] text-white flex font-['Poppins',sans-serif] selection:bg-green-500/30 selection:text-white">
      
      {/* 1. SIDEBAR NAVIGATION CONTROLLER */}
      <aside className="w-80 bg-[#030d07] border-r border-white/5 p-6 flex flex-col justify-between hidden lg:flex z-20 relative overflow-hidden">
        <div>
          <div className="flex items-center gap-3 px-2 mb-10 mt-2">
            {profile?.avatar_url ? (
              <img 
                src={profile.avatar_url} 
                alt="Profile Avatar" 
                className="w-10 h-10 rounded-full object-cover border border-green-500/30 shadow-md shadow-black/20"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 flex items-center justify-center text-black font-black text-xs shadow-md shadow-black/20 border border-white/10 select-none">
                {getInitials(profile?.full_name)}
              </div>
            )}
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-black tracking-tight text-white">OpenClass</span>
              <span className="text-[10px] font-medium text-gray-500 truncate max-w-[160px]">{profile?.full_name || 'Student Workspace'}</span>
            </div>
          </div>

          <nav className="px-2 space-y-1">
            {[
              { id: 'home', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
              { id: 'courses', label: 'My Courses', icon: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25' },
              { id: 'milestones', label: 'Milestones', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
              { id: 'certificates', label: 'Certificates', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
              { id: 'settings', label: 'Settings', icon: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.43l-1.003.767c-.3.23-.452.617-.432.998.004.074.006.147.006.22c0 .072-.002.146-.006.22a1.104 1.104 0 01-.432.998l1.003.767a1.125 1.125 0 01.26 1.43l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.216-.456a1.125 1.125 0 01-1.07.124c-.073-.044-.146-.087-.22-.128a1.107 1.107 0 01-.645.87l-.213 1.28c-.09.543-.56.942-1.11.942h-2.594c-.55 0-1.02-.399-1.11-.942l-.213-1.28a1.108 1.108 0 01-.645-.87c-.074-.04-.147-.083-.22-.127a1.102 1.102 0 01-1.075-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.43l1.003-.767c.3-.23.452-.617.432-.998a1.51 1.51 0 01-.006-.22c0-.074.002-.146.006-.22a1.104 1.104 0 01.432-.998l-1.003-.767a1.125 1.125 0 01-.26-1.43l1.296-2.247a1.125 1.125 0 011.37-.49l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.645-.869l.214-1.28z' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 relative cursor-pointer ${activeTab === item.id ? 'text-[#04130a] font-black' : 'text-gray-400 hover:text-white'}`}
              >
                {activeTab === item.id && (
                  <motion.div layoutId="activeNavIndicator" className="absolute inset-0 bg-green-500 rounded-xl shadow-[0_8px_20px_-6px_rgba(34,197,94,0.4)] z-0" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
                <span className="relative z-10">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                </span>
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-2 border-t border-white/5 bg-black/10 rounded-xl">
          <button onClick={handleLogout} className="w-full py-3 bg-red-500/5 border border-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl text-xs font-bold transition-all uppercase cursor-pointer flex justify-center items-center gap-2">
            Sign Out
          </button>
        </div>
      </aside>

      {/* 2. DYNAMIC WORKSPACE COMPONENT LAYER */}
      <main className="flex-1 min-w-0 overflow-y-auto h-screen p-6 lg:p-12 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500 opacity-[0.015] rounded-full blur-[150px] pointer-events-none" />

        <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
          <div>
            <h4 className="text-[9px] uppercase tracking-[0.25em] font-black text-gray-500">Student Space</h4>
            <h1 className="text-2xl font-black mt-1 capitalize">{activeTab === 'home' ? 'Central Console' : activeTab}</h1>
          </div>
          <button onClick={handleLogout} className="lg:hidden px-3 py-1.5 bg-red-500/10 text-red-400 rounded-xl text-xs font-bold">Sign Out</button>
        </div>

        <AnimatePresence mode="wait">
          
          {/* INTERFACE PANEL: HOME OVERVIEW */}
          {activeTab === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} className="space-y-10">
              
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
                {/* Upgrade Creator Suite Banner */}
                <motion.div whileHover={{ y: -4 }} className="xl:col-span-2 glass rounded-[2.5rem] p-8 border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent flex flex-col justify-between group hover:border-green-500/20 transition-all duration-300 relative overflow-hidden">
                  {paymentSuccess ? (
                    <div className="text-center py-6">
                      <h3 className="text-xl font-bold text-green-500 animate-pulse">Upgrading Account Permissions to Instructor... 👨‍🏫</h3>
                    </div>
                  ) : (
                    <>
                      <div>
                        <span className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest rounded-full">Monetize Knowledge</span>
                        <h2 className="text-2xl font-black text-white mt-4 max-w-xl leading-tight">Have a professional skill you want to share? Become an Instructor!</h2>
                        <p className="text-gray-400 text-xs mt-2 max-w-lg leading-relaxed">Publish curriculum playlists, upload video materials, and sell professional course certifications globally.</p>
                      </div>
                      <div className="mt-8">
                        {/* KITEFE KIMEBADILISHWA HAPA KUELEKEA KWENYE ROUTE MPYA YA APPLICATION FLOW */}
                        <button 
                          onClick={() => router.push('/instructor/register')} 
                          className="px-6 py-3 bg-green-500 text-[#04130a] text-xs font-black uppercase tracking-wider rounded-xl hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_20px_rgba(34,197,94,0.15)]"
                        >
                          Apply to Become an Instructor
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>

                {/* Course Analytics Card */}
                <motion.div 
                  whileHover={{ y: -4 }} 
                  className="glass rounded-[2.5rem] p-8 border-white/5 flex flex-col justify-between bg-gradient-to-tr from-white/[0.01] to-transparent relative overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-500 opacity-[0.03] rounded-full blur-xl pointer-events-none" />
                  <div>
                    <h3 className="text-xs font-black uppercase text-gray-500 tracking-[0.15em]">Course Analytics</h3>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                        <span className="text-[10px] uppercase text-gray-500 block font-bold tracking-wider">Active</span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-2xl font-black text-white">{stats.totalCourses}</span>
                          <span className="text-[10px] text-gray-400 font-medium">Tracks</span>
                        </div>
                      </div>
                      <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                        <span className="text-[10px] uppercase text-gray-500 block font-bold tracking-wider">Completed</span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-2xl font-black text-green-500">{stats.completedCourses}</span>
                          <span className="text-[10px] text-gray-400 font-medium">Tracks</span>
                        </div>
                      </div>
                      <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl col-span-2">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-[10px] uppercase text-gray-500 block font-bold tracking-wider">Global Progress</span>
                            <span className="text-2xl font-black text-emerald-400 mt-1 block">{stats.overallProgress}%</span>
                          </div>
                          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-lg">⚡</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="flex justify-between text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">
                      <span>Completion Rate</span>
                      <span>{stats.overallProgress}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5 p-[1px]">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full transition-all duration-500" style={{ width: `${stats.overallProgress}%` }} />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Continue Learning Section */}
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Continue Learning</h3>
                {enrolledCourses.length === 0 ? (
                  <div className="border border-dashed border-white/10 rounded-2xl p-8 text-center glass text-gray-500 text-xs">Haujiunga na kozi yoyote bado.</div>
                ) : (
                  <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-4">
                    {enrolledCourses.slice(0, 2).map((enrollment) => (
                      <motion.div key={enrollment.id} variants={cardVariants} whileHover={{ x: 4 }} className="glass p-5 rounded-2xl border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.01] transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg border border-white/5">📖</div>
                          <div>
                            <h4 className="text-sm font-bold text-white max-w-md truncate">{enrollment.courses?.title}</h4>
                            <p className="text-[11px] text-gray-500">Instructor: {enrollment.courses?.profiles?.full_name || 'OpenClass Instructor'}</p>
                          </div>
                        </div>
                        <div className="w-full md:w-60 flex items-center gap-3">
                          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-green-500 h-full" style={{ width: enrollment.completed ? '100%' : '20%' }} />
                          </div>
                          <span className="text-xs text-gray-400 font-bold">{enrollment.completed ? '100%' : 'Inaendelea'}</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>

            </motion.div>
          )}

          {/* INTERFACE PANEL: COMPLETE COURSE GALLERY */}
          {activeTab === 'courses' && (
            <motion.div key="courses" variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {enrolledCourses.length === 0 ? (
                <div className="col-span-full border border-dashed border-white/10 rounded-2xl p-12 text-center glass text-gray-500 text-xs">Haujiunga na kozi yoyote bado kwenye akaunti yako.</div>
              ) : (
                enrolledCourses.map((enrollment) => (
                  <motion.div key={enrollment.id} variants={cardVariants} whileHover={{ y: -6 }} className="glass rounded-3xl border-white/5 p-6 flex flex-col justify-between bg-gradient-to-b from-white/[0.01] to-transparent hover:border-green-500/20 transition-colors duration-300">
                    <div>
                      <div className="aspect-video w-full bg-white/5 rounded-2xl overflow-hidden mb-4 relative border border-white/5">
                        {(enrollment.courses?.thumbnail_url || enrollment.courses?.image_url) ? (
                          <img 
                            src={enrollment.courses?.thumbnail_url || enrollment.courses?.image_url} 
                            alt={enrollment.courses?.title} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-3xl bg-emerald-950/20">📖</div>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">{enrollment.courses?.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">Instructor: {enrollment.courses?.profiles?.full_name || 'OpenClass Instructor'}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/5">
                      <div className="flex justify-between text-xs text-gray-400 mb-2 font-medium">
                        <span>Course Status</span>
                        <span className="font-bold text-white">{enrollment.completed ? 'Imekamilika' : 'Inaendelea'}</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: enrollment.completed ? '100%' : '25%' }} />
                      </div>
                      <button className="w-full mt-4 py-2.5 bg-white/5 text-xs font-bold rounded-xl border border-white/5 hover:border-green-500/30 hover:bg-white/5 transition-all cursor-pointer text-gray-300 hover:text-white">
                        {enrollment.completed ? 'Review Track Curriculum' : 'Enter Classroom Workspace'}
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* INTERFACE PANEL: MILESTONES */}
          {activeTab === 'milestones' && (
            <motion.div key="milestones" variants={containerVariants} initial="hidden" animate="show" className="max-w-2xl space-y-4">
              {milestones.map((milestone) => (
                <motion.div key={milestone.id} variants={cardVariants} whileHover={{ x: 4 }} className={`glass p-6 rounded-2xl border-white/5 flex items-start gap-4 transition-all ${milestone.done ? 'border-l-4 border-l-green-500' : 'opacity-40'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 text-xs font-bold ${milestone.done ? 'bg-green-500/10 text-green-500' : 'bg-white/5 text-gray-500'}`}>
                    {milestone.done ? '✓' : '○'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Milestone: {milestone.title}</h4>
                    <p className="text-xs text-gray-400 mt-1">{milestone.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* INTERFACE PANEL: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <motion.div key="certificates" variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {certificates.length === 0 ? (
                <div className="col-span-full border border-dashed border-white/10 rounded-2xl p-12 text-center glass text-gray-500 text-xs">
                  You haven't earned any digital certificates yet. Complete a course track to 100% to generate one.
                </div>
              ) : (
                certificates.map((cert) => (
                  <motion.div 
                    key={cert.id} 
                    variants={cardVariants} 
                    whileHover={{ y: -6 }} 
                    className="glass rounded-3xl border-white/5 p-6 flex flex-col justify-between bg-gradient-to-b from-emerald-950/10 to-transparent hover:border-green-500/30 transition-all duration-300 relative overflow-hidden"
                  >
                    <div>
                      <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center text-xl mb-4 border border-green-500/20">
                        🎓
                      </div>
                      <h3 className="text-sm font-black text-white leading-snug">{cert.courses?.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">Issued by: {cert.courses?.profiles?.full_name}</p>
                    </div>
                    <div className="mt-8 pt-4 border-t border-white/5">
                      <p className="text-[10px] text-gray-500 mb-4 uppercase font-bold tracking-wider">
                        Issued: {new Date(cert.issued_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                      <a 
                        href={cert.certificate_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full inline-flex justify-center items-center py-2.5 bg-green-500 text-[#04130a] text-xs font-black rounded-xl hover:brightness-110 shadow-[0_4px_12px_rgba(34,197,94,0.2)] transition-all cursor-pointer text-center"
                      >
                        Download PDF Document
                      </a>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* INTERFACE PANEL: SETTINGS MANAGEMENT */}
          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="max-w-xl glass p-8 rounded-[2rem] border-white/5 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Security & Profile Configuration</h3>
                <p className="text-xs text-gray-500 mt-1">Manage and sync account metadata protocols with database parameters.</p>
              </div>
              <div className="space-y-4 pt-2">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 block mb-2 tracking-wider">Identity Full Name</label>
                  <input type="text" defaultValue={profile?.full_name} className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 text-white transition-all" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 block mb-2 tracking-wider">Authenticated Email Node</label>
                  <input type="text" disabled defaultValue={profile?.email} className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-500 cursor-not-allowed" />
                </div>
                <button className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase rounded-xl tracking-wider transition-all cursor-pointer">
                  Save Changes
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}