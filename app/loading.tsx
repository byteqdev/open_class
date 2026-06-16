export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030712] text-white">
      {/* Hii inalazimisha browser kujua jinsi ya kuzungusha kitu kwa 360 degrees */}
      <style>{`
        @keyframes custom-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="flex flex-col items-center gap-4">
        
        {/* Spinner inayotumia ile custom-spin animation tuliyoifafanua juu */}
        <div 
          className="h-12 w-12 rounded-full border-4 border-zinc-800/80 border-t-emerald-500" 
          style={{ animation: 'custom-spin 0.85s linear infinite' }}
        />

        <p className="text-sm font-medium tracking-wide text-zinc-400 animate-pulse">
          Loading OpenClass...
        </p>

      </div>
    </div>
  );
}