import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import {
  catalog,
  formatMnt,
  getEffectivePricing,
  getHomepageSections,
  getVerifiedBrands,
  getVerifiedMachineModels,
} from "@/lib/catalog";
import { SmartPartFinder } from "@/components/SmartPartFinder";
import { ProductCard } from "@/components/ProductCard";
import { PartsInquiryForm } from "@/components/PartsInquiryForm";
import { PartPlaceholder } from "@/components/PartPlaceholder";

export default function HomePage() {
  const { featuredParts, tires, bundles, popularParts } = getHomepageSections();
  const machineModels = getVerifiedMachineModels();
  const brands = getVerifiedBrands();

  return (
    <div>
      {/* HERO — INDUSTRIAL VISUAL IMPACT */}
      <section
        style={{
          position: "relative",
          background: "var(--graphite)",
          color: "#FFFFFF",
          overflow: "hidden",
          minHeight: "min(540px, 68vh)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <img
          src="/images/hero-mining-truck.jpg"
          alt="Монголын уул уурхайн хүнд даацын дамп"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 42%",
            opacity: 0.44,
          }}
        />
        <div
          className="tech-grid-dark"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(95deg, rgba(17,20,24,0.95) 0%, rgba(17,20,24,0.82) 52%, rgba(17,20,24,0.42) 100%)",
          }}
        />

        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 2,
            paddingTop: 48,
            paddingBottom: 48,
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <span style={{ width: 28, height: 2, background: "var(--accent)" }} />
              <span className="eyebrow" style={{ color: "#FB923C" }}>
                AODE PARTS | HEAVY-DUTY SOLUTIONS
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 6.2vw, 72px)",
                lineHeight: 0.98,
                letterSpacing: "0.02em",
                color: "#FFFFFF",
              }}
            >
              ТЕХНИК
              <br />
              <span style={{ color: "var(--accent)" }}>ЗОГСОХ ЁСГҮЙ.</span>
            </h1>

            <p
              style={{
                margin: "18px 0 26px",
                fontSize: "clamp(15px, 1.5vw, 17.5px)",
                color: "rgba(255,255,255,0.86)",
                maxWidth: 560,
                lineHeight: 1.6,
              }}
            >
              Уул уурхай, зам барилга, хүнд даацын тээврийн хэрэгслийн сэлбэг, дугуй, тос
              тосолгооны цогц шийдэл.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="#part-finder" className="btn btn-primary" style={{ minHeight: 48, padding: "0 28px" }}>
                СЭЛБЭГ ХАЙХ <ArrowRight size={16} />
              </a>
              <Link
                href="/products"
                className="btn btn-outline-light"
                style={{ minHeight: 48, padding: "0 26px" }}
              >
                БҮХ БҮТЭЭГДЭХҮҮН
              </Link>
            </div>

            {/* Verified Operational Specs Strip */}
            <div
              style={{
                marginTop: 34,
                paddingTop: 20,
                borderTop: "1px solid rgba(255,255,255,0.16)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
                gap: 16,
              }}
            >
              {[
                { value: `${catalog.products.length.toLocaleString("en-US")}`, label: "ОНЛАЙН КАТАЛОГ СЭЛБЭГ" },
                { value: "6,000+", label: "АГУУЛАХЫН НЭР ТӨРӨЛ*" },
                { value: "2007", label: "ОНООС АЛБАН ЁСНЫ ТҮНШ" },
                { value: "4 САЛБАР", label: "УБ · ЗААМАР · ӨМНӨГОВЬ" },
              ].map((stat) => (
                <div key={stat.label} style={{ borderLeft: "2px solid var(--accent)", paddingLeft: 12 }}>
                  <div className="font-display" style={{ fontSize: 24, color: "#FFFFFF", lineHeight: 1.1 }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: 10, letterSpacing: "0.1em", color: "rgba(255,255,255,0.68)", marginTop: 3 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SMART PART FINDER — DIRECTLY BELOW HERO */}
      <SmartPartFinder />

      {/* SECTION 1: ОНЦЛОХ СЭЛБЭГ */}
      <section className="container" style={{ paddingTop: 56 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 12,
            marginBottom: 22,
            paddingBottom: 14,
            borderBottom: "2px solid var(--graphite)",
          }}
        >
          <div>
            <span className="eyebrow">SECTION 01 · VERIFIED OEM INVENTORY</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", marginTop: 4 }}>
              ОНЦЛОХ СЭЛБЭГ
            </h2>
          </div>
          <Link href="/products" style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>
            Бүх {catalog.products.length.toLocaleString("en-US")} сэлбэгийг үзэх →
          </Link>
        </div>

        <div className="product-grid">
          {featuredParts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 2: ТЕХНИКИЙН ЗАГВАРААР ХАЙХ */}
      <section
        style={{
          marginTop: 64,
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "54px 0",
        }}
        className="tech-grid-light"
      >
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <span className="eyebrow">SECTION 02 · MACHINE COMPATIBILITY</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", marginTop: 4 }}>
              ТЕХНИКИЙН ЗАГВАРААР ХАЙХ
            </h2>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--muted)" }}>
              Каталогт баталгаажсан тохирох загварууд дээр дарж сэлбэгээ шууд шүүж үзнэ үү.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 14,
            }}
          >
            {machineModels.slice(0, 8).map((m) => (
              <Link
                key={m.name}
                href={`/products?model=${encodeURIComponent(m.name)}`}
                style={{
                  background: "var(--graphite)",
                  color: "#FFFFFF",
                  padding: "20px 18px",
                  borderLeft: "4px solid var(--accent)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontSize: 10.5, letterSpacing: "0.14em", color: "rgba(255,255,255,0.62)" }}>
                    {m.brandGroup}
                  </div>
                  <h3 style={{ fontSize: 22, color: "#FFFFFF", marginTop: 4 }}>{m.name}</h3>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 12.5,
                    color: "var(--accent)",
                    fontWeight: 700,
                  }}
                >
                  <span>{m.count} сэлбэг</span>
                  <ArrowRight size={15} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ДУГУЙ БА ОБУД (Asymmetric Heavy-Duty Visual Showcase) */}
      <section className="container" style={{ paddingTop: 64 }}>
        <div className="split-2" style={{ marginBottom: 24 }}>
          <div
            style={{
              position: "relative",
              minHeight: 310,
              background: "var(--graphite)",
              color: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: 28,
            }}
          >
            <img
              src="/images/mining-wheel-orange.jpg"
              alt="Хүнд даацын уурхайн дугуй ба обуд"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.62,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(17,20,24,0.12) 0%, rgba(17,20,24,0.92) 100%)",
              }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <span className="eyebrow">SECTION 03 · OTR & COMMERCIAL TIRES</span>
              <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", color: "#FFFFFF", marginTop: 6 }}>
                ДУГУЙ БА ОБУД
              </h2>
              <p style={{ margin: "8px 0 16px", fontSize: 13.5, color: "rgba(255,255,255,0.82)", maxWidth: 440 }}>
                Уурхай, дамп, ковш болон хүнд даацын тээврийн хэрэгслийн дугуй, обуд, олгой,
                элгэвч.
              </p>
              <Link href="/products?category=221591" className="btn btn-primary">
                Дугуйн каталог үзэх →
              </Link>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 310,
              background: "var(--charcoal)",
              overflow: "hidden",
              border: "1px solid var(--border)",
            }}
          >
            <img
              src="/images/mining-tire-rack.jpg"
              alt="Агуулахын радиал уурхайн дугуйн нөөц"
              style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 310 }}
            />
            <div
              style={{
                position: "absolute",
                left: 16,
                bottom: 16,
                background: "rgba(17,20,24,0.9)",
                color: "#FFFFFF",
                padding: "10px 14px",
                borderLeft: "3px solid var(--accent)",
                fontSize: 12,
              }}
            >
              <strong>КОВШ · HOWO · ДАМП</strong> — Агуулахад бэлэн дугуй, обуд
            </div>
          </div>
        </div>

        <div className="product-grid">
          {tires.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 4: ТОС ТОСОЛГООНЫ БАГЦ (Dark Maintenance Kits Feature) */}
      <section
        style={{
          marginTop: 64,
          background: "var(--graphite)",
          color: "#FFFFFF",
          padding: "56px 0",
        }}
        className="tech-grid-dark"
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 12,
              marginBottom: 24,
            }}
          >
            <div>
              <span className="eyebrow">SECTION 04 · SEASONAL MAINTENANCE KITS</span>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", color: "#FFFFFF", marginTop: 4 }}>
                ТОС ТОСОЛГООНЫ БАГЦ
              </h2>
              <p style={{ margin: "6px 0 0", fontSize: 13.5, color: "rgba(255,255,255,0.72)" }}>
                Улирлын болон техникийн үйлчилгээний бэлэн иж бүрдэл — масло, түлш, агаарын шүүр
                хамтдаа хэмнэлттэй үнээр.
              </p>
            </div>
            <Link href="/products?category=266735" className="btn btn-outline-light">
              Бүх багцыг үзэх →
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 18,
            }}
          >
            {bundles.map((kit) => {
              const pricing = getEffectivePricing(kit);
              return (
                <Link
                  key={kit.id}
                  href={`/products/${kit.id}`}
                  style={{
                    background: "var(--charcoal)",
                    border: "1px solid var(--border-dark)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      aspectRatio: "16 / 10",
                      background: "#FFFFFF",
                      padding: 12,
                      position: "relative",
                    }}
                  >
                    {kit.thumbnail ? (
                      <img
                        src={kit.thumbnail}
                        alt={kit.name}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    ) : (
                      <PartPlaceholder category="bundle" sku={kit.sku} />
                    )}
                    {pricing.isOnSale && (
                      <span
                        style={{
                          position: "absolute",
                          top: 10,
                          left: 10,
                          background: "var(--accent)",
                          color: "#FFFFFF",
                          fontSize: 11.5,
                          fontWeight: 700,
                          padding: "3px 9px",
                        }}
                      >
                        -{pricing.discountPercent}% БАГЦЫН ХЯМДРАЛ
                      </span>
                    )}
                  </div>
                  <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                    <h3 style={{ fontSize: 19, color: "#FFFFFF" }}>{kit.name}</h3>
                    {kit.description && (
                      <p
                        style={{
                          margin: 0,
                          fontSize: 12,
                          color: "rgba(255,255,255,0.7)",
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          whiteSpace: "pre-line",
                        }}
                      >
                        {kit.description}
                      </p>
                    )}
                    <div
                      style={{
                        marginTop: "auto",
                        paddingTop: 12,
                        borderTop: "1px solid var(--border-dark)",
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 20, color: "#FFFFFF" }}>
                          {formatMnt(pricing.currentPrice)}
                        </strong>
                        {pricing.originalPrice !== null && (
                          <span
                            style={{
                              marginLeft: 8,
                              fontSize: 13,
                              color: "rgba(255,255,255,0.5)",
                              textDecoration: "line-through",
                            }}
                          >
                            {formatMnt(pricing.originalPrice)}
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>
                        Дэлгэрэнгүй →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: ЭРЭЛТТЭЙ СЭЛБЭГ */}
      <section className="container" style={{ paddingTop: 64 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 12,
            marginBottom: 22,
            paddingBottom: 14,
            borderBottom: "2px solid var(--graphite)",
          }}
        >
          <div>
            <span className="eyebrow">SECTION 05 · HIGH-DEMAND REPLACEMENT PARTS</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", marginTop: 4 }}>
              ЭРЭЛТТЭЙ СЭЛБЭГ
            </h2>
          </div>
          <Link href="/products?sort=newest" style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>
            Шинээр нэмэгдсэн сэлбэгүүд →
          </Link>
        </div>

        <div className="product-grid">
          {popularParts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 6: БРЭНДИЙН КОЛЛЕКЦ */}
      <section className="container" style={{ paddingTop: 64 }}>
        <div style={{ marginBottom: 22 }}>
          <span className="eyebrow">SECTION 06 · BRAND COLLECTION</span>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", marginTop: 4 }}>
            БРЭНДИЙН КОЛЛЕКЦ
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 14,
          }}
        >
          {brands.map((b) => (
            <Link
              key={b.name}
              href={`/products?brand=${encodeURIComponent(b.name)}`}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong className="font-display" style={{ fontSize: 22 }}>
                  {b.name}
                </strong>
                <span className="spec-chip">{b.count} сэлбэг</span>
              </div>
              {b.officialDistributor && (
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: "#047857",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <CheckCircle2 size={12} /> Албан ёсны дистрибьютер
                </span>
              )}
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--muted)", lineHeight: 1.5 }}>
                {b.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 7: PARTS INQUIRY SERVICE */}
      <section className="container" style={{ paddingTop: 68 }}>
        <div className="split-2">
          <div style={{ display: "grid", gap: 16 }}>
            <span className="eyebrow">OEM PARTS SOURCING SERVICE</span>
            <h2 style={{ fontSize: "clamp(26px, 3.2vw, 38px)", lineHeight: 1.1 }}>
              СЭЛБЭГЭЭ ОЛЖ ЧАДАХГҮЙ БАЙНА УУ?
            </h2>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--steel)", lineHeight: 1.65 }}>
              Та техникийн загвар, OEM дугаар эсвэл хуучин сэлбэгийн зургийг илгээж манай
              агуулахын 6,000 нэр төрлийн нөөц болон үйлдвэрийн каталогоос тохирох сэлбэгийг
              шалгуулж аваарай.
            </p>
            <div style={{ overflow: "hidden", border: "1px solid var(--border)" }}>
              <img
                src="/images/warehouse-parts.jpg"
                alt="АОДЭ сэлбэгийн агуулах ба хүнд даацын техникийн хангамж"
                style={{ width: "100%", height: 240, objectFit: "cover" }}
              />
            </div>
          </div>

          <PartsInquiryForm compact />
        </div>
      </section>

      {/* SECTION 8: BRAND & COMPANY TRUST (2007+) + 4 OFFICIAL BRANCHES */}
      <section
        style={{
          marginTop: 68,
          background: "var(--surface)",
          borderTop: "2px solid var(--graphite)",
          borderBottom: "1px solid var(--border)",
          padding: "56px 0",
        }}
      >
        <div className="container">
          <div className="split-2">
            <div style={{ display: "grid", gap: 14 }}>
              <span className="eyebrow">AODE GROUP · EST. 2007</span>
              <h2 style={{ fontSize: "clamp(26px, 3.2vw, 38px)" }}>
                2007 ОНООС ХОЙШХИ ХҮНД ТЕХНИК, СЭЛБЭГИЙН НАЙДВАРТАЙ ХАНГАМЖ
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: "var(--steel)", lineHeight: 1.75 }}>
                {catalog.about.content}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
                <Link href="/about" className="btn btn-dark">
                  Компанийн танилцуулга
                </Link>
                <Link href="/contact#branches" className="btn btn-outline">
                  4 салбарын байршил
                </Link>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
            >
              {[
                { icon: Building2, value: "4,000 м²", label: "Техникийн зогсоолын талбай" },
                { icon: Wrench, value: "2,950 м²", label: "Иж бүрэн засвар үйлчилгээний төв" },
                { icon: Package, value: "2,160 м²", label: "Сэлбэгийн төв дэлгүүр" },
                { icon: ShieldCheck, value: "6,000+", label: "Нэр төрлийн сэлбэгийн нөөц (компанийн мэдээлэл)" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      background: "var(--surface-subtle)",
                      border: "1px solid var(--border)",
                      padding: 20,
                      display: "grid",
                      gap: 8,
                    }}
                  >
                    <Icon size={20} color="var(--accent)" />
                    <div className="font-display" style={{ fontSize: 28, lineHeight: 1 }}>
                      {item.value}
                    </div>
                    <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{item.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 Verified Service Branches */}
          <div
            style={{
              marginTop: 36,
              paddingTop: 28,
              borderTop: "1px solid var(--border)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            {catalog.branches.map((br) => (
              <div
                key={br.id}
                style={{
                  padding: 16,
                  background: "var(--bg)",
                  borderLeft: "3px solid var(--graphite)",
                  display: "grid",
                  gap: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "var(--accent)" }}>
                  <MapPin size={13} /> {br.region}
                </div>
                <strong style={{ fontSize: 14 }}>{br.name}</strong>
                <div style={{ fontSize: 12.5, color: "var(--steel)" }}>{br.address}</div>
                <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{br.area}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: OFFICIAL NEWS, TECHNICAL ADVICE & VERIFIED SOCIAL CHANNELS */}
      <section className="container" style={{ paddingTop: 64 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div>
            <span className="eyebrow">AODE EDITORIAL & OFFICIAL CHANNELS</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", marginTop: 4 }}>
              МЭДЭЭ, ТЕХНИКИЙН ЗӨВЛӨГӨӨ БА АЛБАН ЁСНЫ СУВГУУД
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              href={catalog.shop.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ minHeight: 38, padding: "0 14px", fontSize: 11.5 }}
            >
              Facebook (AODEhowo) <ExternalLink size={13} />
            </a>
            <Link href="/advice" className="btn btn-dark" style={{ minHeight: 38, padding: "0 14px", fontSize: 11.5 }}>
              Бүх зөвлөгөө →
            </Link>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: 18,
          }}
        >
          {catalog.posts.slice(0, 3).map((post) => (
            <article
              key={post.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              <div style={{ aspectRatio: "16 / 9", background: "var(--charcoal)", overflow: "hidden" }}>
                <img
                  src={post.image || "/images/warehouse-parts.jpg"}
                  alt={post.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: "var(--muted)" }}>
                  <span className="eyebrow">{post.sourcePlatform}</span>
                  <span>{post.date ? post.date.slice(0, 10) : ""}</span>
                </div>
                <h3 style={{ fontSize: 17, lineHeight: 1.3, textTransform: "none" }}>{post.title}</h3>
                <p style={{ margin: 0, fontSize: 13, color: "var(--steel)", flex: 1 }}>
                  {post.excerpt}
                </p>
                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "var(--accent)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    marginTop: 6,
                  }}
                >
                  Эх нийтлэл унших <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Policy trust strip */}
        <div
          style={{
            marginTop: 32,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: 20,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Truck size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5 }}>
              <strong>УБ Хүргэлт (09:00–16:00)</strong>
              <div style={{ color: "var(--muted)", marginTop: 2 }}>
                Баруун бүс 200,000₮+, Зүүн бүс 500,000₮+ захиалгад үнэгүй хүргэлт
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <CheckCircle2 size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5 }}>
              <strong>100% Төлбөрөөр баталгаажна</strong>
              <div style={{ color: "var(--muted)", marginTop: 2 }}>
                QPay болон байгууллагын нэхэмжлэх / дансны шилжүүлэг
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <ShieldCheck size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5 }}>
              <strong>7 хоногийн солилцоо</strong>
              <div style={{ color: "var(--muted)", marginTop: 2 }}>
                АОДЭ Центрт авч ирээд солиулах боломжтой (70004411-1, 88922639)
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
