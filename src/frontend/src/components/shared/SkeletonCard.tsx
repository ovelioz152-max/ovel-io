import { cn } from "@/lib/utils";

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn("card-elevated overflow-hidden", className)}
      aria-hidden="true"
      data-ocid="skeleton-card"
    >
      {/* Image area */}
      <div className="skeleton aspect-[16/9] rounded-none" />

      <div className="p-4 space-y-3">
        {/* Badge placeholder */}
        <div className="flex items-center gap-2">
          <div className="skeleton h-5 w-20 rounded-full" />
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <div className="skeleton-text w-full" />
          <div className="skeleton-text w-3/4" />
        </div>

        {/* Description */}
        <div className="space-y-1">
          <div className="skeleton-text w-full opacity-60" />
          <div className="skeleton-text w-2/3 opacity-60" />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="skeleton h-6 w-16 rounded" />
          <div className="skeleton h-8 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

interface SkeletonGridProps {
  count?: number;
  className?: string;
}

export function SkeletonGrid({ count = 4, className }: SkeletonGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
        className,
      )}
    >
      {Array.from({ length: count }, (_, i) => `skeleton-${i}`).map((key) => (
        <SkeletonCard key={key} />
      ))}
    </div>
  );
}

export function SkeletonProfile() {
  return (
    <div
      className="flex flex-col items-center gap-4 py-8"
      aria-hidden="true"
      data-ocid="skeleton-profile"
    >
      <div className="skeleton-avatar w-20 h-20" />
      <div className="space-y-2 w-full max-w-xs text-center">
        <div className="skeleton-text w-32 mx-auto" />
        <div className="skeleton-text w-20 mx-auto opacity-60" />
        <div className="space-y-1 mt-2">
          <div className="skeleton-text w-full opacity-50" />
          <div className="skeleton-text w-4/5 mx-auto opacity-50" />
        </div>
      </div>
    </div>
  );
}
