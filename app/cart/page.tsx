"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    isLoading,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) return;
    clearCart();
    setCheckedOut(true);
  };

  if (checkedOut) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-[#042A60]">Order Placed!</h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for shopping with WhatBytes Storefront.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B5CC6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#094BA3]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#0B5CC6] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </Link>

      <h1 className="text-2xl font-bold text-[#042A60]">
        Shopping Cart ({isLoading ? "..." : totalItems})
      </h1>

      {isLoading ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          Loading your cart...
        </div>
      ) : items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <ShoppingBag className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-lg font-semibold text-slate-900">
            Your cart is empty
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Browse the product catalog and add items to get started.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-lg bg-[#0B5CC6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#094BA3]"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Items List */}
          <div className="space-y-4 lg:col-span-2">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Link
                    href={`/product/${product.id}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-50"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div>
                    <Link
                      href={`/product/${product.id}`}
                      className="font-semibold text-slate-900 hover:text-[#0B5CC6]"
                    >
                      {product.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {product.category} • {product.brand}
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      ${product.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-2 text-slate-600 hover:bg-slate-50"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-slate-600 hover:bg-slate-50"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="w-16 text-right text-sm font-bold text-slate-900">
                    ${product.price * quantity}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.title}`}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div className="h-fit rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

            <div className="mt-4 space-y-2.5 border-b border-slate-100 pb-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items ({totalItems})</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-emerald-600">Free</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span>${subtotal}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-6 w-full cursor-pointer rounded-lg bg-[#0B5CC6] py-2.5 text-sm font-semibold text-white transition hover:bg-[#094BA3]"
            >
              Proceed to Checkout
            </button>

            <button
              type="button"
              onClick={clearCart}
              className="mt-2.5 w-full cursor-pointer rounded-lg py-2 text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
