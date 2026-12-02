// app/components/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The card takes one typed product as a prop.
// priority = true for the images visible without scrolling (helps LCP).
export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art" style={{ background: product.accent }}>
        <Image
          src={`${basePath}${product.image}`}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 600px) 100vw, 250px"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}