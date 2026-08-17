export default function SkeletonCard({ lines = 2 }) {
  return (
    <div className="flex items-center gap-3 bg-white/60 dark:bg-[#2A1F18]/60 border border-white/60 dark:border-[#4A3D30]/40 rounded-xl p-3.5 shadow-sm">
      {/* Avatar skeleton */}
      <div className="w-10 h-10 rounded-full skeleton flex-shrink-0" />
      {/* Text lines */}
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3 rounded w-2/3" />
        {lines > 1 && <div className="skeleton h-2.5 rounded w-1/3" />}
      </div>
      {/* Amount skeleton */}
      <div className="skeleton h-4 rounded w-14" />
    </div>
  );
}
