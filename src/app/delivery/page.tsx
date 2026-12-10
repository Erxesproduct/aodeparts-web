import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, CreditCard, RotateCcw, Truck } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { DELIVERY_ZONES, ORDER_STATUSES } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлтийн бүс, төлбөр ба буцаалтын нөхцөл | AODE PARTS",
  description:
    "Улаанбаатар хотын баруун/зүүн хүргэлтийн бүс (09:00–16:00), 100% төлбөр баталгаажуулалт, 7 хоногийн солилцооны журам.",
};

export default function DeliveryPage() {
  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">DELIVERY ZONES, PAYMENT & RETURNS</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          ХҮРГЭЛТ, ТӨЛБӨР БА БУЦААЛТЫН НӨХЦӨЛ
        </h1>
      </div>

      {/* Delivery Zones */}
      <section style={{ marginBottom: 42 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <Truck size={20} color="var(--accent)" />
          <h2 style={{ fontSize: 26 }}>1. Хүргэлтийн бүс ба нөхцөл</h2>
        </div>
        <p style={{ margin: "0 0 18px", fontSize: 14, color: "var(--steel)" }}>
          {catalog.shop.deliveryRule}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: 16,
          }}
        >
          {DELIVERY_ZONES.map((z) => (
            <div
              key={z.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--graphite)",
                padding: 20,
                display: "grid",
                gap: 8,
              }}
            >
              <strong style={{ fontSize: 16 }}>{z.title}</strong>
              <div style={{ fontSize: 12.5, color: "var(--accent)", fontWeight: 700 }}>
                Цагийн хуваарь: {z.window}
              </div>
              <div style={{ fontSize: 13, color: "var(--graphite)" }}>
                <strong>Хамрах хүрээ:</strong> {z.areas}
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", lineHeight: 1.6 }}>
                {z.notes}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Policy */}
      <section
        id="payment"
        style={{
          marginBottom: 42,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          padding: 26,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <CreditCard size={20} color="var(--accent)" />
          <h2 style={{ fontSize: 24 }}>2. Төлбөрийн нөхцөл</h2>
        </div>
        <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--steel)", lineHeight: 1.7 }}>
          {catalog.shop.paymentRule}
        </p>
        {catalog.shop.bankAccount && (
          <div style={{ padding: 14, background: "var(--surface-subtle)", border: "1px solid var(--border)", fontSize: 13.5 }}>
            <strong>Дансны мэдээлэл:</strong>{" "}
            <span className="font-mono">{catalog.shop.bankAccount.accountNumber}</span> —{" "}
            {catalog.shop.bankAccount.accountName} (Байгууллага болон хувь хүний eBarimt
            баримттай).
          </div>
        )}
      </section>

      {/* 7-day Return / Exchange Policy */}
      <section
        id="returns"
        style={{
          marginBottom: 42,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          padding: 26,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <RotateCcw size={20} color="var(--accent)" />
          <h2 style={{ fontSize: 24 }}>3. Буцаалт ба 7 хоногийн солилцоо</h2>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: "var(--steel)", lineHeight: 1.7 }}>
          {catalog.shop.termsOfService}
        </p>
      </section>

      {/* Order Status Workflow */}
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <CheckCircle2 size={20} color="var(--accent)" />
          <h2 style={{ fontSize: 24 }}>4. Захиалгын төлөвийн шатлал</h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 12,
          }}
        >
          {Object.values(ORDER_STATUSES).map((s) => (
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
              <span
                style={{
                  background: s.badgeBg,
                  color: s.badgeText,
                  padding: "3px 9px",
                  fontSize: 11.5,
                  fontWeight: 700,
                  justifySelf: "start",
                }}
              >
                {s.label}
              </span>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--steel)" }}>{s.description}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <Link href="/products" className="btn btn-primary">
            Сэлбэгийн каталог руу очих →
          </Link>
        </div>
      </section>
    </div>
  );
}
