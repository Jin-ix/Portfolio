export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-label="Loading section"
    >
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 animate-pulse rounded-full bg-ember" />
        <span className="font-display text-xs tracking-[0.3em] text-smoke uppercase">
          Loading section
        </span>
      </div>
    </div>
  );
}
