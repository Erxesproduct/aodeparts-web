"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { catalog, formatMnt, getAllProducts } from "@/lib/catalog";

/**
 * Internal Admin Image Audit Queue.
 * Displays the "Зураг шинэчлэх шаардлагатай" indicator exclusively for AODE catalog staff
 * (never shown to ordinary shoppers on storefront product cards).
 */
export default function AdminImageAuditPage() {
  const [filter, setFilter] = useState<"missing" | "recovered" | "all">("missing");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getAllProducts().filter((p) => {
      if (filter === "missing" && !p.imageNeedsVerification) return false;
      if (filter === "recovered" && p.imageStatus !== "recovered_aode_mn_oem") return false;
      if (q) {
        const hay = `${p.id} ${p.name} ${p.sku || ""} ${p.brand || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filter, query]);

  const summary = catalog.imageAuditSummary;

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 24,
        }}
      >
        <span className="eyebrow">INTERNAL CATALOG ADMIN · IMAGE AUDIT</span>
        <h1 style={{ fontSize: "clamp(26px, 3.4vw, 38px)", marginTop: 4 }}>
          Бүтээгдэхүүний зургийн аудит ба сэргээлтийн бүртгэл
        </h1>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 14,
          marginBottom: 24,
        }}
      >
        {[
          { label: "Нийт бүтээгдэхүүн", value: summary.totalProducts },
          { label: "Баталгаажсан эх зураг (Zochil)", value: summary.verifiedOriginalImages },
          { label: "OEM кодоор сэргээсэн (aode.mn)", value: summary.recoveredExactOemImages },
          { label: "Зураг шинэчлэх шаардлагатай", value: summary.missingNeedsVerification },
        ].map((card) => (
          <div
            key={card.label}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: 18,
            }}
          >
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{card.label}</div>
            <div className="font-display" style={{ fontSize: 30, marginTop: 4 }}>
              {card.value.toLocaleString("en-US")}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
        {[
          { id: "missing" as const, label: `Зураг шинэчлэх шаардлагатай (${summary.missingNeedsVerification})` },
          { id: "recovered" as const, label: `Сэргээсэн OEM зураг (${summary.recoveredExactOemImages})` },
          { id: "all" as const, label: `Бүгд (${summary.totalProducts})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={filter === tab.id ? "btn btn-primary" : "btn btn-outline"}
            style={{ minHeight: 38, padding: "0 14px", fontSize: 11.5 }}
          >
            {tab.label}
          </button>
        ))}

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ID, OEM дугаар эсвэл нэрээр шүүх..."
          style={{
            marginLeft: "auto",
            minWidth: 240,
            padding: "8px 12px",
            border: "1px solid var(--border-strong)",
            background: "#FFFFFF",
          }}
        />
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "var(--surface-subtle)", borderBottom: "2px solid var(--graphite)", textAlign: "left" }}>
              <th style={{ padding: 10 }}>ID</th>
              <th style={{ padding: 10 }}>OEM / SKU</th>
              <th style={{ padding: 10 }}>Бүтээгдэхүүний нэр</th>
              <th style={{ padding: 10 }}>Брэнд / Загвар</th>
              <th style={{ padding: 10 }}>Үнэ</th>
              <th style={{ padding: 10 }}>Зургийн төлөв</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 100).map((p) => (
              <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="font-mono" style={{ padding: 10 }}>{p.id}</td>
                <td className="font-mono" style={{ padding: 10 }}>{p.sku || "—"}</td>
                <td style={{ padding: 10 }}>
                  <Link href={`/products/${p.id}`} style={{ fontWeight: 600, textDecoration: "underline" }}>
                    {p.name}
                  </Link>
                </td>
                <td style={{ padding: 10 }}>
                  {p.brand || "—"} {p.machineModels.length > 0 ? `· ${p.machineModels.join(", ")}` : ""}
                </td>
                <td style={{ padding: 10 }}>{formatMnt(p.price)}</td>
                <td style={{ padding: 10 }}>
                  {p.imageNeedsVerification ? (
                    <span
                      style={{
                        background: "#FEF2F2",
                        color: "#B91C1C",
                        border: "1px solid #FECACA",
                        padding: "3px 8px",
                        fontSize: 11.5,
                        fontWeight: 700,
                      }}
                    >
                      Зураг шинэчлэх шаардлагатай
                    </span>
                  ) : p.imageStatus === "recovered_aode_mn_oem" ? (
                    <span
                      style={{
                        background: "#ECFDF5",
                        color: "#047857",
                        border: "1px solid #A7F3D0",
                        padding: "3px 8px",
                        fontSize: 11.5,
                        fontWeight: 700,
                      }}
                    >
                      Сэргээсэн (Exact OEM · aode.mn)
                    </span>
                  ) : (
                    <span style={{ color: "var(--muted)", fontSize: 12 }}>Баталгаажсан</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > 100 && (
        <p style={{ marginTop: 12, fontSize: 12.5, color: "var(--muted)" }}>
          Нийт {rows.length} мөрөөс эхний 100-г харуулж байна. Бүрэн 1,483 мөр жагсаалт{" "}
          <code>data/image-audit.json</code> файлд хадгалагдсан.
        </p>
      )}
    </div>
  );
}
