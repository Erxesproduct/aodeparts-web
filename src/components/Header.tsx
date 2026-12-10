"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  X,
} from "lucide-react";
import {
  catalog,
  formatMnt,
  getAllProducts,
  getCategoryProductCount,
  getEffectivePricing,
  getRootCategories,
  getVerifiedMachineModels,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const CATEGORY_VISUALS: Record<
  number,
  { image: string; title: string; subtitle: string }
> = {
  221590: {
    image: "/images/warehouse-parts.jpg",
    title: "ХҮНД ДААЦЫН ЭХ СЭЛБЭГ",
    subtitle: "HOWO 336, 371, T7H, XCMG, Weichai загваруудын хөдөлгүүр, кроп, явах эд анги",
  },
  221591: {
    image: "/images/mining-wheel-orange.jpg",
    title: "УУРХАЙ БА ДАМПНЫ ДУГУЙ",
    subtitle: "Дамп, ковш, хүнд даацын тээврийн дугуй, обуд, олгой, элгэвч",
  },
  221574: {
    image: "/images/warehouse-parts.jpg",
    title: "ТОС ТОСОЛГОО БА ШҮҮР",
    subtitle: "Хөдөлгүүр, гидрийн масло, түлш ба агаарын шүүрийн иж бүрэн нийлүүлэлт",
  },
  266735: {
    image: "/images/hero-mining-truck.jpg",
    title: "УЛИРЛЫН ҮЙЛЧИЛГЭЭНИЙ БАГЦ",
    subtitle: "Өвөл, зун, улирлын маслын болон ковшийн үйлчилгээний хэмнэлттэй багцууд",
  },
  266284: {
    image: "/images/hero-mining-truck.jpg",
    title: "CIMC ЧИРГҮҮЛИЙН СЭЛБЭГ",
    subtitle: "Давхар тавцант болон өөрөө буулгагч чиргүүлийн сэлбэг хэрэгсэл",
  },
  233617: {
    image: "/images/mining-tire-rack.jpg",
    title: "КАБИН, ГЭРЭЛ, БУСАД ЭД АНГИ",
    subtitle: "Нүүр гупер, гэрэл толь, тосолын болон түлшний банк",
  },
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, orders, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaOpenedAtRef = useRef(0);
  const [activeCatId, setActiveCatId] = useState<number>(221590);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const rootCategories = getRootCategories();
  const machineModels = getVerifiedMachineModels();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
    setSearchFocused(false);
  }

  const activeCategory =
    rootCategories.find((c) => c.id === activeCatId) || rootCategories[0];
  const activeVisual =
    CATEGORY_VISUALS[activeCategory?.id] || CATEGORY_VISUALS[221590];

  const liveSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter((p) => {
        const hay = `${p.name} ${p.sku || ""} ${p.brand || ""} ${p.machineModels.join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        const skuA = (a.sku || "").toLowerCase().includes(q) ? 1 : 0;
        const skuB = (b.sku || "").toLowerCase().includes(q) ? 1 : 0;
        if (skuA !== skuB) return skuB - skuA;
        return Number(Boolean(b.thumbnail)) - Number(Boolean(a.thumbnail));
      })
      .slice(0, 6);
  }, [searchQuery]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <>
      {/* TOP MICRO BAR */}
      <div className="top-micro-bar">
        <div className="container top-micro-inner">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
            <a
              href={`tel:${catalog.shop.phone}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 5, fontWeight: 700, color: "#FFFFFF" }}
            >
              <Phone size={12} color="var(--accent)" /> {catalog.shop.phone}
            </a>
            <a
              href={`mailto:${catalog.shop.email}`}
              className="top-micro-hide-xs"
              style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
            >
              <Mail size={12} color="var(--accent)" /> {catalog.shop.email}
            </a>
            <span className="top-micro-hide-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
              |
            </span>
            <span className="top-micro-hide-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
              2007 оноос · SINOTRUK · XCMG · CIMC албан ёсны дистрибьютер
            </span>
          </div>

          <div className="top-micro-links">
            <Link href="/contact#branches" className="top-micro-hide-xs" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <MapPin size={12} color="var(--accent)" /> Салбарууд (4)
            </Link>
            <Link href="/delivery" className="top-micro-hide-xs" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Truck size={12} color="var(--accent)" /> Хүргэлт
            </Link>
            <Link href="/inquiry" style={{ color: "var(--accent)", fontWeight: 700 }}>
              Сэлбэг хайлгаж өгөх
            </Link>
          </div>
        </div>
      </div>

      {/* MAIN STICKY HEADER */}
      <header
        className={`site-header ${scrolled ? "scrolled" : ""}`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="container header-main-row">
          {/* Left: Mobile Trigger + Official AODE Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Цэс нээх"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
            <Link href="/" className="brand-lockup">
              <span className="brand-logo-frame">
                {catalog.shop.logo ? (
                  <img
                    src={catalog.shop.logo}
                    alt="АОДЭ лого"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                ) : (
                  <span style={{ color: "#FFFFFF", fontWeight: 700, fontSize: 16 }}>A</span>
                )}
              </span>
              <div>
                <div className="brand-wordmark">AODE PARTS</div>
                <div className="brand-submark">HEAVY-DUTY SUPPLY</div>
              </div>
            </Link>
          </div>

          {/* Center: Intelligent Parts Search */}
          <div className="header-search-wrap">
            <form onSubmit={submitSearch} className="header-search-form">
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="OEM дугаар (WG9719720001), загвар (HOWO 336, T7H, XCMG), сэлбэгийн нэрээр хайх..."
                className="header-search-input"
                aria-label="Сэлбэг хайх"
              />
              <button type="submit" className="header-search-submit">
                <Search size={15} /> Хайх
              </button>
            </form>

            {searchFocused && liveSuggestions.length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  background: "#FFFFFF",
                  border: "1.5px solid var(--graphite)",
                  borderTop: "none",
                  boxShadow: "0 18px 36px rgba(17,20,24,0.16)",
                  zIndex: 70,
                }}
              >
                {liveSuggestions.map((item) => {
                  const pricing = getEffectivePricing(item);
                  return (
                    <Link
                      key={item.id}
                      href={`/products/${item.id}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                        padding: "10px 14px",
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.name}
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 2, fontSize: 11, color: "var(--muted)" }}>
                          {item.sku && <span className="font-mono">{item.sku}</span>}
                          {item.machineModels[0] && <span>· {item.machineModels[0]}</span>}
                        </div>
                      </div>
                      <strong style={{ fontSize: 13, flexShrink: 0 }}>
                        {formatMnt(pricing.currentPrice)}
                      </strong>
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    background: "var(--surface-subtle)",
                    border: "none",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--accent)",
                    textAlign: "left",
                  }}
                >
                  “{searchQuery.trim()}” хайлтын бүх илэрцийг харах →
                </button>
              </div>
            )}
          </div>

          {/* Right: Orders / Account, Wishlist, Cart */}
          <div className="header-actions">
            <Link href="/orders" className="icon-btn" aria-label="Миний захиалга" title="Миний захиалга">
              <ClipboardList size={19} />
              {orders.length > 0 && <span className="badge-count">{orders.length}</span>}
            </Link>
            <Link href="/wishlist" className="icon-btn" aria-label="Хадгалсан сэлбэг" title="Хадгалсан сэлбэг">
              <Heart size={19} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="Сагс"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart size={19} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH BAR (always visible on mobile!) */}
        <div className="mobile-search-bar">
          <form onSubmit={submitSearch} className="header-search-form">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="OEM код, загвар эсвэл сэлбэгийн нэр..."
              className="header-search-input"
              aria-label="Сэлбэг хайх"
            />
            <button type="submit" className="header-search-submit" aria-label="Хайх">
              <Search size={15} />
            </button>
          </form>
        </div>

        {/* INDUSTRIAL NAVIGATION BAR */}
        <div className="header-nav-bar">
          <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <nav className="desktop-nav" aria-label="Үндсэн цэс">
              <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
                НҮҮР
              </Link>
              <button
                type="button"
                className={`nav-link ${pathname.startsWith("/products") || megaOpen ? "active" : ""}`}
                onMouseEnter={() => {
                  if (!megaOpen) megaOpenedAtRef.current = Date.now();
                  setMegaOpen(true);
                }}
                onClick={() => {
                  if (megaOpen && Date.now() - megaOpenedAtRef.current < 350) return;
                  setMegaOpen((o) => !o);
                }}
              >
                СЭЛБЭГ <ChevronDown size={14} />
              </button>
              <Link href="/products?category=221591" className="nav-link">
                ДУГУЙ
              </Link>
              <Link href="/products?category=221574" className="nav-link">
                ТОС ТОСОЛГОО
              </Link>
              <Link href="/products?category=266735" className="nav-link">
                БАГЦ
              </Link>
              <Link href="/brands" className={`nav-link ${pathname === "/brands" ? "active" : ""}`}>
                БРЭНДҮҮД
              </Link>
              <Link href="/advice" className={`nav-link ${pathname === "/advice" ? "active" : ""}`}>
                ТЕХНИКИЙН ЗӨВЛӨГӨӨ
              </Link>
              <Link href="/about" className={`nav-link ${pathname === "/about" ? "active" : ""}`}>
                БИДНИЙ ТУХАЙ
              </Link>
            </nav>

            <Link
              href="/inquiry"
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "var(--accent)",
                textTransform: "uppercase",
              }}
            >
              OEM ХАЙЛГАХ →
            </Link>
          </div>
        </div>

        {/* 3-COLUMN DYNAMIC INDUSTRIAL MEGA MENU */}
        {megaOpen && activeCategory && (
          <div className="mega-menu">
            <div
              className="container"
              style={{
                display: "grid",
                gridTemplateColumns: "260px minmax(0, 1fr) 340px",
                minHeight: 330,
              }}
            >
              {/* LEFT: Main Categories */}
              <div
                style={{
                  borderRight: "1px solid var(--border)",
                  padding: "18px 0",
                  background: "var(--surface-subtle)",
                }}
              >
                <div className="eyebrow" style={{ padding: "0 18px 10px" }}>
                  ҮНДСЭН АНГИЛАЛ
                </div>
                {rootCategories.map((cat) => {
                  const isActive = cat.id === activeCategory.id;
                  return (
                    <Link
                      key={cat.id}
                      href={`/products?category=${cat.id}`}
                      onMouseEnter={() => setActiveCatId(cat.id)}
                      onClick={() => setMegaOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "11px 18px",
                        fontSize: 13.5,
                        fontWeight: isActive ? 700 : 500,
                        background: isActive ? "#FFFFFF" : "transparent",
                        color: isActive ? "var(--accent)" : "var(--graphite)",
                        borderLeft: isActive ? "3px solid var(--accent)" : "3px solid transparent",
                      }}
                    >
                      <span>{cat.name}</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "var(--muted)" }}>
                        {getCategoryProductCount(cat.id)}
                        <ChevronRight size={14} />
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* CENTER: Subcategories + Popular Models */}
              <div style={{ padding: "22px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 14 }}>
                    <h3 style={{ fontSize: 18 }}>{activeCategory.name}</h3>
                    <Link
                      href={`/products?category=${activeCategory.id}`}
                      onClick={() => setMegaOpen(false)}
                      style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}
                    >
                      Бүгдийг үзэх ({getCategoryProductCount(activeCategory.id)}) →
                    </Link>
                  </div>

                  {activeCategory.children.length > 0 ? (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "9px 20px",
                      }}
                    >
                      {activeCategory.children.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/products?category=${sub.id}`}
                          onClick={() => setMegaOpen(false)}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 13.5,
                            padding: "4px 0",
                            color: "var(--graphite)",
                          }}
                        >
                          <span>{sub.name}</span>
                          <span style={{ fontSize: 11.5, color: "var(--muted)" }}>
                            {getCategoryProductCount(sub.id)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p style={{ margin: 0, fontSize: 13.5, color: "var(--muted)" }}>
                      {activeCategory.name} ангиллын бүх баталгаажсан бүтээгдэхүүнийг каталог хэсгээс шүүж үзнэ үү.
                    </p>
                  )}
                </div>

                <div style={{ paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                  <div className="eyebrow" style={{ marginBottom: 8 }}>
                    ТЕХНИКИЙН ЗАГВАРААР ШУУД ШҮҮХ
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {machineModels.slice(0, 7).map((m) => (
                      <Link
                        key={m.name}
                        href={`/products?model=${encodeURIComponent(m.name)}`}
                        onClick={() => setMegaOpen(false)}
                        className="spec-chip"
                        style={{ padding: "5px 10px", fontSize: 11.5 }}
                      >
                        {m.name} ({m.count})
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT: Dynamic Industrial Image Panel */}
              <div
                style={{
                  position: "relative",
                  background: "var(--graphite)",
                  color: "#FFFFFF",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: 22,
                }}
              >
                <img
                  src={activeVisual.image}
                  alt={activeVisual.title}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.45,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(17,20,24,0.15) 0%, rgba(17,20,24,0.92) 100%)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <span className="eyebrow">AODE TECHNICAL SUPPLY</span>
                  <h3 style={{ fontSize: 22, marginTop: 6, color: "#FFFFFF" }}>
                    {activeVisual.title}
                  </h3>
                  <p style={{ margin: "6px 0 14px", fontSize: 12.5, color: "rgba(255,255,255,0.8)" }}>
                    {activeVisual.subtitle}
                  </p>
                  <Link
                    href={`/products?category=${activeCategory.id}`}
                    onClick={() => setMegaOpen(false)}
                    className="btn btn-primary"
                    style={{ minHeight: 38, padding: "0 16px", fontSize: 11.5 }}
                  >
                    Ангилал нээх →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE DRAWER */}
      {mobileOpen && (
        <>
          <div className="overlay-backdrop" onClick={() => setMobileOpen(false)} />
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
              <strong className="font-display" style={{ fontSize: 20, letterSpacing: "0.08em" }}>
                AODE PARTS
              </strong>
              <button
                type="button"
                className="icon-btn"
                style={{ color: "#FFFFFF" }}
                onClick={() => setMobileOpen(false)}
                aria-label="Хаах"
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ overflowY: "auto", padding: "12px 20px 28px", display: "grid", gap: 2 }}>
              {[
                { href: "/", label: "НҮҮР" },
                { href: "/products", label: "БҮХ СЭЛБЭГ (1,483)" },
                { href: "/products?category=221590", label: "СЭЛБЭГ" },
                { href: "/products?category=221591", label: "ДУГУЙ" },
                { href: "/products?category=221574", label: "ТОС ТОСОЛГОО" },
                { href: "/products?category=266735", label: "БАГЦ" },
                { href: "/products?category=266284", label: "ЧИРГҮҮЛИЙН СЭЛБЭГ" },
                { href: "/brands", label: "БРЭНДҮҮД" },
                { href: "/advice", label: "ТЕХНИКИЙН ЗӨВЛӨГӨӨ" },
                { href: "/inquiry", label: "СЭЛБЭГ ХАЙЛГАХ" },
                { href: "/delivery", label: "ХҮРГЭЛТ БА ТӨЛБӨР" },
                { href: "/about", label: "БИДНИЙ ТУХАЙ" },
                { href: "/contact", label: "САЛБАР БА ХОЛБОО БАРИХ" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: "13px 2px",
                    fontSize: 13.5,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ marginTop: 18, padding: 14, background: "var(--surface-subtle)", fontSize: 13 }}>
                <div className="eyebrow" style={{ marginBottom: 6 }}>ШУУД ХОЛБОО</div>
                <div>Утас: <strong>{catalog.shop.phone}</strong></div>
                <div>Имэйл: <strong>{catalog.shop.email}</strong></div>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
