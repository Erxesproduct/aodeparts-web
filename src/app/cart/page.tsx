"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, Truck } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { PartPlaceholder } from "@/components/PartPlaceholder";

export default function CartPage() {
  const { cart, subtotal, updateQuantity, removeFromCart, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "64px 24px", textAlign: "center" }}>
        <span className="eyebrow">SHOPPING CART</span>
        <h1 style={{ fontSize: 34, marginTop: 6 }}>Таны сагс хоосон байна</h1>
        <p style={{ color: "var(--muted)", maxWidth: 420, margin: "10px auto 22px" }}>
          OEM дугаар эсвэл техникийн загвараар хайж хэрэгтэй сэлбэгээ сагсандаа нэмнэ үү.
        </p>
        <Link href="/products" className="btn btn-primary">
          Сэлбэг хайх →
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 56 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 26,
        }}
      >
        <div>
          <span className="eyebrow">SHOPPING CART</span>
          <h1 style={{ fontSize: "clamp(28px, 3.8vw, 42px)", marginTop: 4 }}>
            Миний сагс ({cart.reduce((s, i) => s + i.quantity, 0)} ш)
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          style={{
            background: "none",
            border: "none",
            color: "var(--muted)",
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          Сагс цэвэрлэх
        </button>
      </div>

      <div
        className="split-2"
        style={{
          gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 0.75fr)",
          alignItems: "start",
        }}
      >
        <div style={{ display: "grid", gap: 12 }}>
          {cart.map((item) => (
            <div
              key={`${item.productId}-${item.variantId || "base"}`}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: 16,
                display: "grid",
                gridTemplateColumns: "92px minmax(0, 1fr) auto",
                gap: 16,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 82,
                  background: "var(--surface-subtle)",
                  border: "1px solid var(--border)",
                  padding: 6,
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
                  style={{ fontSize: 15, fontWeight: 700, display: "block" }}
                >
                  {item.name}
                </Link>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 5 }}>
                  {item.sku && <span className="oem-chip">OEM: {item.sku}</span>}
                  {item.brand && <span className="spec-chip">{item.brand}</span>}
                  {item.machineModels[0] && (
                    <span className="spec-chip">{item.machineModels[0]}</span>
                  )}
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: "var(--muted)" }}>
                  Нэгж үнэ: <strong style={{ color: "var(--graphite)" }}>{formatMnt(item.unitPrice)}</strong>
                </div>
              </div>

              <div style={{ display: "grid", gap: 8, justifyItems: "end" }}>
                <strong style={{ fontSize: 17 }}>
                  {formatMnt(item.unitPrice * item.quantity)}
                </strong>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "inline-flex", border: "1px solid var(--border-strong)" }}>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1, item.variantId)
                      }
                      style={{ width: 30, height: 30, border: "none", background: "none" }}
                    >
                      <Minus size={13} />
                    </button>
                    <span style={{ minWidth: 28, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1, item.variantId)
                      }
                      style={{ width: 30, height: 30, border: "none", background: "none" }}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.variantId)}
                    style={{ border: "none", background: "none", color: "var(--muted)", padding: 4 }}
                    aria-label="Устгах"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside
          style={{
            background: "var(--surface)",
            border: "2px solid var(--graphite)",
            padding: 22,
            display: "grid",
            gap: 14,
          }}
        >
          <div className="eyebrow">ЗАХИАЛГЫН ХУРААНГУЙ</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
            <span style={{ color: "var(--muted)" }}>Барааны нийт дүн</span>
            <strong>{formatMnt(subtotal)}</strong>
          </div>
          <div
            style={{
              padding: 12,
              background: "var(--surface-subtle)",
              border: "1px solid var(--border)",
              fontSize: 12,
              color: "var(--steel)",
              display: "grid",
              gap: 6,
            }}
          >
            <div style={{ display: "flex", gap: 6, alignItems: "center", fontWeight: 700 }}>
              <Truck size={14} color="var(--accent)" /> Хүргэлтийн босго (УБ 09:00–16:00)
            </div>
            <div>• Баруун бүс (22 товчоо, Нисэх, Яармаг): 200,000₮+ үнэгүй</div>
            <div>• Зүүн бүс (Нарантуул, Тэнгэр плаза, Офицер): 500,000₮+ үнэгүй</div>
            <div>• АОДЭ Центрээс өөрөө авах: Үнэгүй</div>
          </div>
          <Link href="/checkout" className="btn btn-primary" style={{ minHeight: 48 }}>
            Захиалга баталгаажуулах →
          </Link>
          <Link href="/products" className="btn btn-outline">
            Худалдан авалт үргэлжлүүлэх
          </Link>
        </aside>
      </div>
    </div>
  );
}
