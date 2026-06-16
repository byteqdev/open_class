import { LucideIcon } from 'lucide-react';

export function StatCard({ title, value, icon: Icon, trend }: { title: string, value: string, icon: LucideIcon, trend: string }) {
  return (
    <div className="bg-[#111622] border border-white/[0.05] p-6 rounded-3xl relative overflow-hidden group hover:border-white/[0.1] transition-all">
      <div className="flex justify-between items-start mb-4">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{title}</p>
        <div className="text-emerald-500 bg-emerald-500/10 p-2 rounded-lg"><Icon size={16} /></div>
      </div>
      <h3 className="text-3xl font-bold text-white">{value}</h3>
      <p className="text-xs text-emerald-500 mt-2 font-medium">{trend}</p>
    </div>
  );
}