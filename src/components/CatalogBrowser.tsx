"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, Wrench, X } from "lucide-react";
import {
  getAllProducts,
  getCategoryById,
  getCategoryDescendantIds,
  getCategoryProductCount,
  getDistinctOilGrades,
  getDistinctTireSizes,
  getEffectivePricing,
  getRootCategories,
  getVerifiedBrands,
  getVerifiedMachineModels,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 24;

export function CatalogBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [categoryId, setCategoryId] = useState<number | null>(
    searchParams.get("category") ? Number(searchParams.get("category")) : null
  );
  const [brand, setBrand] = useState<string>(searchParams.get("brand") || "");
  const [model, setModel] = useState<string>(searchParams.get("model") || "");
  const [tireSize, setTireSize] = useState<string>(searchParams.get("size") || "");
  const [oilGrade, setOilGrade] = useState<string>(searchParams.get("grade") || "");
  const [saleOnly, setSaleOnly] = useState(searchParams.get("sale") === "1");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState(searchParams.get("sort") || "featured");
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const searchKey = searchParams.toString();
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);

  if (prevSearchKey !== searchKey) {
    setPrevSearchKey(searchKey);
    setCategoryId(searchParams.get("category") ? Number(searchParams.get("category")) : null);
    setBrand(searchParams.get("brand") || "");
    setModel(searchParams.get("model") || "");
    setTireSize(searchParams.get("size") || "");
    setOilGrade(searchParams.get("grade") || "");
    setSaleOnly(searchParams.get("sale") === "1");
    setSort(searchParams.get("sort") || "featured");
    setQuery(searchParams.get("q") || "");
    setVisibleCount(PAGE_SIZE);
  }

  const rootCategories = getRootCategories();
  const brands = getVerifiedBrands();
  const machineModels = getVerifiedMachineModels();
  const tireSizes = getDistinctTireSizes();
  const oilGrades = getDistinctOilGrades();

  const filtered = useMemo(() => {
    const allowedCatIds = categoryId
      ? new Set(getCategoryDescendantIds(categoryId))
      : null;
    const q = query.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;

    const list = getAllProducts().filter((p) => {
      if (
        allowedCatIds &&
        !allowedCatIds.has(p.categoryId) &&
        !p.categoryIds.some((id) => allowedCatIds.has(id))
      ) {
        return false;
      }
      if (brand && p.brand !== brand) return false;
      if (model && !p.machineModels.includes(model)) return false;
      if (tireSize && p.tireSize !== tireSize) return false;
      if (oilGrade && p.oilGrade !== oilGrade) return false;
      if (inStockOnly && p.stock === 0) return false;

      const pricing = getEffectivePricing(p);
      if (saleOnly && !pricing.isOnSale) return false;
      if (min !== null && (pricing.currentPrice === null || pricing.currentPrice < min)) {
        return false;
      }
      if (max !== null && (pricing.currentPrice === null || pricing.currentPrice > max)) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.sku || ""} ${p.brand || ""} ${p.machineModels.join(" ")} ${p.tireSize || ""} ${p.oilGrade || ""} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = getEffectivePricing(a);
      const pb = getEffectivePricing(b);

      if (sort === "price_asc") {
        return (pa.currentPrice ?? Number.MAX_SAFE_INTEGER) - (pb.currentPrice ?? Number.MAX_SAFE_INTEGER);
      }
      if (sort === "price_desc") {
        return (pb.currentPrice ?? 0) - (pa.currentPrice ?? 0);
      }
      if (sort === "discount") {
        if (pb.discountPercent !== pa.discountPercent) {
          return pb.discountPercent - pa.discountPercent;
        }
      }
      if (sort === "newest") {
        const imgDiff = Number(Boolean(b.thumbnail)) - Number(Boolean(a.thumbnail));
        if (imgDiff !== 0) return imgDiff;
        return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
      }

      // Default "featured": real photos first, then featured, then newest
      const imgDiff = Number(Boolean(b.thumbnail)) - Number(Boolean(a.thumbnail));
      if (imgDiff !== 0) return imgDiff;
      const featDiff = Number(b.featured) - Number(a.featured);
      if (featDiff !== 0) return featDiff;
      return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
    });
  }, [
    categoryId,
    brand,
    model,
    tireSize,
    oilGrade,
    saleOnly,
    inStockOnly,
    sort,
    query,
    minPrice,
    maxPrice,
  ]);

  const activeCategory = categoryId ? getCategoryById(categoryId) : null;
  const hasFilters = Boolean(
    categoryId ||
      brand ||
      model ||
      tireSize ||
      oilGrade ||
      saleOnly ||
      inStockOnly ||
      query.trim() ||
      minPrice ||
      maxPrice
  );

  const clearAll = () => {
    setCategoryId(null);
    setBrand("");
    setModel("");
    setTireSize("");
    setOilGrade("");
    setSaleOnly(false);
    setInStockOnly(false);
    setQuery("");
    setMinPrice("");
    setMaxPrice("");
    setVisibleCount(PAGE_SIZE);
    router.replace("/products", { scroll: false });
  };

  const sidebar = (
    <div style={{ display: "grid", gap: 20 }}>
      <div>
        <div className="eyebrow" style={{ marginBottom: 7 }}>
          OEM / НЭРЭЭР ХАЙХ
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="WG9719720001, HOWO 336..."
          style={{
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
            padding: "9px 11px",
            border: "1px solid var(--border-strong)",
            background: "var(--surface)",
            fontSize: 13,
          }}
        />
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={(e) => setSaleOnly(e.target.checked)}
          />
          Хямдралтай / Багц
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          Агуулахад бэлэн
        </label>
      </div>

      <div>
        <div className="eyebrow" style={{ marginBottom: 7 }}>
          МАШИНЫ ЗАГВАР
        </div>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          style={{
            width: "100%",
            padding: "9px 10px",
            border: "1px solid var(--border-strong)",
            background: "var(--surface)",
            fontSize: 13,
          }}
        >
          <option value="">Бүх загвар</option>
          {machineModels.map((m) => (
            <option key={m.name} value={m.name}>
              {m.name} ({m.count})
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="eyebrow" style={{ marginBottom: 7 }}>
          БРЭНД
        </div>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          style={{
            width: "100%",
            padding: "9px 10px",
            border: "1px solid var(--border-strong)",
            background: "var(--surface)",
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
        <div className="eyebrow" style={{ marginBottom: 7 }}>
          АНГИЛАЛ
        </div>
        <div style={{ display: "grid", gap: 4 }}>
          <button
            type="button"
            onClick={() => setCategoryId(null)}
            style={{
              textAlign: "left",
              background: "none",
              border: "none",
              padding: "3px 0",
              fontSize: 13.5,
              fontWeight: categoryId === null ? 700 : 500,
              color: categoryId === null ? "var(--accent)" : "var(--graphite)",
            }}
          >
            Бүх ангилал
          </button>
          {rootCategories.map((cat) => (
            <div key={cat.id} style={{ display: "grid", gap: 2 }}>
              <button
                type="button"
                onClick={() => setCategoryId(cat.id)}
                style={{
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  padding: "3px 0",
                  fontSize: 13,
                  fontWeight: categoryId === cat.id ? 700 : 600,
                  color: categoryId === cat.id ? "var(--accent)" : "var(--graphite)",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>{cat.name}</span>
                <span style={{ color: "var(--muted)", fontWeight: 400, fontSize: 11.5 }}>
                  {getCategoryProductCount(cat.id)}
                </span>
              </button>
              {cat.children.length > 0 && (
                <div style={{ paddingLeft: 12, display: "grid", gap: 2 }}>
                  {cat.children.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setCategoryId(sub.id)}
                      style={{
                        textAlign: "left",
                        background: "none",
                        border: "none",
                        padding: "2px 0",
                        fontSize: 12.5,
                        fontWeight: categoryId === sub.id ? 700 : 400,
                        color: categoryId === sub.id ? "var(--accent)" : "var(--muted)",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>{sub.name}</span>
                      <span style={{ fontSize: 11 }}>{getCategoryProductCount(sub.id)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {tireSizes.length > 0 && (
        <div>
          <div className="eyebrow" style={{ marginBottom: 7 }}>
            ДУГУЙН ХЭМЖЭЭ
          </div>
          <select
            value={tireSize}
            onChange={(e) => setTireSize(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 10px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              fontSize: 13,
            }}
          >
            <option value="">Бүх хэмжээ</option>
            {tireSizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      )}

      {oilGrades.length > 0 && (
        <div>
          <div className="eyebrow" style={{ marginBottom: 7 }}>
            ТОСНЫ МАРК
          </div>
          <select
            value={oilGrade}
            onChange={(e) => setOilGrade(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 10px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              fontSize: 13,
            }}
          >
            <option value="">Бүх марк</option>
            {oilGrades.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <div className="eyebrow" style={{ marginBottom: 7 }}>
          ҮНИЙН ХЯЗГААР (₮)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <input
            type="number"
            min={0}
            placeholder="Доод"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            style={{
              width: "100%",
              minWidth: 0,
              padding: "8px 9px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              fontSize: 12.5,
            }}
          />
          <input
            type="number"
            min={0}
            placeholder="Дээд"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={{
              width: "100%",
              minWidth: 0,
              padding: "8px 9px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              fontSize: 12.5,
            }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 22,
        }}
      >
        <div>
          <span className="eyebrow">AODE PARTS · INDUSTRIAL CATALOG</span>
          <h1 style={{ fontSize: "clamp(26px, 3.6vw, 42px)", marginTop: 4 }}>
            {activeCategory
              ? activeCategory.name
              : model || brand || (query ? `Хайлт: “${query}”` : "Бүх сэлбэг хэрэгсэл")}
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--muted)" }}>
            Нийт <strong>{filtered.length.toLocaleString("en-US")}</strong> бүтээгдэхүүн олдлоо
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button
            type="button"
            className="btn btn-outline mobile-filter-trigger"
            style={{ minHeight: 40, padding: "0 14px" }}
            onClick={() => setMobileFilterOpen(true)}
          >
            <SlidersHorizontal size={15} /> Шүүлтүүр
          </button>
          <select
            aria-label="Эрэмбэлэх"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              minHeight: 40,
              padding: "0 12px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              fontSize: 13,
            }}
          >
            <option value="featured">Онцлох ба зурагтай</option>
            <option value="newest">Шинэ нь эхэндээ</option>
            <option value="price_asc">Үнэ өсөхөөр</option>
            <option value="price_desc">Үнэ буурахаар</option>
            <option value="discount">Хямдралтай</option>
          </select>
        </div>
      </div>

      {hasFilters && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
          {activeCategory && <span className="spec-chip">Ангилал: {activeCategory.name}</span>}
          {brand && <span className="spec-chip">Брэнд: {brand}</span>}
          {model && <span className="spec-chip">Загвар: {model}</span>}
          {query && <span className="spec-chip">Хайлт: {query}</span>}
          <button
            type="button"
            onClick={clearAll}
            style={{
              background: "var(--graphite)",
              color: "#FFFFFF",
              border: "none",
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <X size={13} /> Бүх шүүлтүүр цэвэрлэх
          </button>
        </div>
      )}

      <div
        className="catalog-grid-layout"
        style={{
          display: "grid",
          gridTemplateColumns: "260px minmax(0, 1fr)",
          gap: 24,
          alignItems: "start",
        }}
      >
        <aside
          className="catalog-sidebar"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: 18,
          }}
        >
          {sidebar}
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div
              style={{
                padding: "52px 24px",
                textAlign: "center",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                display: "grid",
                gap: 14,
                justifyItems: "center",
              }}
            >
              <h2 style={{ fontSize: 24 }}>Сонгосон шүүлтүүрт тохирох сэлбэг олдсонгүй</h2>
              <p style={{ margin: 0, maxWidth: 460, fontSize: 13.5, color: "var(--muted)" }}>
                Манай агуулах нийт 6,000 нэр төрлийн сэлбэгийн нөөцтэй. Онлайн каталогт хараахан
                ороогүй OEM сэлбэгийг инженерээрээ шууд хайлгаж авч болно.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="/inquiry" className="btn btn-primary">
                  <Wrench size={15} /> Сэлбэг хайлгаж өгөх
                </Link>
                <button type="button" className="btn btn-outline" onClick={clearAll}>
                  Шүүлтүүр цэвэрлэх
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {filtered.slice(0, visibleCount).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div style={{ textAlign: "center", marginTop: 32 }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Цааш үзэх ({filtered.length - visibleCount} сэлбэг үлдсэн)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <>
          <div className="overlay-backdrop" onClick={() => setMobileFilterOpen(false)} />
          <aside className="drawer-panel drawer-panel-left">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                background: "var(--graphite)",
                color: "#FFFFFF",
              }}
            >
              <strong className="font-display" style={{ fontSize: 18 }}>
                ТЕХНИКИЙН ШҮҮЛТҮҮР
              </strong>
              <button
                type="button"
                className="icon-btn"
                style={{ color: "#FFFFFF" }}
                onClick={() => setMobileFilterOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>{sidebar}</div>
            <div style={{ padding: 16, borderTop: "1px solid var(--border)" }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => setMobileFilterOpen(false)}
              >
                {filtered.length} сэлбэг харах
              </button>
            </div>
          </aside>
        </>
      )}

      <style jsx>{`
        .mobile-filter-trigger {
          display: none;
        }
        @media (max-width: 960px) {
          .catalog-grid-layout {
            grid-template-columns: 1fr !important;
          }
          .catalog-sidebar {
            display: none;
          }
          .mobile-filter-trigger {
            display: inline-flex;
          }
        }
      `}</style>
    </div>
  );
}
