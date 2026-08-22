export default function SkeletonCard({ compact = false }) {
  if (compact) {
    return (
      <div className="flex gap-3 p-3 rounded-lg border border-dark-border bg-dark-card animate-pulse">
        <div className="w-20 h-16 rounded bg-dark-hover flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-dark-hover rounded w-16" />
          <div className="h-4 bg-dark-hover rounded w-full" />
          <div className="h-4 bg-dark-hover rounded w-3/4" />
          <div className="h-3 bg-dark-hover rounded w-20" />
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl overflow-hidden border border-dark-border bg-dark-card animate-pulse">
      <div className="h-44 bg-dark-hover" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-dark-hover rounded w-20" />
        <div className="h-5 bg-dark-hover rounded w-full" />
        <div className="h-5 bg-dark-hover rounded w-4/5" />
        <div className="h-4 bg-dark-hover rounded w-full" />
        <div className="h-4 bg-dark-hover rounded w-2/3" />
        <div className="h-3 bg-dark-hover rounded w-32 mt-4" />
      </div>
    </div>
  )
}
