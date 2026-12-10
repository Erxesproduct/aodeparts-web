import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, Wrench, Youtube } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Техникийн зөвлөгөө ба мэдээлэл | AODE PARTS",
  description:
    "АОДЭ ХХК-ийн ахлах механикийн зөвлөгөө, үйлчилгээний багц болон албан ёсны aode.mn мэдээлэл.",
};

export default function AdvicePage() {
  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">CHIEF MECHANIC ADVICE & OFFICIAL UPDATES</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          ТЕХНИКИЙН ЗӨВЛӨГӨӨ БА МЭДЭЭЛЭЛ
        </h1>
      </div>

      {/* Official Mechanic Guidance from aode.mn */}
      <section
        style={{
          background: "var(--graphite)",
          color: "#FFFFFF",
          padding: 32,
          marginBottom: 36,
          display: "grid",
          gap: 14,
        }}
        className="tech-grid-dark"
      >
        <span className="eyebrow">АХЛАХ МЕХАНИКИЙН ЗӨВЛӨГӨӨ · AODE SERVICE</span>
        <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#FFFFFF" }}>
          15+ ЖИЛИЙН ТУРШЛАГАТАЙ ЗАСВАРЫН БАГИЙН ТЕХНИКИЙН ЗӨВЛӨГӨӨ
        </h2>
        <p style={{ margin: 0, maxWidth: 740, fontSize: 14, color: "rgba(255,255,255,0.8)", lineHeight: 1.7 }}>
          АОДЭ ХХК-ийн Улаанбаатар (АОДЭ Центр), Заамар, Цагаан хад, Таван толгойн иж бүрэн
          тоноглогдсон засварын төвүүд баталгаат болон төлбөрт засвар, 24 цагийн дуудлагын
          үйлчилгээг үзүүлж байна. Сэлбэгийн OEM код тулгах, улирлын масло ба шүүрийн багц
          сонгоход манай инженерүүдээс шууд зөвлөгөө авна уу.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
          <Link href="/inquiry" className="btn btn-primary">
            <Wrench size={15} /> Инженерээс сэлбэг асуух
          </Link>
          <a
            href={catalog.shop.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-light"
          >
            <Youtube size={16} /> Албан ёсны видео танилцуулга
          </a>
          <a
            href={catalog.shop.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-light"
          >
            Facebook (AODEhowo) <ExternalLink size={14} />
          </a>
        </div>
      </section>

      {/* Practical OEM Ordering Checklist */}
      <section style={{ marginBottom: 44 }}>
        <h2 style={{ fontSize: 24, marginBottom: 16 }}>Сэлбэг захиалахад анхаарах 3 алхам</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {[
            {
              step: "01",
              title: "OEM / Part Number тулгах",
              body: "Хуучин сэлбэг дээрх WG, VG, AZ, DZ, 712W, 812W эсвэл JX/PL үйлдвэрийн кодыг хайлтын хэсэгт оруулснаар яг таарах эд ангийг алдаагүй олно.",
            },
            {
              step: "02",
              title: "Техникийн загвараар шүүх",
              body: "HOWO 336, HOWO 371, HOWO T7H, XCMG ковш, Weichai WD615/WP10/WP12 загварууд нь хоорондоо ялгаатай эд ангитай тул загвараа заавал нягтална уу.",
            },
            {
              step: "03",
              title: "Улирлын үйлчилгээний багц сонгох",
              body: "Өвөл, зун, улирлын маслын болон шүүрийн багцуудыг иж бүрдлээр авснаар хөдөлгүүрийн элэгдлийг бууруулж, үнийн хэмнэлт эдэлнэ.",
            },
          ].map((tip) => (
            <div
              key={tip.step}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--accent)",
                padding: 20,
                display: "grid",
                gap: 8,
              }}
            >
              <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>
                STEP {tip.step}
              </span>
              <h3 style={{ fontSize: 18, textTransform: "none" }}>{tip.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--steel)", lineHeight: 1.6 }}>
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Official aode.mn Posts */}
      {catalog.posts.length > 0 && (
        <section>
          <span className="eyebrow">AODE.MN АЛБАН ЁСНЫ НИЙТЛЭЛҮҮД</span>
          <h2 style={{ fontSize: 26, marginTop: 4, marginBottom: 18 }}>
            Мэдээ, арга хэмжээ ба нийтлэл
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 18,
            }}
          >
            {catalog.posts.map((post) => (
              <article
                key={post.id}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ aspectRatio: "16 / 9", background: "var(--charcoal)", overflow: "hidden" }}>
                  <img
                    src={post.image || "/images/warehouse-parts.jpg"}
                    alt={post.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)" }}>
                    <span className="eyebrow">{post.sourcePlatform}</span>
                    <span>{post.date.slice(0, 10)}</span>
                  </div>
                  <h3 style={{ fontSize: 18, textTransform: "none", lineHeight: 1.35 }}>
                    {post.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--steel)", flex: 1 }}>
                    {post.excerpt}
                  </p>
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "var(--accent)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    Эх нийтлэл үзэх (aode.mn) <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
