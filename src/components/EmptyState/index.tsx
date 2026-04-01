export function EmptyState() {
  return (
    <div className="glass-panel flex flex-col items-center justify-center py-16 px-8 text-center">
      <h2 className="text-xl font-semibold mb-2">No products found</h2>
      <p className="text-text-muted max-w-md text-sm">
        Try adjusting your search or category filter.
      </p>
    </div>
  );
}
