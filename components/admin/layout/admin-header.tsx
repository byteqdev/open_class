import { Bell, Search } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#020617]/70 backdrop-blur-3xl">

      <div className="flex h-24 items-center justify-between px-6 lg:px-10">

        {/* LEFT */}
        <div>

          <p className="text-sm text-zinc-500">
            Open_Class Enterprise
          </p>

          <h1 className="mt-1 text-4xl font-black tracking-tight">

            Admin Dashboard

          </h1>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* SEARCH */}
          <div className="hidden h-14 w-[320px] items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-5 lg:flex">

            <Search
              size={18}
              className="text-zinc-500"
            />

            <input
              placeholder="Search..."
              className="w-full bg-transparent outline-none placeholder:text-zinc-500"
            />

          </div>

          {/* NOTIFICATIONS */}
          <button className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/5 bg-white/[0.03]">

            <Bell size={20} />

            <div className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-green-400" />

          </button>

          {/* PROFILE */}
          <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-2 pr-5">

            <div className="h-12 w-12 rounded-xl bg-green-500" />

            <div className="hidden lg:block">

              <p className="font-semibold">
                Super Admin
              </p>

              <p className="text-sm text-zinc-500">
                Administrator
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}