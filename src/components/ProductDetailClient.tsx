"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  Check,
  Copy,
  Heart,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  ZoomIn,
} from "lucide-react";
import type { Product, ProductVariant } from "@/lib/types";
import {
  catalog,
  formatMnt,
  getCategoryById,
  getEffectivePricing,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { PartPlaceholder } from "./PartPlaceholder";

type DetailTab = "info" | "specs" | "compatibility" | "oem" | "delivery";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useStore();
  const [selectedImage, setSelectedImage] = useState(
    product.images[0] || product.thumbnail || ""
  );
  const [zoomed, setZoomed] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants.length > 0 ? product.variants[0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>("info");
  const [copiedSku, setCopiedSku] = useState(false);

  const pricing = getEffectivePricing(selectedVariant ?? product);
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);
  const cat = getCategoryById(product.categoryId);
  const activeSku = selectedVariant?.sku || product.sku;

  const copySku = async () => {
    if (!activeSku) return;
    try {
      await navigator.clipboard.writeText(activeSku);
      setCopiedSku(true);
      setTimeout(() => setCopiedSku(false), 1800);
    } catch {}
  };

  return (
    <div style={{ display: "grid", gap: 36 }}>
      {/* TOP SPLIT: GALLERY + TECHNICAL PURCHASE BOX */}
      <div
        className="pdp-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
          gap: 36,
          alignItems: "start",
        }}
      >
        {/* LEFT: Image Gallery */}
        <div style={{ display: "grid", gap: 12 }}>
          <div
            onClick={() => selectedImage && setZoomed((z) => !z)}
            style={{
              position: "relative",
              aspectRatio: "4 / 3.4",
              background: "#FFFFFF",
              border: "1px solid var(--border)",
              padding: selectedImage ? 20 : 0,
              overflow: "hidden",
              cursor: selectedImage ? (zoomed ? "zoom-out" : "zoom-in") : "default",
            }}
          >
            {selectedImage ? (
              <>
                <img
                  src={selectedImage}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    transform: zoomed ? "scale(1.65)" : "scale(1)",
                    transition: "transform 0.28s ease",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 10,
                    right: 10,
                    background: "rgba(17,20,24,0.85)",
                    color: "#FFFFFF",
                    padding: "5px 10px",
                    fontSize: 11,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <ZoomIn size={13} /> {zoomed ? "Жижигрүүлэх" : "Томруулах"}
                </span>
              </>
            ) : (
              <PartPlaceholder category={product.placeholderCategory} sku={activeSku} />
            )}
          </div>

          {product.images.length > 1 && (
            <div style={{ display: "flex", gap: 10, overflowX: "auto" }}>
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => {
                    setSelectedImage(img);
                    setZoomed(false);
                  }}
                  style={{
                    width: 78,
                    height: 78,
                    background: "#FFFFFF",
                    padding: 6,
                    border:
                      selectedImage === img
                        ? "2px solid var(--accent)"
                        : "1px solid var(--border)",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Technical Purchase Panel */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: 26,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            {product.brand && (
              <span
                style={{
                  background: "var(--graphite)",
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  padding: "3px 9px",
                }}
              >
                {product.brand}
              </span>
            )}
            {activeSku && (
              <button
                type="button"
                onClick={copySku}
                className="font-mono"
                title="OEM дугаар хуулах"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  background: "var(--surface-subtle)",
                  border: "1px solid var(--border-strong)",
                  padding: "3px 9px",
                  color: "var(--graphite)",
                }}
              >
                OEM: {activeSku}
                {copiedSku ? <Check size={12} color="#15803D" /> : <Copy size={12} />}
              </button>
            )}
            {cat && <span className="spec-chip">{cat.name}</span>}
          </div>

          <h1 style={{ fontSize: "clamp(22px, 2.8vw, 34px)", lineHeight: 1.16 }}>
            {product.name}
          </h1>

          {product.machineModels.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>
                Тохирох техник:
              </span>
              {product.machineModels.map((m) => (
                <Link
                  key={m}
                  href={`/products?model=${encodeURIComponent(m)}`}
                  className="spec-chip"
                  style={{ fontWeight: 700, color: "var(--graphite)" }}
                >
                  {m}
                </Link>
              ))}
            </div>
          )}

          {/* Price block */}
          <div
            style={{
              padding: "14px 16px",
              background: "var(--surface-subtle)",
              borderLeft: "3px solid var(--accent)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <strong style={{ fontSize: 30, lineHeight: 1 }}>
                {formatMnt(pricing.currentPrice)}
              </strong>
              {pricing.originalPrice !== null && (
                <span style={{ fontSize: 16, color: "var(--muted)", textDecoration: "line-through" }}>
                  {formatMnt(pricing.originalPrice)}
                </span>
              )}
              {pricing.isOnSale && (
                <span
                  style={{
                    background: "var(--accent)",
                    color: "#FFFFFF",
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: "2px 8px",
                  }}
                >
                  -{pricing.discountPercent}%
                </span>
              )}
            </div>

            <span
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                color: product.stock === 0 ? "var(--muted)" : "#15803D",
              }}
            >
              {product.stock === 0
                ? "Захиалгаар нийлүүлнэ"
                : product.stock !== null && product.stock > 0
                  ? `Агуулахад бэлэн (${product.stock} ш)`
                  : "Агуулахад бэлэн"}
            </span>
          </div>

          {product.variants.length > 0 && (
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                СОНГОЛТ
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setSelectedVariant(v);
                      if (v.image) setSelectedImage(v.image);
                    }}
                    style={{
                      padding: "8px 14px",
                      border:
                        selectedVariant?.id === v.id
                          ? "2px solid var(--accent)"
                          : "1px solid var(--border-strong)",
                      background: "#FFFFFF",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {v.options.map((o) => o.value).join(" / ") || `Сонголт #${v.id}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Compare + Wishlist */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <div
              style={{
                display: "inline-flex",
                border: "1px solid var(--border-strong)",
                background: "#FFFFFF",
              }}
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{ width: 42, height: 46, border: "none", background: "none" }}
                aria-label="Тоо хасах"
              >
                <Minus size={15} />
              </button>
              <span style={{ minWidth: 38, display: "grid", placeItems: "center", fontWeight: 700 }}>
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                style={{ width: 42, height: 46, border: "none", background: "none" }}
                aria-label="Тоо нэмэх"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1, minWidth: 180, minHeight: 46 }}
              onClick={() => addToCart(product, quantity, selectedVariant)}
            >
              <ShoppingCart size={16} /> Сагсанд нэмэх
            </button>

            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: "0 13px", minHeight: 46 }}
              onClick={() => toggleCompare(product.id)}
              title="Харьцуулах"
              aria-label="Харьцуулах"
            >
              <ArrowLeftRight size={17} color={compared ? "var(--accent)" : "currentColor"} />
            </button>

            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: "0 13px", minHeight: 46 }}
              onClick={() => toggleWishlist(product.id)}
              title="Хадгалах"
              aria-label="Хадгалах"
            >
              <Heart size={17} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href={`tel:${catalog.shop.phone}`} className="btn btn-dark" style={{ flex: 1 }}>
              <Phone size={15} /> Инженертэй холбогдох ({catalog.shop.phone})
            </a>
            <Link href="/inquiry" className="btn btn-outline">
              Тохирох эсэх лавлах
            </Link>
          </div>

          {/* Delivery & 7-day Exchange highlights */}
          <div style={{ display: "grid", gap: 8, paddingTop: 8, borderTop: "1px solid var(--border)", fontSize: 12.5 }}>
            <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
              <Truck size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Хүргэлт (09:00–16:00):</strong> {catalog.shop.deliveryOptionDescription}
              </span>
            </div>
            <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
              <ShieldCheck size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Буцаалт / Солилцоо:</strong> 7 хоногийн дотор АОДЭ Центрт авч ирж солиулах
                боломжтой (Утас: 70004411-1, 88922639).
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 TECHNICAL TABS */}
      <section style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div
          role="tablist"
          style={{
            display: "flex",
            flexWrap: "wrap",
            borderBottom: "2px solid var(--graphite)",
            background: "var(--surface-subtle)",
          }}
        >
          {(
            [
              { id: "info", label: "Бүтээгдэхүүний мэдээлэл" },
              { id: "specs", label: "Техникийн үзүүлэлт" },
              { id: "compatibility", label: "Тохирох техник" },
              { id: "oem", label: "Сэлбэгийн дугаар" },
              { id: "delivery", label: "Хүргэлт, буцаалт" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "14px 20px",
                  border: "none",
                  background: active ? "var(--graphite)" : "transparent",
                  color: active ? "#FFFFFF" : "var(--graphite)",
                  fontSize: 12.5,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div style={{ padding: 26 }}>
          {activeTab === "info" && (
            <div style={{ maxWidth: 820, fontSize: 14, lineHeight: 1.75 }}>
              {product.description ? (
                <div style={{ whiteSpace: "pre-line" }}>{product.description}</div>
              ) : (
                <p style={{ margin: 0, color: "var(--steel)" }}>
                  <strong>{product.name}</strong> — АОДЭ ХХК-ийн сэлбэгийн каталогт бүртгэлтэй
                  бүтээгдэхүүн.
                  {activeSku ? ` Үйлдвэрийн OEM / сэлбэгийн код: ${activeSku}.` : ""} Нэмэлт
                  техникийн тодруулга авах бол <strong>{catalog.shop.phone}</strong> утсаар
                  холбогдоно уу.
                </p>
              )}
            </div>
          )}

          {activeTab === "specs" && (
            <dl
              style={{
                margin: 0,
                display: "grid",
                gridTemplateColumns: "minmax(150px, 220px) 1fr",
                rowGap: 10,
                columnGap: 16,
                fontSize: 13.5,
                maxWidth: 720,
              }}
            >
              <dt style={{ color: "var(--muted)" }}>Каталогийн ID</dt>
              <dd className="font-mono" style={{ margin: 0 }}>#{product.id}</dd>

              {cat && (
                <>
                  <dt style={{ color: "var(--muted)" }}>Ангилал</dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{cat.name}</dd>
                </>
              )}

              {product.brand && (
                <>
                  <dt style={{ color: "var(--muted)" }}>Брэнд</dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{product.brand}</dd>
                </>
              )}

              {product.tireSize && (
                <>
                  <dt style={{ color: "var(--muted)" }}>Дугуйн хэмжээ</dt>
                  <dd className="font-mono" style={{ margin: 0, fontWeight: 600 }}>{product.tireSize}</dd>
                </>
              )}

              {product.oilGrade && (
                <>
                  <dt style={{ color: "var(--muted)" }}>Тосны зуурамтгай / марк</dt>
                  <dd className="font-mono" style={{ margin: 0, fontWeight: 600 }}>{product.oilGrade}</dd>
                </>
              )}

              {product.volume && (
                <>
                  <dt style={{ color: "var(--muted)" }}>Савлагаа / Хэмжээ</dt>
                  <dd className="font-mono" style={{ margin: 0, fontWeight: 600 }}>{product.volume}</dd>
                </>
              )}

              {product.specs && (
                <>
                  <dt style={{ color: "var(--muted)" }}>Нэмэлт үзүүлэлт</dt>
                  <dd style={{ margin: 0, whiteSpace: "pre-line" }}>{product.specs}</dd>
                </>
              )}
            </dl>
          )}

          {activeTab === "compatibility" && (
            <div style={{ display: "grid", gap: 12, maxWidth: 760 }}>
              {product.machineModels.length > 0 ? (
                <>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--steel)" }}>
                    Каталогийн бүртгэлээр баталгаажсан тохирох техникийн загварууд:
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {product.machineModels.map((m) => (
                      <Link
                        key={m}
                        href={`/products?model=${encodeURIComponent(m)}`}
                        style={{
                          padding: "8px 14px",
                          background: "var(--surface-subtle)",
                          border: "1px solid var(--border-strong)",
                          fontWeight: 700,
                          fontSize: 13,
                        }}
                      >
                        {m} →
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--steel)" }}>
                  Энэ сэлбэг нь тодорхой нэг загварт хязгаарлагдаагүй эсвэл техникийн тохирцыг
                  OEM дугаараар ({activeSku || "бүтээгдэхүүний нэрээр"}) баталгаажуулах
                  шаардлагатай. Худалдан авахын өмнө <strong>{catalog.shop.phone}</strong> утсаар
                  шалгуулна уу.
                </p>
              )}
            </div>
          )}

          {activeTab === "oem" && (
            <div style={{ display: "grid", gap: 10, maxWidth: 680 }}>
              <div style={{ fontSize: 13.5, color: "var(--steel)" }}>
                Үйлдвэрийн OEM / Сэлбэгийн бүртгэлийн дугаар:
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  padding: "12px 16px",
                  background: "var(--graphite)",
                  color: "#FFFFFF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  maxWidth: 420,
                }}
              >
                <span>{activeSku || "Бүртгэгдээгүй (Багц/Ерөнхий)"}</span>
                {activeSku && (
                  <button
                    type="button"
                    onClick={copySku}
                    style={{
                      background: "var(--accent)",
                      color: "#FFFFFF",
                      border: "none",
                      padding: "6px 10px",
                      fontSize: 11.5,
                      fontWeight: 700,
                    }}
                  >
                    {copiedSku ? "Хуулагдлаа" : "Хуулах"}
                  </button>
                )}
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)" }}>
                Сэлбэгийн дугаараар тохирцыг шалгахдаа хуучин сэлбэг дээрх үйлдвэрийн кодтой
                тулгаж баталгаажуулна уу.
              </p>
            </div>
          )}

          {activeTab === "delivery" && (
            <div style={{ display: "grid", gap: 14, maxWidth: 780, fontSize: 13.5, lineHeight: 1.7 }}>
              <div>
                <strong>Төлбөрийн нөхцөл:</strong> {catalog.shop.paymentRule}
              </div>
              <div>
                <strong>Хүргэлтийн бүс ба цаг:</strong> {catalog.shop.deliveryRule}
              </div>
              <div>
                <strong>Үнэгүй хүргэлтийн босго:</strong> {catalog.shop.deliveryOptionDescription}
              </div>
              <div>
                <strong>Буцаалт ба солилцоо:</strong> {catalog.shop.termsOfService}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* STICKY MOBILE ADD TO CART BAR */}
      <div className="mobile-sticky-pdp">
        <div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)" }}>Үнэ</div>
          <strong style={{ fontSize: 17 }}>{formatMnt(pricing.currentPrice)}</strong>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 1, minHeight: 42 }}
          onClick={() => addToCart(product, quantity, selectedVariant)}
        >
          <ShoppingCart size={15} /> Сагсанд нэмэх
        </button>
      </div>

      <style jsx>{`
        @media (max-width: 860px) {
          .pdp-grid {
            grid-template-columns: 1fr !important;
            gap: 22px !important;
          }
        }
      `}</style>
    </div>
  );
}
