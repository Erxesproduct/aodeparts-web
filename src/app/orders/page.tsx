"use client";

import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";
import { ORDER_STATUSES } from "@/lib/order-config";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 60 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">ORDER TRACKING & STATUS LIFECYCLE</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 42px)", marginTop: 4 }}>
          Миний захиалгууд ба төлөвийн шатлал
        </h1>
      </div>

      {orders.length === 0 ? (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: 36,
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          <ClipboardList size={32} color="var(--accent)" style={{ margin: "0 auto 10px" }} />
          <h2 style={{ fontSize: 22 }}>Бүртгэгдсэн захиалга одоогоор алга</h2>
          <p style={{ color: "var(--muted)", fontSize: 13.5, margin: "8px 0 18px" }}>
            Та сагсандаа сэлбэг нэмж захиалга үүсгэснээр энд захиалгын дугаар, төлөв болон
            баримт хадгалагдана.
          </p>
          <Link href="/products" className="btn btn-primary">
            Сэлбэг хайх →
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 16, marginBottom: 44 }}>
          {orders.map((ord) => {
            const st = ORDER_STATUSES[ord.status];
            return (
              <div
                key={ord.orderNumber}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  padding: 20,
                  display: "grid",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
                  <div>
                    <strong className="font-mono" style={{ fontSize: 18 }}>
                      {ord.orderNumber}
                    </strong>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>
                      {new Date(ord.createdAt).toLocaleString("mn-MN")} · {ord.deliveryLabel}
                    </div>
                  </div>
                  <span
                    style={{
                      background: st.badgeBg,
                      color: st.badgeText,
                      padding: "5px 11px",
                      fontSize: 12,
                      fontWeight: 700,
                      alignSelf: "start",
                    }}
                  >
                    {st.label}
                  </span>
                </div>
                <div style={{ display: "grid", gap: 4, fontSize: 13 }}>
                  {ord.items.map((it) => (
                    <div key={`${it.productId}-${it.variantId || "base"}`} style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>
                        {it.name} × {it.quantity}
                      </span>
                      <strong>{formatMnt(it.unitPrice * it.quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                  <span>Нийт дүн</span>
                  <span>{formatMnt(ord.total)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Configured Order Statuses */}
      <section>
        <span className="eyebrow">ORDER STATUSES</span>
        <h2 style={{ fontSize: 26, marginTop: 4, marginBottom: 16 }}>
          Захиалгын төлөвийн дараалал
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 12,
          }}
        >
          {Object.values(ORDER_STATUSES).map((s, idx) => (
            <div
              key={s.code}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: 16,
                display: "grid",
                gap: 6,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="font-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  0{idx + 1}
                </span>
                <span
                  style={{
                    background: s.badgeBg,
                    color: s.badgeText,
                    padding: "2px 8px",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {s.label}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--steel)" }}>{s.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
