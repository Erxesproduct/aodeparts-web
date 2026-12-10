"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { PartPlaceholder } from "./PartPlaceholder";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    subtotal,
    setCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!cartOpen) return null;

  const westShortfall = Math.max(0, 200000 - subtotal);

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setCartOpen(false)} />
      <aside className="drawer-panel" aria-label="Худалдан авалтын сагс">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 20px",
            background: "var(--graphite)",
            color: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ShoppingBag size={18} color="var(--accent)" />
            <strong className="font-display" style={{ fontSize: 18, letterSpacing: "0.08em" }}>
              МИНИЙ САГС ({cart.reduce((s, i) => s + i.quantity, 0)})
            </strong>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ color: "#FFFFFF" }}
            onClick={() => setCartOpen(false)}
            aria-label="Сагс хаах"
          >
            <X size={20} />
          </button>
        </div>

        {/* Live Delivery Threshold Bar (verified from aodeparts.com) */}
        <div
          style={{
            padding: "10px 20px",
            background: westShortfall === 0 ? "#ECFDF5" : "var(--accent-soft)",
            borderBottom: "1px solid var(--border)",
            fontSize: 12,
            color: westShortfall === 0 ? "#065F46" : "#9A3412",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Truck size={15} style={{ flexShrink: 0 }} />
          {westShortfall === 0 ? (
            <span>
              Улаанбаатар баруун бүсийн үнэгүй хүргэлтийн (200,000₮+) болзол хангагдлаа.
            </span>
          ) : (
            <span>
              УБ баруун бүсийн үнэгүй хүргэлтэд <strong>{formatMnt(westShortfall)}</strong> дутуу байна (Зүүн бүс: 500,000₮+).
            </span>
          )}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 16px" }}>
              <p style={{ color: "var(--muted)", marginBottom: 16 }}>
                Таны сагс одоогоор хоосон байна.
              </p>
              <Link
                href="/products"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Сэлбэг хайх
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 14 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "74px minmax(0, 1fr)",
                    gap: 12,
                    paddingBottom: 14,
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      width: 74,
                      height: 74,
                      background: "var(--surface-subtle)",
                      border: "1px solid var(--border)",
                      overflow: "hidden",
                      padding: 4,
                    }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    ) : (
                      <PartPlaceholder category={item.placeholderCategory} compact />
                    )}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={() => setCartOpen(false)}
                      style={{ fontSize: 13, fontWeight: 600, display: "block", lineHeight: 1.35 }}
                    >
                      {item.name}
                    </Link>
                    {item.sku && (
                      <div className="font-mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                        OEM: {item.sku}
                      </div>
                    )}
                    {item.variantLabel && (
                      <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{item.variantLabel}</div>
                    )}

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: 8,
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          border: "1px solid var(--border-strong)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none" }}
                          aria-label="Хасах"
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ minWidth: 24, textAlign: "center", fontSize: 12.5, fontWeight: 700 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none" }}
                          aria-label="Нэмэх"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <strong style={{ fontSize: 13.5 }}>
                          {formatMnt(item.unitPrice * item.quantity)}
                        </strong>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          style={{ border: "none", background: "none", color: "var(--muted)", padding: 4 }}
                          aria-label="Устгах"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: 18, borderTop: "2px solid var(--graphite)", background: "var(--surface-subtle)", display: "grid", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700 }}>
              <span>Нийт дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
              Хүргэлтийн бүс (УБ Баруун / Зүүн / АОДЭ Центрээс авах) захиалгын шатанд тооцогдоно.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <Link
                href="/cart"
                className="btn btn-outline"
                onClick={() => setCartOpen(false)}
              >
                Сагс үзэх
              </Link>
              <Link
                href="/checkout"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Захиалах →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
