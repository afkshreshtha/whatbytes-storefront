import { Suspense } from "react";
import { Storefront } from "@/components/StoreFront";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-slate-500">
          Loading products...
        </div>
      }
    >
      <Storefront />
    </Suspense>
  );
}