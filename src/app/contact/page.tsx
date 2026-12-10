import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { PartsInquiryForm } from "@/components/PartsInquiryForm";

export const metadata: Metadata = {
  title: "Холбоо барих ба 4 салбарын байршил | AODE PARTS",
  description:
    "АОДЭ ХХК — Улаанбаатар БГД 20-р хороо АОДЭ Центр, Заамар, Цагаан хад, Таван толгой салбарууд. Утас: 70004411, klara@aode.mn.",
};

export default function ContactPage() {
  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">CONTACT & SERVICE CENTERS</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          ХОЛБОО БАРИХ БА САЛБАРУУД
        </h1>
      </div>

      {/* Contact Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 16,
          marginBottom: 42,
        }}
      >
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: 20, display: "grid", gap: 6 }}>
          <Phone size={20} color="var(--accent)" />
          <span className="eyebrow">УТАС</span>
          <a href={`tel:${catalog.shop.phone}`} style={{ fontSize: 20, fontWeight: 700 }}>
            {catalog.shop.phone}
          </a>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            Буцаалт / лавлах: 70004411-1, 88922639
          </div>
        </div>

        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: 20, display: "grid", gap: 6 }}>
          <Mail size={20} color="var(--accent)" />
          <span className="eyebrow">ИМЭЙЛ</span>
          <a href={`mailto:${catalog.shop.email}`} style={{ fontSize: 17, fontWeight: 700 }}>
            {catalog.shop.email}
          </a>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            Ерөнхий: {catalog.shop.corporateEmail}
          </div>
        </div>

        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: 20, display: "grid", gap: 6 }}>
          <MapPin size={20} color="var(--accent)" />
          <span className="eyebrow">ТӨВ ХАЯГ</span>
          <strong style={{ fontSize: 14.5 }}>{catalog.shop.address}</strong>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>Үйлдвэрчний гудамж</div>
        </div>

        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: 20, display: "grid", gap: 6 }}>
          <Clock size={20} color="var(--accent)" />
          <span className="eyebrow">ХҮРГЭЛТ & СУВГУУД</span>
          <strong style={{ fontSize: 14.5 }}>УБ Хүргэлт: 09:00 – 16:00</strong>
          <a
            href={catalog.shop.facebookUrl}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 12.5, fontWeight: 700, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: 4 }}
          >
            Facebook (AODEhowo) <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* 4 Official Branches */}
      <section id="branches" style={{ marginBottom: 48 }}>
        <span className="eyebrow">4 OFFICIAL BRANCHES</span>
        <h2 style={{ fontSize: 28, marginTop: 4, marginBottom: 18 }}>
          Салбаруудын байршил ба хүчин чадал
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {catalog.branches.map((br) => (
            <div
              key={br.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--graphite)",
                padding: 20,
                display: "grid",
                gap: 7,
              }}
            >
              <span className="eyebrow">{br.region}</span>
              <h3 style={{ fontSize: 18, textTransform: "none" }}>{br.name}</h3>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{br.address}</div>
              <div style={{ fontSize: 12.5, color: "var(--steel)" }}>{br.area}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{br.capacity}</div>
              <div style={{ fontSize: 12, color: "var(--graphite)", paddingTop: 6, borderTop: "1px solid var(--border)" }}>
                Утас: <strong>{br.phone}</strong> · {br.hours}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section>
        <span className="eyebrow">DIRECT INQUIRY</span>
        <h2 style={{ fontSize: 28, marginTop: 4, marginBottom: 16 }}>
          Сэлбэгийн үнийн санал эсвэл техникийн хүсэлт илгээх
        </h2>
        <PartsInquiryForm />
      </section>
    </div>
  );
}
