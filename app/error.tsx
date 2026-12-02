// app/error.tsx
"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container">
      <div className="state-box">
        <h1 className="state-title">Something went wrong</h1>
        <p className="state-msg">
          We hit an unexpected problem. Please try again.
        </p>
        <button className="state-btn" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}