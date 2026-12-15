"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  wideFeatured?: boolean;
}

function StarRating({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= filled
              ? "fill-[#0B5CC6] text-[#0B5CC6]"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export function ProductCard({ product, wideFeatured = false }: ProductCardProps) {
  const { addToCart } = useCart();

  if (wideFeatured) {
    return (
      <article className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:col-span-2 sm:flex-row sm:items-center sm:gap-6">
        <Link
          href={`/product/${product.id}`}
          className="block aspect-square w-full overflow-hidden rounded-lg bg-slate-50 sm:w-1/2"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </Link>

        <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
          <div>
            <Link href={`/product/${product.id}`}>
              <h2 className="text-2xl font-bold text-slate-900 hover:text-[#0B5CC6]">
                {product.title}
              </h2>
            </Link>
            <p className="mt-1 text-xl font-bold text-slate-900">
              ${product.price}
            </p>
            <div className="mt-2">
              <StarRating rating={product.rating} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
            <div className="mt-4">
              <span className="block text-xs font-medium text-slate-400">
                Category
              </span>
              <span className="text-sm font-medium text-slate-800">
                {product.category}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="mt-6 w-full cursor-pointer rounded-lg bg-[#0B5CC6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#094BA3]"
          >
            Add to Cart
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div>
        <Link
          href={`/product/${product.id}`}
          className="block aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-50"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </Link>

        <div className="mt-3">
          <Link href={`/product/${product.id}`}>
            <h2 className="text-base font-semibold text-slate-900 hover:text-[#0B5CC6]">
              {product.title}
            </h2>
          </Link>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-base font-bold text-slate-900">${product.price}</p>
            <span className="text-xs text-slate-500">★ {product.rating}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product)}
        className="mt-4 w-full cursor-pointer rounded-lg bg-[#0B5CC6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#094BA3]"
      >
        Add to Cart
      </button>
    </article>
  );
}