// =========================================
// FILE:
// components/admin/dashboard/dashboard-hero.tsx
// =========================================

import {
  Users,
  BookOpen,
  GraduationCap,
  DollarSign,
  TrendingUp,
  Activity,
  ArrowUpRight,
} from "lucide-react";

import {
  getTotalStudents,
  getTotalCourses,
  getTotalInstructors,
  getTotalRevenue,
} from "@/lib/actions/admin.actions";

export default async function DashboardHero() {
  /* =========================================
     FETCH DATABASE DATA
  ========================================= */

  const totalStudents =
    await getTotalStudents();

  const totalCourses =
    await getTotalCourses();

  const totalInstructors =
    await getTotalInstructors();

  const totalRevenue =
    await getTotalRevenue();

  return (
    <section className="space-y-8">

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <div className="relative overflow-hidden rounded-[40px] border border-white/5 bg-gradient-to-br from-green-500/10 via-emerald-900/20 to-transparent p-8 lg:p-12">

        {/* GLOW */}
        <div className="absolute right-[-100px] top-[-100px] h-[350px] w-[350px] rounded-full bg-green-500/10 blur-[120px]" />

        <div className="relative z-10 flex flex-col gap-10 xl:flex-row xl:items-center xl:justify-between">

          {/* LEFT */}
          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-5 py-2 text-sm text-green-300">

              <TrendingUp size={16} />

              AI Enterprise Analytics Active

            </div>

            <h1 className="mt-8 text-4xl font-black leading-tight tracking-tight sm:text-5xl xl:text-7xl">

              Tanzania’s Most
              Advanced EdTech
              Control Center

            </h1>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">

              Manage students, instructors,
              analytics, payments, certificates,
              AI systems, and the entire
              Open_Class ecosystem from one
              intelligent enterprise dashboard.

            </p>

            {/* ACTIONS */}
            <div className="mt-10 flex flex-wrap gap-4">

              <button className="flex h-14 items-center gap-3 rounded-2xl bg-green-500 px-7 font-semibold text-black transition hover:scale-[1.02]">

                Open Analytics

                <ArrowUpRight size={18} />

              </button>

              <button className="h-14 rounded-2xl border border-white/10 bg-white/[0.03] px-7 font-semibold transition hover:bg-white/[0.06]">

                View Reports

              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="grid w-full max-w-[500px] gap-5 sm:grid-cols-2">

            <MiniStatCard
              title="Growth"
              value="+24%"
            />

            <MiniStatCard
              title="Completion"
              value="92%"
            />

            <MiniStatCard
              title="Active Users"
              value="18K"
            />

            <MiniStatCard
              title="AI Accuracy"
              value="99%"
            />

          </div>

        </div>

      </div>

      {/* =========================================
          STATS GRID
      ========================================= */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Students"
          value={totalStudents}
          icon={<Users />}
          growth="+12%"
        />

        <StatCard
          title="Courses"
          value={totalCourses}
          icon={<BookOpen />}
          growth="+8%"
        />

        <StatCard
          title="Instructors"
          value={totalInstructors}
          icon={<GraduationCap />}
          growth="+4%"
        />

        <StatCard
          title="Revenue"
          value={`$${totalRevenue}`}
          icon={<DollarSign />}
          growth="+18%"
        />

      </div>

      {/* =========================================
          MAIN GRID
      ========================================= */}
      <div className="grid gap-8 xl:grid-cols-[1.4fr_0.8fr]">

        {/* =========================================
            ANALYTICS
        ========================================= */}
        <div className="rounded-[36px] border border-white/5 bg-white/[0.03] p-8 backdrop-blur-3xl">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-sm text-zinc-500">
                Enterprise Analytics
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight">

                Revenue Overview

              </h2>

            </div>

            <button className="h-12 rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-sm font-medium">

              Last 30 Days

            </button>

          </div>

          {/* CHART */}
          <div className="mt-10 h-[420px] rounded-[30px] border border-dashed border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">

            <div className="flex h-full items-center justify-center">

              <div className="text-center">

                <Activity
                  size={40}
                  className="mx-auto text-green-400"
                />

                <p className="mt-5 text-zinc-500">

                  Recharts Analytics Coming Next

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =========================================
            RIGHT SIDE
        ========================================= */}
        <div className="space-y-8">

          {/* ACTIVITY */}
          <div className="rounded-[36px] border border-white/5 bg-white/[0.03] p-8 backdrop-blur-3xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-zinc-500">
                  Monitoring
                </p>

                <h2 className="mt-2 text-2xl font-black">

                  Live Activity

                </h2>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500 text-black">

                <Activity size={20} />

              </div>

            </div>

            <div className="mt-8 space-y-5">

              <ActivityItem
                title="New student enrolled"
                time="2 mins ago"
              />

              <ActivityItem
                title="Payment completed"
                time="12 mins ago"
              />

              <ActivityItem
                title="Instructor approved"
                time="28 mins ago"
              />

              <ActivityItem
                title="Course published"
                time="1 hour ago"
              />

            </div>

          </div>

          {/* SYSTEM STATUS */}
          <div className="rounded-[36px] border border-white/5 bg-white/[0.03] p-8 backdrop-blur-3xl">

            <div>

              <p className="text-sm text-zinc-500">
                Infrastructure
              </p>

              <h2 className="mt-2 text-2xl font-black">

                System Health

              </h2>

            </div>

            <div className="mt-8 space-y-5">

              <SystemItem
                label="Database"
                status="Operational"
              />

              <SystemItem
                label="Payments"
                status="Healthy"
              />

              <SystemItem
                label="Storage"
                status="Online"
              />

              <SystemItem
                label="AI Services"
                status="Running"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

/* =========================================
   STAT CARD
========================================= */
function StatCard({
  title,
  value,
  icon,
  growth,
}: any) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-white/5 bg-white/[0.03] p-7 backdrop-blur-3xl transition-all hover:-translate-y-1 hover:border-green-500/20">

      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-green-500/5 blur-[120px]" />

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500 text-black">

            {icon}

          </div>

          <div className="rounded-full bg-green-500/10 px-3 py-1 text-sm font-semibold text-green-300">

            {growth}

          </div>

        </div>

        <p className="mt-7 text-zinc-500">
          {title}
        </p>

        <h3 className="mt-2 text-5xl font-black tracking-tight">

          {value}

        </h3>

      </div>

    </div>
  );
}

/* =========================================
   MINI CARD
========================================= */
function MiniStatCard({
  title,
  value,
}: any) {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 backdrop-blur-3xl">

      <p className="text-sm text-zinc-500">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-black">

        {value}

      </h3>

    </div>
  );
}

/* =========================================
   ACTIVITY ITEM
========================================= */
function ActivityItem({
  title,
  time,
}: any) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-black/20 p-5">

      <div className="mt-1 h-3 w-3 rounded-full bg-green-400" />

      <div>

        <p className="font-medium">
          {title}
        </p>

        <p className="mt-1 text-sm text-zinc-500">
          {time}
        </p>

      </div>

    </div>
  );
}

/* =========================================
   SYSTEM ITEM
========================================= */
function SystemItem({
  label,
  status,
}: any) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-black/20 px-5 py-4">

      <span className="text-zinc-300">
        {label}
      </span>

      <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm font-semibold text-green-300">

        {status}

      </span>

    </div>
  );
}