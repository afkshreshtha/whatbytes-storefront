"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { totalItems } = useCart();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const urlQuery = searchParams.get("q") ?? "";
  const [inputValue, setInputValue] = useState(urlQuery);
  const lastUrlQueryRef = useRef(urlQuery);

  // Sync local input only when URL changes externally (e.g., "Reset Filters" or browser Back)
  useEffect(() => {
    if (urlQuery !== lastUrlQueryRef.current) {
      lastUrlQueryRef.current = urlQuery;
      setInputValue(urlQuery);
    }
  }, [urlQuery]);

  // Debounce router.replace so holding Backspace or fast typing never lags
  useEffect(() => {
    const trimmed = inputValue.trim();
    if (trimmed === lastUrlQueryRef.current) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(
        pathname === "/" ? searchParams.toString() : ""
      );

      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }

      lastUrlQueryRef.current = trimmed;
      const qs = params.toString();
      router.replace(qs ? `/?${qs}` : "/", { scroll: false });
    }, 250);

    return () => clearTimeout(timer);
  }, [inputValue, pathname, router, searchParams]);

  return (
    <header className="sticky top-0 z-40 bg-[#0B5CC6] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-white hover:opacity-90"
        >
          Logo
        </Link>

        <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1 lg:max-w-lg">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/80" />
            <input
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search for products..."
              aria-label="Search for products"
              className="w-full rounded-lg border border-white/40 bg-white/10 py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/75 focus:border-white focus:bg-white/15 focus:outline-none"
            />
          </div>
        </div>

        <div className="order-2 flex items-center gap-3 md:order-3">
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-2 rounded-lg bg-[#042A60] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#031F47]"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-[#042A60]">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="User Profile"
            title="Guest Account"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#042A60]/80 text-white transition hover:bg-[#042A60]"
          >
            <User className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}