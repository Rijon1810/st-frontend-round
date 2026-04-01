interface HeaderProps {
  total: number;
  loading: boolean;
}

export function Header({ total, loading }: HeaderProps) {
  return (
    <header className="glass-panel px-10 py-8 mb-8">
      <h1 className="text-3xl font-bold text-text-main mb-1 font-display">
        Premium Products
      </h1>
      <p className="text-text-muted text-sm">
        Browse our curated collection.
        {total > 0 && !loading && (
          <span aria-live="polite"> {total} item{total !== 1 ? 's' : ''} found.</span>
        )}
      </p>
    </header>
  );
}
