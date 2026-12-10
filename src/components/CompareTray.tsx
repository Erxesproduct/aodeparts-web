"use client";

import Link from "next/link";
import { ArrowLeftRight, ShoppingCart, X } from "lucide-react";
import { formatMnt, getCategoryById, getEffectivePricing, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { PartPlaceholder } from "./PartPlaceholder";

export function CompareTray() {
  const {
    compareIds,
    compareOpen,
    setCompareOpen,
    toggleCompare,
    clearCompare,
    addToCart,
  } = useStore();

  const items = compareIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (items.length === 0) return null;

  return (
    <>
      {/* Floating compact bar */}
      <div
        style={{
          position: "fixed",
          right: 14,
          bottom: 74,
          zIndex: 70,
          maxWidth: "calc(100vw - 28px)",
          background: "var(--graphite)",
          color: "#FFFFFF",
          border: "1.5px solid var(--accent)",
          padding: "9px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 14px 32px rgba(17,20,24,0.28)",
        }}
      >
        <ArrowLeftRight size={16} color="var(--accent)" />
        <span style={{ fontSize: 12.5, fontWeight: 700 }}>
          ХАРЬЦУУЛАЛТ ({items.length}/3)
        </span>
        <button
          type="button"
          className="btn btn-primary"
          style={{ minHeight: 32, padding: "0 12px", fontSize: 11 }}
          onClick={() => setCompareOpen(true)}
        >
          Харьцуулах
        </button>
        <button
          type="button"
          onClick={clearCompare}
          aria-label="Цэвэрлэх"
          style={{ border: "none", background: "none", color: "rgba(255,255,255,0.7)", padding: 2 }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Comparison Modal */}
      {compareOpen && (
        <>
          <div className="overlay-backdrop" onClick={() => setCompareOpen(false)} />
          <div
            role="dialog"
            aria-label="Сэлбэг харьцуулах"
            style={{
              position: "fixed",
              inset: "5vh 4vw",
              zIndex: 95,
              background: "#FFFFFF",
              border: "2px solid var(--graphite)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "16px 22px",
                background: "var(--graphite)",
                color: "#FFFFFF",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <span className="eyebrow">TECHNICAL COMPARISON</span>
                <h2 style={{ fontSize: 22, color: "#FFFFFF" }}>Сэлбэгийн техникийн харьцуулалт</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                style={{ color: "#FFFFFF" }}
                onClick={() => setCompareOpen(false)}
                aria-label="Хаах"
              >
                <X size={22} />
              </button>
            </div>

            <div style={{ flex: 1, overflow: "auto", padding: 22 }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: 640,
                  fontSize: 13.5,
                }}
              >
                <thead>
                  <tr>
                    <th style={{ width: 170, textAlign: "left", padding: 12, borderBottom: "2px solid var(--graphite)" }}>
                      Үзүүлэлт
                    </th>
                    {items.map((p) => (
                      <th
                        key={p.id}
                        style={{
                          textAlign: "left",
                          padding: 12,
                          borderBottom: "2px solid var(--graphite)",
                          verticalAlign: "top",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                          <div style={{ width: 96, height: 76, background: "var(--surface-subtle)", border: "1px solid var(--border)", padding: 4 }}>
                            {p.thumbnail ? (
                              <img src={p.thumbnail} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                            ) : (
                              <PartPlaceholder category={p.placeholderCategory} compact />
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleCompare(p.id)}
                            style={{ border: "none", background: "none", color: "var(--muted)" }}
                            aria-label="Хасах"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <Link
                          href={`/products/${p.id}`}
                          onClick={() => setCompareOpen(false)}
                          style={{ display: "block", marginTop: 8, fontWeight: 700, fontSize: 14 }}
                        >
                          {p.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: "Үнэ",
                      render: (p: (typeof items)[number]) => (
                        <strong>{formatMnt(getEffectivePricing(p).currentPrice)}</strong>
                      ),
                    },
                    {
                      label: "OEM / Part No.",
                      render: (p: (typeof items)[number]) => (
                        <span className="font-mono">{p.sku || "—"}</span>
                      ),
                    },
                    {
                      label: "Брэнд",
                      render: (p: (typeof items)[number]) => p.brand || "—",
                    },
                    {
                      label: "Тохирох техник",
                      render: (p: (typeof items)[number]) =>
                        p.machineModels.length > 0 ? p.machineModels.join(", ") : "Каталогийн лавлагаа",
                    },
                    {
                      label: "Ангилал",
                      render: (p: (typeof items)[number]) =>
                        getCategoryById(p.categoryId)?.name || "Сэлбэг",
                    },
                    {
                      label: "Үлдэгдэл",
                      render: (p: (typeof items)[number]) =>
                        p.stock === 0
                          ? "Захиалгаар"
                          : p.stock !== null
                            ? `Бэлэн (${p.stock} ш)`
                            : "Агуулахад бэлэн",
                    },
                    {
                      label: "Үйлдэл",
                      render: (p: (typeof items)[number]) => (
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{ minHeight: 36, padding: "0 14px", fontSize: 11.5 }}
                          onClick={() => addToCart(p, 1)}
                        >
                          <ShoppingCart size={13} /> Сагсанд нэмэх
                        </button>
                      ),
                    },
                  ].map((row) => (
                    <tr key={row.label}>
                      <td
                        style={{
                          padding: "11px 12px",
                          borderBottom: "1px solid var(--border)",
                          fontWeight: 700,
                          color: "var(--steel)",
                          background: "var(--surface-subtle)",
                        }}
                      >
                        {row.label}
                      </td>
                      {items.map((p) => (
                        <td
                          key={p.id}
                          style={{
                            padding: "11px 12px",
                            borderBottom: "1px solid var(--border)",
                          }}
                        >
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </>
  );
}
