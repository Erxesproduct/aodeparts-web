"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Info, Phone, Printer, Truck } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { catalog, formatMnt } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  ORDER_STATUSES,
  evaluateDelivery,
} from "@/lib/order-config";
import type { DeliveryZoneId, SavedOrder } from "@/lib/types";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart, saveOrder } = useStore();
  const [customerType, setCustomerType] = useState<"company" | "individual">("company");
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneId>("ub_west");
  const [paymentMethod, setPaymentMethod] = useState<"qpay" | "bank_transfer">("qpay");
  const [note, setNote] = useState("");
  const [receipt, setReceipt] = useState<SavedOrder | null>(null);

  const deliveryEval = evaluateDelivery(deliveryZone, subtotal);
  const total = subtotal + (deliveryEval.fee ?? 0);

  if (receipt) {
    const statusMeta = ORDER_STATUSES[receipt.status];
    return (
      <div className="container" style={{ paddingTop: 40, paddingBottom: 64, maxWidth: 820 }}>
        <div
          style={{
            background: "var(--surface)",
            border: "2px solid var(--graphite)",
            padding: 30,
            display: "grid",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
            <div>
              <span className="eyebrow">ORDER RECEIPT · ЗАХИАЛГЫН ХУУДАС</span>
              <h1 style={{ fontSize: 30, marginTop: 4 }}>
                Захиалга бүртгэгдлээ — <span className="font-mono">{receipt.orderNumber}</span>
              </h1>
            </div>
            <span
              style={{
                background: statusMeta.badgeBg,
                color: statusMeta.badgeText,
                padding: "6px 12px",
                fontSize: 12,
                fontWeight: 700,
                border: "1px solid currentColor",
              }}
            >
              {statusMeta.label}
            </span>
          </div>

          <div
            style={{
              padding: 14,
              background: "var(--accent-soft)",
              border: "1px solid #FDBA74",
              fontSize: 13,
              color: "#7C2D12",
              display: "flex",
              gap: 10,
            }}
          >
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Төлбөр ба баталгаажуулалт:</strong> {catalog.shop.paymentRule}{" "}
              QPay / PosAPI автомат холболт erxes 3.0 админ тохиргоо хийгдсэний дараа шууд
              ажиллана. Тэр хүртэл захиалгын дугаараар (<strong>{receipt.orderNumber}</strong>)
              доорх дансанд шилжүүлэх эсвэл <strong>{catalog.shop.phone}</strong> утсаар
              баталгаажуулна уу.
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
              padding: 16,
              background: "var(--surface-subtle)",
              border: "1px solid var(--border)",
              fontSize: 13,
            }}
          >
            <div style={{ display: "grid", gap: 5 }}>
              <div className="eyebrow">ЗАХИАЛАГЧ & ИБАРИМТ</div>
              <div><strong>Нэр:</strong> {receipt.customerName} ({receipt.customerType === "company" ? "Байгууллага" : "Хувь хүн"})</div>
              <div><strong>РД (eBarimt):</strong> <span className="font-mono">{receipt.regNo}</span></div>
              <div><strong>Утас:</strong> {receipt.phone}</div>
              {receipt.email && <div><strong>Имэйл:</strong> {receipt.email}</div>}
            </div>
            <div style={{ display: "grid", gap: 5 }}>
              <div className="eyebrow">ХҮРГЭЛТ & ТӨЛБӨР</div>
              <div><strong>Бүс:</strong> {receipt.deliveryLabel}</div>
              <div><strong>Хаяг:</strong> {receipt.address}</div>
              <div><strong>Төлбөр:</strong> {receipt.paymentMethod === "qpay" ? "QPay нэхэмжлэх" : "Банкны шилжүүлэг"}</div>
              {catalog.shop.bankAccount && (
                <div>
                  <strong>Данс:</strong>{" "}
                  <span className="font-mono">{catalog.shop.bankAccount.accountNumber}</span> ({catalog.shop.bankAccount.accountName})
                </div>
              )}
            </div>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--graphite)", textAlign: "left" }}>
                <th style={{ padding: "8px 0" }}>Сэлбэг / OEM</th>
                <th style={{ padding: "8px 0", textAlign: "center" }}>Тоо</th>
                <th style={{ padding: "8px 0", textAlign: "right" }}>Дүн</th>
              </tr>
            </thead>
            <tbody>
              {receipt.items.map((item) => (
                <tr key={`${item.productId}-${item.variantId || "base"}`} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "9px 0" }}>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    {item.sku && <div className="font-mono" style={{ fontSize: 11, color: "var(--muted)" }}>OEM: {item.sku}</div>}
                  </td>
                  <td style={{ padding: "9px 0", textAlign: "center" }}>{item.quantity}</td>
                  <td style={{ padding: "9px 0", textAlign: "right", fontWeight: 600 }}>
                    {formatMnt(item.unitPrice * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: "grid", gap: 6, justifyItems: "end", fontSize: 14 }}>
            <div>Барааны дүн: <strong>{formatMnt(receipt.subtotal)}</strong></div>
            <div>
              Хүргэлт:{" "}
              <strong>
                {receipt.deliveryFee === null ? "Админтай тохиролцоно" : formatMnt(receipt.deliveryFee)}
              </strong>
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, paddingTop: 6, borderTop: "1px solid var(--border)" }}>
              Нийт төлөх: {formatMnt(receipt.total)}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button type="button" onClick={() => window.print()} className="btn btn-dark">
              <Printer size={15} /> Захиалгын хуудас хэвлэх
            </button>
            <a href={`tel:${catalog.shop.phone}`} className="btn btn-primary">
              <Phone size={15} /> Утсаар баталгаажуулах ({catalog.shop.phone})
            </a>
            <Link href="/orders" className="btn btn-outline">
              Миний захиалгууд
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "64px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: 32 }}>Захиалах бүтээгдэхүүн алга байна</h1>
        <Link href="/products" className="btn btn-primary" style={{ marginTop: 18 }}>
          Сэлбэг хайх
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `AODE-${Date.now().toString().slice(-6)}`;
    const newOrder: SavedOrder = {
      orderNumber,
      createdAt: new Date().toISOString(),
      status: "pending_payment",
      customerType,
      customerName: name.trim(),
      regNo: regNo.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address:
        deliveryZone === "pickup_aode_center"
          ? catalog.shop.address
          : address.trim(),
      deliveryZone,
      paymentMethod,
      note: note.trim(),
      items: cart,
      subtotal,
      deliveryFee: deliveryEval.fee,
      deliveryLabel: `${deliveryEval.zone.title} — ${deliveryEval.summaryLabel}`,
      total,
    };
    saveOrder(newOrder);
    clearCart();
    setReceipt(newOrder);
  };

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 56 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 26,
        }}
      >
        <span className="eyebrow">AODE PARTS · CHECKOUT & DELIVERY ZONES</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          Захиалга баталгаажуулах
        </h1>
      </div>

      <div
        className="split-2"
        style={{
          gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.75fr)",
          alignItems: "start",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: 24,
            display: "grid",
            gap: 20,
          }}
        >
          {/* Customer Type for eBarimt */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              1. ЗАХИАЛАГЧИЙН ТӨРӨЛ (EBARIMT)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { id: "company" as const, label: "Байгууллага (B2B / НӨАТ)" },
                { id: "individual" as const, label: "Хувь хүн" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCustomerType(t.id)}
                  style={{
                    padding: "11px 12px",
                    border:
                      customerType === t.id
                        ? "2px solid var(--accent)"
                        : "1px solid var(--border-strong)",
                    background: customerType === t.id ? "var(--accent-soft)" : "#FFFFFF",
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                {customerType === "company" ? "Байгууллагын нэр *" : "Хүлээн авагчийн нэр *"}
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={customerType === "company" ? "ХХК нэр" : "Овог, нэр"}
                style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid var(--border-strong)" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Регистрийн дугаар (eBarimt) *
              </label>
              <input
                required
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                placeholder={customerType === "company" ? "7 оронтой ТТД / РД" : "Регистрийн дугаар"}
                className="font-mono"
                style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid var(--border-strong)" }}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Утасны дугаар *
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="8800-XXXX"
                style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid var(--border-strong)" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Имэйл (иБаримт / нэхэмжлэх авах)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.mn"
                style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid var(--border-strong)" }}
              />
            </div>
          </div>

          {/* 2. Delivery Zones */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              2. ХҮРГЭЛТИЙН БҮС СОНГОХ (09:00 – 16:00)
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {DELIVERY_ZONES.map((z) => {
                const ev = evaluateDelivery(z.id, subtotal);
                const selected = deliveryZone === z.id;
                return (
                  <label
                    key={z.id}
                    style={{
                      display: "grid",
                      gap: 4,
                      padding: 13,
                      border: selected
                        ? "2px solid var(--accent)"
                        : "1px solid var(--border-strong)",
                      background: selected ? "var(--accent-soft)" : "#FFFFFF",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 13.5 }}>
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={selected}
                          onChange={() => setDeliveryZone(z.id)}
                        />
                        {z.title}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: ev.qualifiesFree ? "#047857" : "var(--steel)" }}>
                        {ev.qualifiesFree ? "ҮНЭГҮЙ" : "Тохиролцоно"}
                      </span>
                    </div>
                    <div style={{ paddingLeft: 22, fontSize: 12, color: "var(--steel)" }}>
                      {z.areas} · Цаг: {z.window}
                    </div>
                    <div style={{ paddingLeft: 22, fontSize: 11.5, color: "var(--muted)" }}>
                      {z.notes}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {deliveryZone !== "pickup_aode_center" && (
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Хүргэлтийн дэлгэрэнгүй хаяг *
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Дүүрэг, хороо, байр/бааз, хүлээн авах хүний тэмдэглэл"
                style={{ width: "100%", padding: "9px 12px", border: "1px solid var(--border-strong)" }}
              />
            </div>
          )}

          {/* 3. Payment Method */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              3. ТӨЛБӨРИЙН ХЭЛБЭР (100% УРЬДЧИЛАН ТӨЛЖ БАТАЛГААЖНА)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { id: "qpay" as const, label: "QPay (erxes холболт хүлээгдэж буй)" },
                { id: "bank_transfer" as const, label: "Банкны шилжүүлэг / Нэхэмжлэх" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaymentMethod(p.id)}
                  style={{
                    padding: "11px 12px",
                    border:
                      paymentMethod === p.id
                        ? "2px solid var(--accent)"
                        : "1px solid var(--border-strong)",
                    background: paymentMethod === p.id ? "var(--accent-soft)" : "#FFFFFF",
                    fontWeight: 700,
                    fontSize: 12.5,
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
              Нэмэлт тайлбар
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Машины марк, хүргэлтийн цаг эсвэл тусгай заавар"
              style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid var(--border-strong)" }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ minHeight: 50, fontSize: 13.5 }}>
            <CheckCircle2 size={16} /> Захиалга үүсгэх ба баримт авах ({formatMnt(total)})
          </button>
        </form>

        {/* Order Summary */}
        <aside
          style={{
            background: "var(--surface)",
            border: "2px solid var(--graphite)",
            padding: 22,
            display: "grid",
            gap: 14,
          }}
        >
          <div className="eyebrow">ЗАХИАЛГЫН ДҮН</div>
          <div style={{ display: "grid", gap: 10 }}>
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId || "base"}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: 13,
                  paddingBottom: 8,
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                    {item.sku ? `OEM: ${item.sku} · ` : ""}× {item.quantity}
                  </div>
                </div>
                <strong style={{ flexShrink: 0 }}>
                  {formatMnt(item.unitPrice * item.quantity)}
                </strong>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gap: 7, fontSize: 13.5 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>Барааны дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <span style={{ color: "var(--muted)" }}>Хүргэлт ({deliveryEval.zone.shortLabel})</span>
              <span style={{ textAlign: "right", fontWeight: 600 }}>
                {deliveryEval.fee === 0 ? "Үнэгүй" : deliveryEval.summaryLabel}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 18,
                fontWeight: 700,
                paddingTop: 10,
                borderTop: "2px solid var(--graphite)",
              }}
            >
              <span>Нийт дүн</span>
              <span>{formatMnt(total)}</span>
            </div>
          </div>

          <div
            style={{
              padding: 12,
              background: "var(--surface-subtle)",
              border: "1px solid var(--border)",
              fontSize: 12,
              color: "var(--steel)",
              display: "flex",
              gap: 8,
            }}
          >
            <Truck size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{catalog.shop.paymentRule}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
