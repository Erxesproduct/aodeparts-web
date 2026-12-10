"use client";

import Link from "next/link";
import { ArrowLeftRight, Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { PartPlaceholder } from "./PartPlaceholder";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useStore();
  const pricing = getEffectivePricing(product);
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link
          href={`/products/${product.id}`}
          style={{ display: "block", width: "100%", height: "100%" }}
        >
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <PartPlaceholder
              category={product.placeholderCategory}
              sku={product.sku}
            />
          )}
        </Link>

        {/* Top-left badges: Sale & Brand */}
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            pointerEvents: "none",
          }}
        >
          {pricing.isOnSale && (
            <span
              style={{
                background: "var(--accent)",
                color: "#FFFFFF",
                fontSize: 10.5,
                fontWeight: 700,
                padding: "2px 7px",
                letterSpacing: "0.04em",
              }}
            >
              -{pricing.discountPercent}%
            </span>
          )}
          {product.brand && (
            <span
              style={{
                background: "rgba(17, 20, 24, 0.86)",
                color: "#FFFFFF",
                fontSize: 10,
                fontWeight: 700,
                padding: "2px 6px",
                letterSpacing: "0.08em",
              }}
            >
              {product.brand}
            </span>
          )}
        </div>

        {/* Top-right action icons: Wishlist & Compare */}
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хадгалах"
            title="Хадгалах"
            style={{
              width: 32,
              height: 32,
              border: "1px solid var(--border)",
              background: wishlisted ? "var(--graphite)" : "rgba(255,255,255,0.92)",
              color: wishlisted ? "var(--accent)" : "var(--graphite)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label="Харьцуулах"
            title="Сэлбэг харьцуулах"
            style={{
              width: 32,
              height: 32,
              border: "1px solid var(--border)",
              background: compared ? "var(--accent)" : "rgba(255,255,255,0.92)",
              color: compared ? "#FFFFFF" : "var(--graphite)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <ArrowLeftRight size={14} />
          </button>
        </div>
      </div>

      <div className="product-card-body">
        {/* Technical identifiers: OEM SKU + verified compatible model */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {product.sku && (
            <span className="oem-chip" title={`OEM / Part No: ${product.sku}`}>
              {product.sku}
            </span>
          )}
          {product.machineModels.slice(0, 1).map((model) => (
            <span key={model} className="spec-chip">
              {model}
            </span>
          ))}
          {product.tireSize && <span className="spec-chip">{product.tireSize}</span>}
          {product.oilGrade && <span className="spec-chip">{product.oilGrade}</span>}
        </div>

        <Link
          href={`/products/${product.id}`}
          style={{
            fontSize: 13.5,
            fontWeight: 600,
            lineHeight: 1.38,
            color: "var(--graphite)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: 37,
          }}
        >
          {product.name}
        </Link>

        {/* Stock indicator */}
        <div
          style={{
            fontSize: 11.5,
            fontWeight: 600,
            color: product.stock === 0 ? "var(--muted)" : "#15803D",
          }}
        >
          {product.stock === 0
            ? "Захиалгаар нийлүүлнэ"
            : product.stock !== null && product.stock > 0
              ? `Бэлэн (${product.stock} ш)`
              : "Агуулахад бэлэн"}
        </div>

        {/* Price + Add to Cart */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 10,
            borderTop: "1px solid var(--border)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <div>
            <div style={{ fontSize: 16.5, fontWeight: 700, color: "var(--graphite)", lineHeight: 1.1 }}>
              {formatMnt(pricing.currentPrice)}
            </div>
            {pricing.originalPrice !== null && (
              <div
                style={{
                  fontSize: 11.5,
                  color: "var(--muted)",
                  textDecoration: "line-through",
                  marginTop: 2,
                }}
              >
                {formatMnt(pricing.originalPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={pricing.currentPrice === null}
            onClick={() => addToCart(product, 1)}
            style={{
              minHeight: 36,
              padding: "0 12px",
              background: "var(--graphite)",
              color: "#FFFFFF",
              border: "none",
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.04em",
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <ShoppingCart size={13} /> Сагс
          </button>
        </div>
      </div>
    </article>
  );
}
