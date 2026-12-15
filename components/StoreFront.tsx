"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function Storefront() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [draftPrice, setDraftPrice] = useState<string | null>(null);

  const selectedCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("q") || "";

  const parsedPrice = Number(searchParams.get("price"));
  const maxPrice =
    searchParams.get("price") !== null && !Number.isNaN(parsedPrice)
      ? Math.min(5000, Math.max(0, parsedPrice))
      : 1000;

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "All" || (key === "price" && value === "1000")) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const resetFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesPrice = product.price <= maxPrice;
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q);

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [selectedCategory, maxPrice, searchQuery]);

  const isUnfiltered =
    selectedCategory === "All" && maxPrice === 1000 && !searchQuery.trim();

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
      {/* Left Sidebar */}
      <aside className="w-full shrink-0 space-y-5 lg:w-64">
        {/* Top Royal Blue Card */}
        <div className="rounded-xl bg-[#0B5CC6] p-5 text-white shadow-sm">
          <h2 className="text-lg font-bold">Filters</h2>

          <div className="mt-4">
            <h3 className="text-sm font-semibold">Category</h3>
            <div className="mt-2.5 space-y-2">
              {CATEGORIES.map((category) => (
                <label
                  key={`blue-${category}`}
                  className="flex cursor-pointer items-center gap-2.5 text-sm"
                >
                  <input
                    type="radio"
                    name="category-primary"
                    checked={
                      selectedCategory.toLowerCase() === category.toLowerCase()
                    }
                    onChange={() => updateFilter("category", category)}
                    className="h-4 w-4 accent-white"
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Price</span>
              <span className="text-xs font-normal text-blue-100">
                Up to ${maxPrice}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={10}
              value={Math.min(maxPrice, 1000)}
              onChange={(e) => updateFilter("price", e.target.value)}
              aria-label="Maximum price slider"
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/30 accent-white"
            />
            <div className="mt-1.5 flex justify-between text-xs text-blue-100">
              <span>0</span>
              <span>1000</span>
            </div>
          </div>
        </div>

        {/* Bottom White Card (Category + Numeric Price Input) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Category</h2>
          <div className="mt-2.5 space-y-2">
            {CATEGORIES.map((category) => (
              <label
                key={`white-${category}`}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="category-secondary"
                  checked={
                    selectedCategory.toLowerCase() === category.toLowerCase()
                  }
                  onChange={() => updateFilter("category", category)}
                  className="h-4 w-4 accent-[#0B5CC6]"
                />
                <span>{category}</span>
              </label>
            ))}
          </div>

          <div className="mt-6">
            <label
              htmlFor="max-price-input"
              className="block text-sm font-semibold text-slate-900"
            >
              Price
            </label>
            <input
              id="max-price-input"
              type="number"
              min={0}
              max={5000}
              value={draftPrice ?? String(maxPrice)}
              onFocus={() => setDraftPrice(String(maxPrice))}
              onBlur={() => setDraftPrice(null)}
              onChange={(e) => {
                const raw = e.target.value;
                setDraftPrice(raw);
                if (raw === "") return;
                const clamped = Math.min(5000, Math.max(0, Number(raw) || 0));
                updateFilter("price", String(clamped));
              }}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0B5CC6] focus:outline-none"
            />
          </div>
        </div>
      </aside>

      {/* Right Product Grid */}
      <section className="flex-1">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold text-[#042A60]">Product Listing</h1>
          {!isUnfiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-medium text-[#0B5CC6] hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-900">
              No products match your filters
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your category, price range, or search term.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 cursor-pointer rounded-lg bg-[#0B5CC6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#094BA3]"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wideFeatured={Boolean(product.featured && isUnfiltered)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
