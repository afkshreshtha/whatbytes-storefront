import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 bg-[#042A60] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-base font-bold">Filters</h3>
            <ul className="mt-3 space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white">
                  All
                </Link>
              </li>
              <li>
                <Link href="/?category=Electronics" className="hover:text-white">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/?category=Clothing" className="hover:text-white">
                  Clothing
                </Link>
              </li>
              <li>
                <Link href="/?category=Home" className="hover:text-white">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold">About Us</h3>
            <ul className="mt-3 space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white">
                  My Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold">Follow Us</h3>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B5CC6] text-sm font-bold text-white transition hover:bg-[#196FE0]"
              >
                f
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B5CC6] text-sm font-bold text-white transition hover:bg-[#196FE0]"
              >
                𝕏
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B5CC6] text-xs font-bold text-white transition hover:bg-[#196FE0]"
              >
                IG
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-white/15 pt-6 text-xs text-blue-200">
          © 2026 WhatBytes. All rights reserved.
        </p>
      </div>
    </footer>
  );
}