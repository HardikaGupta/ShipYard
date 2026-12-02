// app/products/[id]/LazyReviews.tsx
"use client";

import dynamic from "next/dynamic";

// Loaded in its own chunk, only when this component renders.
const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading">Loading reviews…</p>,
  ssr: false,
});

export default function LazyReviews({ productName }: { productName: string }) {
  return <Reviews productName={productName} />;
}