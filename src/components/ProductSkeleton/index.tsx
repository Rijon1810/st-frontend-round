export function ProductSkeleton() {
  const shimmer = "bg-shimmer bg-[length:1200px_100%] animate-shimmer";

  return (
    <div className="flex flex-col gap-4 w-full" aria-hidden="true">
      <div className={`w-full aspect-[209.6/210] rounded-[8px] ${shimmer}`} />

      <div className="flex flex-col w-full min-w-0 px-2 pt-[10px]">
        <div className={`h-[20px] w-full max-w-[160px] rounded ${shimmer}`} />
        <div className="mb-2 mt-0.5 flex h-[44px] flex-col justify-between">
          <div className={`h-[22px] w-full rounded ${shimmer}`} />
          <div className={`h-[22px] w-[88%] rounded ${shimmer}`} />
        </div>
        <div className={`h-[22px] w-full max-w-[67px] rounded-lg ${shimmer}`} />
      </div>
    </div>
  );
}
