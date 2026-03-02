"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useMemo } from "react";
import { PRODUCTS } from "../../lib/products";

const CATEGORIES = ["All", "Curries", "Legumes", "Vegetable dishes", "Fish & meat"] as const;

const PRODUCTS_PER_PAGE = 12;

export default function ProductsList() {
  const [category, setCategory] = useState<string>("All");
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    if (category === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filteredProducts, page]);

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setPage(1);
  };

  return (
    <section className="w-full py-16">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight text-zinc-900">
        Products
      </h1>

      {/* Filters */}
      <div className="mb-10">
        <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-400">
          Filter by category
        </h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                category === cat
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {paginatedProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-square bg-zinc-100">
              <Image
                src="/background.jpg"
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
              />
            </div>
            <div className="p-4">
              <span className="text-[12px] font-medium uppercase tracking-wider text-zinc-400">
                {product.category}
              </span>
              <h3 className="mt-1 text-[15px] font-medium text-zinc-900">
                {product.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="text-[14px] text-zinc-500 transition-colors disabled:opacity-30 hover:text-zinc-900"
          >
            ← Prev
          </button>
          <span className="text-[14px] text-zinc-500">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="text-[14px] text-zinc-500 transition-colors disabled:opacity-30 hover:text-zinc-900"
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}
