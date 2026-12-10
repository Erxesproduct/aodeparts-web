"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Wrench } from "lucide-react";
import {
  getAllProducts,
  getCategoryDescendantIds,
  getRootCategories,
  getVerifiedBrands,
  getVerifiedMachineModels,
} from "@/lib/catalog";

const SAMPLE_OEMS = [
  { label: "HOWO 336", query: "HOWO 336" },
  { label: "T7H", query: "T7H" },
  { label: "WG9719720001", query: "WG9719720001" },
  { label: "JX0818A", query: "JX0818A" },
  { label: "K2841PU", query: "K2841PU" },
  { label: "WEICHAI", query: "WEICHAI" },
];

export function SmartPartFinder() {
  const router = useRouter();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [query, setQuery] = useState("");

  const brands = getVerifiedBrands();
  const allModels = getVerifiedMachineModels();
  const rootCategories = getRootCategories();

  const filteredModels = useMemo(() => {
    if (!brand) return allModels;
    const b = brand.toUpperCase();
    return allModels.filter((m) => {
      if (b === "HOWO" || b === "SINOTRUK") return m.brandGroup.includes("SINOTRUK") || m.brandGroup.includes("HOWO");
      return m.brandGroup.toUpperCase().includes(b);
    });
  }, [brand, allModels]);

  const matchCount = useMemo(() => {
    const allowedCats = categoryId ? new Set(getCategoryDescendantIds(Number(categoryId))) : null;
    const q = query.trim().toLowerCase();
    return getAllProducts().filter((p) => {
      if (brand && p.brand !== brand) return false;
      if (model && !p.machineModels.includes(model)) return false;
      if (allowedCats && !allowedCats.has(p.categoryId) && !p.categoryIds.some((id) => allowedCats.has(id))) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.sku || ""} ${p.brand || ""} ${p.machineModels.join(" ")} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).length;
  }, [brand, model, categoryId, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set("brand", brand);
    if (model) params.set("model", model);
    if (categoryId) params.set("category", categoryId);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  };

  return (
    <section
      id="part-finder"
      style={{
        background: "var(--charcoal)",
        color: "#FFFFFF",
        borderTop: "3px solid var(--accent)",
        borderBottom: "1px solid var(--border-dark)",
      }}
      className="tech-grid-dark"
    >
      <div className="container" style={{ paddingTop: 28, paddingBottom: 28 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <span className="eyebrow">SMART PART FINDER · ТЕХНИКИЙН СЭЛБЭГ ХАЙГЧ</span>
            <h2 style={{ fontSize: "clamp(20px, 2.5vw, 28px)", color: "#FFFFFF", marginTop: 4 }}>
              МАШИНЫ ЗАГВАР, АНГИЛАЛ ЭСВЭЛ OEM ДУГААРААР ШУУД ХАЙХ
            </h2>
          </div>
          <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.75)" }}>
            Тохирох илэрц:{" "}
            <strong style={{ color: "var(--accent)", fontSize: 15 }}>
              {matchCount.toLocaleString("en-US")}
            </strong>{" "}
            сэлбэг
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="finder-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1.5fr auto",
            gap: 10,
          }}
        >
          <div>
            <label
              htmlFor="finder-brand"
              style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.65)", marginBottom: 5 }}
            >
              1. МАШИНЫ БРЭНД
            </label>
            <select
              id="finder-brand"
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                setModel("");
              }}
              style={{
                width: "100%",
                height: 44,
                padding: "0 12px",
                background: "#111418",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.22)",
                fontSize: 13,
              }}
            >
              <option value="">Бүх брэнд</option>
              {brands.map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} ({b.count})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-model"
              style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.65)", marginBottom: 5 }}
            >
              2. МАШИНЫ ЗАГВАР
            </label>
            <select
              id="finder-model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              style={{
                width: "100%",
                height: 44,
                padding: "0 12px",
                background: "#111418",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.22)",
                fontSize: 13,
              }}
            >
              <option value="">Бүх загвар</option>
              {filteredModels.map((m) => (
                <option key={m.name} value={m.name}>
                  {m.name} ({m.count})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-cat"
              style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.65)", marginBottom: 5 }}
            >
              3. СЭЛБЭГИЙН АНГИЛАЛ
            </label>
            <select
              id="finder-cat"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              style={{
                width: "100%",
                height: 44,
                padding: "0 12px",
                background: "#111418",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.22)",
                fontSize: 13,
              }}
            >
              <option value="">Бүх ангилал</option>
              {rootCategories.map((cat) => (
                <option key={cat.id} value={String(cat.id)}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-q"
              style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.65)", marginBottom: 5 }}
            >
              4. OEM / PART NUMBER ЭСВЭЛ НЭР
            </label>
            <input
              id="finder-q"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ж: WG9719720001, JX0818A, шүүр, нум..."
              style={{
                width: "100%",
                height: 44,
                padding: "0 12px",
                background: "#111418",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.22)",
                fontSize: 13,
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button type="submit" className="btn btn-primary" style={{ width: "100%", height: 44 }}>
              <Search size={15} /> ХАЙХ ({matchCount})
            </button>
          </div>
        </form>

        {/* Quick OEM / Model pills + Parts Inquiry escape hatch */}
        <div
          style={{
            marginTop: 14,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, fontSize: 11.5 }}>
            <span style={{ color: "rgba(255,255,255,0.6)" }}>Жишээ хайлт:</span>
            {SAMPLE_OEMS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => router.push(`/products?q=${encodeURIComponent(s.query)}`)}
                className="font-mono"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.16)",
                  color: "#FFFFFF",
                  fontSize: 11,
                  padding: "3px 9px",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          <Link
            href="/inquiry"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12.5,
              fontWeight: 700,
              color: "var(--accent)",
            }}
          >
            <Wrench size={14} /> Хайсан сэлбэгээ олсонгүй юу? Сэлбэг хайлгаж өгөх →
          </Link>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 980px) {
          .finder-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .finder-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
