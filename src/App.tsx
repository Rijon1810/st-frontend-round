import { useState, useEffect } from "react";
import { useProducts } from "./hooks/useProducts";
import { Header } from "./components/Header";
import { SearchFilter } from "./components/SearchFilter";
import { LoadingGrid } from "./components/LoadingGrid";
import { ErrorState } from "./components/ErrorState";
import { EmptyState } from "./components/EmptyState";
import { ProductCard } from "./components/ProductCard";
import { Pagination } from "./components/Pagination";
import { ITEMS_PER_PAGE, CATEGORIES } from "./constants";

function App() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const { products, loading, error, totalPages, total, refetch } =
    useProducts(page, category, debouncedSearch);

  const isEmpty = !loading && !error && products.length === 0;
  const showGrid = !loading && !error && products.length > 0;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 min-h-screen">
      <Header total={total} loading={loading} />

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={(value) => {
          setCategory(value);
          setPage(1);
        }}
        categories={CATEGORIES}
      />

      <main aria-label="Product listing" aria-busy={loading}>
        {loading && (
          <LoadingGrid count={ITEMS_PER_PAGE} />
        )}

        {!loading && error && (
          <ErrorState error={error} onRetry={refetch} />
        )}

        {isEmpty && (
          <EmptyState />
        )}

        {showGrid && (
          <>
            <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(209.6px,1fr))] gap-x-4 gap-y-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
