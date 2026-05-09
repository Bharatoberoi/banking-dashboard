export default function SkeletonTable() {
  return (
    <div className="space-y-3 p-5">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="grid grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((__, cell) => <div key={cell} className="h-8 animate-pulse rounded bg-slate-100" />)}
        </div>
      ))}
    </div>
  );
}
