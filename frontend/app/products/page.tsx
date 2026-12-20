"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useCategories, useProducts } from "@/hooks/useProducts";

export default function ProductPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const { data: categories } = useCategories;
  const { data, isLoading, isError } = useProducts({
    search: search || undefined,
    category: category || undefined,
    page,
  });

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Products</h1>

      <div className="mb-6 flex gap-3">
        <input
          className="flex-1 rounded border p-2"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <select
          className="rounded border p-2"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All categories</option>
          {categories?.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-600">Failed to load products.</p>}
      {data?.data.length === 0 && <p>No products found.</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {data?.data.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {data && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            className="rounded border px-3 py-1 disabled:opacity-40"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {data.meta.current_page} of {data.meta.last_page}
          </span>
          <button
            className="rounded border px-3 py-1 disabled:opacity-40"
            disabled={page >= data.meta.last_page}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}
