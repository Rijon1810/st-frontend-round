import { Search, SlidersHorizontal, X } from 'lucide-react';

interface SearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
}

export function SearchFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}: SearchFilterProps) {
  return (
    <section
      className="flex gap-4 mb-8 flex-wrap"
      aria-label="Filter and search controls"
    >
      <label className="glass-panel flex items-center gap-3 px-4 py-3 flex-1 min-w-[200px] max-w-[420px] cursor-text">
        <Search
          size={18}
          color="var(--text-muted)"
          aria-hidden="true"
        />
        <input
          type="search"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search products…"
          aria-label="Search products"
          className="flex-1 bg-transparent border-none outline-none text-sm text-text-main font-body placeholder:text-text-muted"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="flex items-center text-text-muted hover:text-text-main p-0.5 rounded"
          >
            <X size={16} />
          </button>
        )}
      </label>

      <label className="glass-panel flex items-center gap-3 px-4 py-3 cursor-pointer">
        <SlidersHorizontal
          size={16}
          color="var(--text-muted)"
          aria-hidden="true"
        />
        <select
          value={category}
          onChange={e => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
          className="bg-transparent border-none outline-none text-sm text-text-main font-body cursor-pointer"
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option
              key={c}
              value={c}
              style={{ background: 'var(--surface)' }}
            >
              {c}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
