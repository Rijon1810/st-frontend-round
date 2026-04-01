import { ProductSkeleton } from '../ProductSkeleton';

interface LoadingGridProps {
  count?: number;
}

export function LoadingGrid({ count = 12 }: LoadingGridProps) {
  return (
    <div
      className="grid w-full grid-cols-[repeat(auto-fit,minmax(209.6px,1fr))] gap-x-4 gap-y-6"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
