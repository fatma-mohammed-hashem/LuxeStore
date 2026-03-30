export function Spinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-muted border-t-accent rounded-full animate-spin" />
    </div>
  );
}

export function ProductSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-card">
      <div className="skeleton-pulse aspect-square" />
      <div className="p-4 space-y-2">
        <div className="skeleton-pulse h-3 w-20" />
        <div className="skeleton-pulse h-4 w-3/4" />
        <div className="skeleton-pulse h-3 w-16" />
        <div className="flex justify-between items-center mt-3">
          <div className="skeleton-pulse h-5 w-16" />
          <div className="skeleton-pulse h-8 w-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
