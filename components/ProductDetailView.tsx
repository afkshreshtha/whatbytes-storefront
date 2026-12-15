"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function ProductDetailView({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const activeImage = product.images[selectedImageIndex] || product.image;

  return (
    <div>
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#0B5CC6] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Product Listing
      </Link>

      <div className="grid grid-cols-1 gap-8 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm md:grid-cols-2 lg:p-8">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square w-full overflow-hidden rounded-xl bg-slate-50">
            <img
              src={activeImage}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition ${
                    selectedImageIndex === idx
                      ? "border-[#0B5CC6]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#0B5CC6]">
              <span>{product.category}</span>
              <span>•</span>
              <span>{product.brand}</span>
            </div>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {product.title}
            </h1>

            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(product.rating)
                        ? "fill-[#0B5CC6] text-[#0B5CC6]"
                        : "fill-slate-200 text-slate-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-slate-600">
                {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            <p className="mt-5 text-3xl font-bold text-slate-900">
              ${product.price}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="mt-6">
              <span className="block text-sm font-semibold text-slate-900">
                Quantity
              </span>
              <div className="mt-2 inline-flex items-center rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-slate-600 hover:bg-slate-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-slate-600 hover:bg-slate-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0B5CC6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#094BA3]"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart (${product.price * quantity})
            </button>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}