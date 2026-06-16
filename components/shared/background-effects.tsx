export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform">

      {/* TOP LEFT */}
      <div className="animate-float-slow absolute left-[-120px] top-[-100px] h-[420px] w-[420px] rounded-full bg-green-500/20 blur-[140px]" />

      {/* TOP RIGHT */}
      <div className="animate-float-reverse absolute right-[-140px] top-[80px] h-[380px] w-[380px] rounded-full bg-emerald-400/10 blur-[140px]" />

      {/* CENTER */}
      <div className="animate-pulse-soft absolute left-1/2 top-[35%] h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-green-500/10 blur-[120px]" />

      {/* BOTTOM LEFT */}
      <div className="animate-float-reverse absolute bottom-[-120px] left-[10%] h-[340px] w-[340px] rounded-full bg-lime-400/10 blur-[120px]" />

      {/* BOTTOM RIGHT */}
      <div className="animate-float-slow absolute bottom-[-160px] right-[5%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[150px]" />

    </div>
  );
}