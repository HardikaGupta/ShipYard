// app/products/[id]/Reviews.tsx
"use client";

import { useState } from "react";

const reviews = [
  { name: "Aarav", rating: 5, text: "Exactly what I was looking for. Great quality." },
  { name: "Meera", rating: 4, text: "Looks great and works well. Delivery was quick." },
  { name: "Kabir", rating: 5, text: "Worth every rupee. I would buy it again." },
];

export default function Reviews({ productName }: { productName: string }) {
  const [helpful, setHelpful] = useState<number[]>([]);

  function toggle(index: number) {
    setHelpful((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }

  return (
    <section className="reviews">
      <h2 className="reviews-title">Reviews for {productName}</h2>
      <ul className="reviews-list">
        {reviews.map((review, index) => (
          <li key={review.name} className="review">
            <div className="review-head">
              <strong>{review.name}</strong>
              <span className="review-stars">{"★".repeat(review.rating)}</span>
            </div>
            <p>{review.text}</p>
            <button className="review-btn" onClick={() => toggle(index)}>
              {helpful.includes(index) ? "Marked helpful ✓" : "Helpful?"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
