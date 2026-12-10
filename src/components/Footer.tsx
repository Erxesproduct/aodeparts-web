import Link from "next/link";
import { Mail, MapPin, Phone, Wrench } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="site-footer">
      {/* Top Industrial Support Strip */}
      <div
        style={{
          background: "var(--charcoal)",
          borderBottom: "1px solid var(--border-dark)",
          padding: "32px 0",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div>
            <span className="eyebrow">AODE PARTS · ENGINEERED FOR EVERY WORKING DAY</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#FFFFFF", marginTop: 6 }}>
              СЭЛБЭГЭЭ ОЛЖ ЧАДАХГҮЙ БАЙНА УУ? OEM КОДООР ШУУД ШАЛГУУЛНА УУ
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/inquiry" className="btn btn-primary">
              <Wrench size={15} /> Сэлбэг хайлгаж өгөх
            </Link>
            <a href={`tel:${catalog.shop.phone}`} className="btn btn-outline-light">
              <Phone size={15} /> {catalog.shop.phone}
            </a>
          </div>
        </div>
      </div>

      {/* 7-Column Industrial Footer */}
      <div className="container">
        <div className="footer-grid-7">
          {/* Col 1: Brand & Contact */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span
                style={{
                  width: 36,
                  height: 36,
                  background: "#FFFFFF",
                  padding: 4,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {catalog.shop.logo && (
                  <img
                    src={catalog.shop.logo}
                    alt="АОДЭ"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                )}
              </span>
              <div>
                <div className="font-display" style={{ fontSize: 20, letterSpacing: "0.08em" }}>
                  AODE PARTS
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", letterSpacing: "0.14em" }}>
                  АОДЭ ХХК · 2007 ОНООС
                </div>
              </div>
            </div>
            <p style={{ margin: "0 0 14px", fontSize: 12.5, color: "rgba(255,255,255,0.72)", lineHeight: 1.65 }}>
              {catalog.shop.description}.
            </p>
            <div style={{ display: "grid", gap: 8, fontSize: 12.5, color: "rgba(255,255,255,0.85)" }}>
              <a href={`tel:${catalog.shop.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <Phone size={13} color="var(--accent)" /> {catalog.shop.phone}
              </a>
              <a href={`mailto:${catalog.shop.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <Mail size={13} color="var(--accent)" /> {catalog.shop.email}
              </a>
              <div style={{ display: "inline-flex", alignItems: "flex-start", gap: 7 }}>
                <MapPin size={13} color="var(--accent)" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>{catalog.shop.address}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Бүтээгдэхүүн */}
          <div>
            <div className="footer-col-title">Бүтээгдэхүүн</div>
            <ul className="footer-links">
              <li><Link href="/products?category=221590">Сэлбэг</Link></li>
              <li><Link href="/products?category=221591">Дугуй</Link></li>
              <li><Link href="/products?category=221574">Тос тосолгоо</Link></li>
              <li><Link href="/products?category=266735">Багц</Link></li>
              <li><Link href="/products?category=266284">Чиргүүлийн сэлбэг</Link></li>
              <li><Link href="/products?category=233617">Бусад эд анги</Link></li>
            </ul>
          </div>

          {/* Col 3: Брэндүүд */}
          <div>
            <div className="footer-col-title">Брэндүүд</div>
            <ul className="footer-links">
              <li><Link href="/products?brand=SINOTRUK">SINOTRUK</Link></li>
              <li><Link href="/products?brand=HOWO">HOWO</Link></li>
              <li><Link href="/products?brand=XCMG">XCMG</Link></li>
              <li><Link href="/products?brand=CIMC">CIMC</Link></li>
              <li><Link href="/products?brand=WEICHAI">WEICHAI</Link></li>
              <li><Link href="/brands">Бүх брэнд</Link></li>
            </ul>
          </div>

          {/* Col 4: Техникийн тусламж */}
          <div>
            <div className="footer-col-title">Техникийн тусламж</div>
            <ul className="footer-links">
              <li><Link href="/inquiry">Сэлбэг хайлгаж өгөх</Link></li>
              <li><Link href="/advice">Техникийн зөвлөгөө</Link></li>
              <li><Link href="/products?model=HOWO+336">HOWO 336 сэлбэг</Link></li>
              <li><Link href="/products?model=HOWO+371">HOWO 371 сэлбэг</Link></li>
              <li><Link href="/products?model=HOWO+T7H">HOWO T7H сэлбэг</Link></li>
            </ul>
          </div>

          {/* Col 5: Хүргэлт, төлбөр */}
          <div>
            <div className="footer-col-title">Хүргэлт, төлбөр</div>
            <ul className="footer-links">
              <li><Link href="/delivery">Хүргэлтийн бүс, нөхцөл</Link></li>
              <li><Link href="/delivery#payment">Төлбөрийн нөхцөл (100%)</Link></li>
              <li><Link href="/delivery#returns">7 хоногийн солилцоо</Link></li>
              <li><Link href="/orders">Захиалга шалгах</Link></li>
              <li><Link href="/cart">Миний сагс</Link></li>
            </ul>
          </div>

          {/* Col 6: Бидний тухай */}
          <div>
            <div className="footer-col-title">Бидний тухай</div>
            <ul className="footer-links">
              <li><Link href="/about">Компанийн танилцуулга</Link></li>
              <li><Link href="/about#facilities">Засвар ба агуулах</Link></li>
              <li>
                <a href={catalog.shop.corporateUrl} target="_blank" rel="noreferrer">
                  aode.mn албан ёсны сайт
                </a>
              </li>
              <li>
                <a href={catalog.shop.facebookUrl} target="_blank" rel="noreferrer">
                  Facebook (AODEhowo)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 7: Салбарууд & Холбоо барих */}
          <div>
            <div className="footer-col-title">Салбарууд</div>
            <ul className="footer-links">
              <li><Link href="/contact#branches">АОДЭ Центр (УБ)</Link></li>
              <li><Link href="/contact#branches">Төв аймаг — Заамар</Link></li>
              <li><Link href="/contact#branches">Өмнөговь — Цагаан хад</Link></li>
              <li><Link href="/contact#branches">Өмнөговь — Таван толгой</Link></li>
              <li><Link href="/contact">Холбоо барих</Link></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            padding: "20px 0",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            fontSize: 12,
            color: "rgba(255,255,255,0.58)",
          }}
        >
          <div>
            © {new Date().getFullYear()} АОДЭ ХХК (AODE PARTS). Бүх эрх хуулиар хамгаалагдсан.
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <a href={catalog.shop.facebookUrl} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={catalog.shop.youtubeUrl} target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a href={catalog.shop.corporateUrl} target="_blank" rel="noreferrer">
              aode.mn
            </a>
            <Link href="/admin/image-audit" style={{ color: "rgba(255,255,255,0.42)" }}>
              Каталог аудит
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
