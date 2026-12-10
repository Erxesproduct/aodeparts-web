import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProducts,
  getCategoryTrail,
  getEffectivePricing,
  getProductById,
  getRelatedProducts,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export async function generateStaticParams() {
  return getAllProducts().slice(0, 120).map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) {
    return { title: "Бүтээгдэхүүн олдсонгүй | AODE PARTS" };
  }
  return {
    title: `${product.name}${product.sku ? ` (${product.sku})` : ""} | AODE PARTS`,
    description:
      product.description?.slice(0, 155) ||
      `${product.name} — АОДЭ ХХК хүнд даацын техникийн сэлбэгийн албан ёсны нийлүүлэлт.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  const trail = product.categoryId ? getCategoryTrail(product.categoryId) : [];
  const related = getRelatedProducts(product, 4);
  const pricing = getEffectivePricing(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku || String(product.id),
    mpn: product.sku || undefined,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    image: product.images.length > 0 ? product.images : undefined,
    description: product.description || product.name,
    offers:
      pricing.currentPrice !== null
        ? {
            "@type": "Offer",
            priceCurrency: "MNT",
            price: pricing.currentPrice,
            availability:
              product.stock === 0
                ? "https://schema.org/PreOrder"
                : "https://schema.org/InStock",
            url: product.sourceUrl,
          }
        : undefined,
  };

  return (
    <div className="container" style={{ paddingTop: 26, paddingBottom: 80 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Зам"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          fontSize: 12.5,
          color: "var(--muted)",
          marginBottom: 20,
        }}
      >
        <Link href="/">Нүүр</Link>
        <span>/</span>
        <Link href="/products">Сэлбэг</Link>
        {trail.map((cat) => (
          <span key={cat.id} style={{ display: "inline-flex", gap: 8 }}>
            <span>/</span>
            <Link href={`/products?category=${cat.id}`}>{cat.name}</Link>
          </span>
        ))}
        <span>/</span>
        <span style={{ color: "var(--graphite)", fontWeight: 600 }}>{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      {related.length > 0 && (
        <section style={{ marginTop: 64 }}>
          <div
            style={{
              paddingBottom: 14,
              borderBottom: "2px solid var(--graphite)",
              marginBottom: 22,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div>
              <span className="eyebrow">RELATED VERIFIED PARTS</span>
              <h2 style={{ fontSize: "clamp(22px, 2.8vw, 30px)", marginTop: 4 }}>
                ХОЛБООТОЙ СЭЛБЭГҮҮД
              </h2>
            </div>
            {product.categoryId > 0 && (
              <Link
                href={`/products?category=${product.categoryId}`}
                style={{ fontSize: 12.5, fontWeight: 700, color: "var(--accent)" }}
              >
                Ангиллын бүх сэлбэг →
              </Link>
            )}
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
