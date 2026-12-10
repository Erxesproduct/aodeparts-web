import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { getVerifiedBrands, getVerifiedMachineModels } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Брэндүүд ба албан ёсны дистрибьютер | AODE PARTS",
  description:
    "SINOTRUK, HOWO, XCMG, CIMC, WEICHAI, SHANTUI, ADVANCE — АОДЭ ХХК-ийн хүнд даацын техник ба сэлбэгийн брэндүүд.",
};

export default function BrandsPage() {
  const brands = getVerifiedBrands();
  const models = getVerifiedMachineModels();

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">BRANDS & OFFICIAL DISTRIBUTION</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          БРЭНДҮҮД БА ТЕХНИКИЙН ЗАГВАРУУД
        </h1>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--muted)", maxWidth: 680 }}>
          АОДЭ ХХК нь 2007 оноос БНХАУ-ын SINOTRUK, XCMG, CIMC, Shantui үйлдвэрүүдийн Монгол
          дахь албан ёсны дистрибьютерээр ажиллаж байна.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: 16,
          marginBottom: 48,
        }}
      >
        {brands.map((b) => (
          <Link
            key={b.name}
            href={`/products?brand=${encodeURIComponent(b.name)}`}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: 26 }}>{b.name}</h2>
              <span className="oem-chip">{b.count} сэлбэг</span>
            </div>
            {b.officialDistributor && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#047857",
                }}
              >
                <CheckCircle2 size={14} /> Монгол дахь албан ёсны дистрибьютер
              </div>
            )}
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--steel)", flex: 1 }}>
              {b.tagline}
            </p>
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                color: "var(--accent)",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              Сэлбэгүүдийг үзэх <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>

      <div>
        <span className="eyebrow">VERIFIED MACHINE MODELS IN CATALOG</span>
        <h2 style={{ fontSize: 28, marginTop: 4, marginBottom: 18 }}>
          Каталогт баталгаажсан техникийн загварууд
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {models.map((m) => (
            <Link
              key={m.name}
              href={`/products?model=${encodeURIComponent(m.name)}`}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderLeft: "4px solid var(--accent)",
                padding: 16,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 700 }}>
                  {m.brandGroup}
                </div>
                <strong style={{ fontSize: 16 }}>{m.name}</strong>
              </div>
              <span className="spec-chip">{m.count}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
