"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  DollarSign,
  Settings,
  ShieldCheck,
  FileText,
  BarChart3,
} from "lucide-react";

const links = [
  {
    label: "Dashboard",
    href: "/admin-dashboard",
    icon: LayoutDashboard,
  },

  {
    label: "Courses",
    href: "/admin-dashboard/courses",
    icon: BookOpen,
  },

  {
    label: "Students",
    href: "/admin-dashboard/students",
    icon: Users,
  },

  {
    label: "Instructors",
    href: "/admin-dashboard/instructors",
    icon: GraduationCap,
  },

  {
    label: "Payments",
    href: "/admin-dashboard/payments",
    icon: DollarSign,
  },

  {
    label: "Analytics",
    href: "/admin-dashboard/analytics",
    icon: BarChart3,
  },

  {
    label: "Certificates",
    href: "/admin-dashboard/certificates",
    icon: ShieldCheck,
  },

  {
    label: "Reports",
    href: "/admin-dashboard/reports",
    icon: FileText,
  },

  {
    label: "Settings",
    href: "/admin-dashboard/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-[290px] border-r border-white/5 bg-black/20 backdrop-blur-3xl lg:block">

      {/* LOGO */}
      <div className="flex h-24 items-center border-b border-white/5 px-8">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-green-500 text-2xl font-black text-black">

            O

          </div>

          <div>

            <h2 className="text-2xl font-black">
              Open_Class
            </h2>

            <p className="text-sm text-zinc-500">
              Enterprise Suite
            </p>

          </div>

        </div>

      </div>

      {/* LINKS */}
      <div className="space-y-2 p-6">

        {
          links.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-14 items-center gap-4 rounded-2xl px-5 transition-all ${
                  active
                    ? "bg-green-500 text-black"
                    : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                }`}
              >

                <Icon size={20} />

                <span className="font-medium">
                  {item.label}
                </span>

              </Link>
            );
          })
        }

      </div>

    </aside>
  );
}