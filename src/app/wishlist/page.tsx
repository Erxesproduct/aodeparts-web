"use client";

import Link from "next/link";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 60 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 26,
        }}
      >
        <span className="eyebrow">SAVED PARTS</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 42px)", marginTop: 4 }}>
          Хадгалсан сэлбэгүүд ({products.length})
        </h1>
      </div>

      {products.length === 0 ? (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: 48,
            textAlign: "center",
          }}
        >
          <p style={{ color: "var(--muted)", marginBottom: 16 }}>
            Та одоогоор хадгалсан сэлбэггүй байна.
          </p>
          <Link href="/products" className="btn btn-primary">
            Сэлбэг хайх
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
