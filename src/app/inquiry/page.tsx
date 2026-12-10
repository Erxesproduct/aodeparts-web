import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { PartsInquiryForm } from "@/components/PartsInquiryForm";

export const metadata: Metadata = {
  title: "Сэлбэг хайлгаж өгөх хүсэлт | AODE PARTS",
  description:
    "OEM дугаар, машины загвар эсвэл хуучин сэлбэгийн зургаар АОДЭ ХХК-ийн агуулах ба каталогоос сэлбэг хайлгаж захиалах.",
};

export default function InquiryPage() {
  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">OEM PARTS INQUIRY SERVICE</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          СЭЛБЭГЭЭ ОЛЖ ЧАДАХГҮЙ БАЙНА УУ?
        </h1>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--muted)", maxWidth: 680 }}>
          Техникийн брэнд, загвар, OEM дугаар болон хуучин сэлбэгийн зургийг илгээж манай
          мэргэжилтнүүдээр тохирох сэлбэгийг шалгуулна уу.
        </p>
      </div>

      <div className="split-2" style={{ alignItems: "start" }}>
        <PartsInquiryForm />

        <div style={{ display: "grid", gap: 18 }}>
          <div style={{ overflow: "hidden", border: "1px solid var(--border)" }}>
            <img
              src="/images/warehouse-parts.jpg"
              alt="АОДЭ сэлбэгийн агуулах"
              style={{ width: "100%", height: 240, objectFit: "cover" }}
            />
          </div>
          <div
            style={{
              background: "var(--graphite)",
              color: "#FFFFFF",
              padding: 24,
              display: "grid",
              gap: 12,
            }}
          >
            <span className="eyebrow">ШУУД ХОЛБОО БАРИХ</span>
            <h2 style={{ fontSize: 22, color: "#FFFFFF" }}>АОДЭ Сэлбэгийн борлуулалтын алба</h2>
            <a
              href={`tel:${catalog.shop.phone}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 700 }}
            >
              <Phone size={16} color="var(--accent)" /> {catalog.shop.phone}
            </a>
            <a
              href={`mailto:${catalog.shop.email}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}
            >
              <Mail size={15} color="var(--accent)" /> {catalog.shop.email}
            </a>
            <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255,255,255,0.72)" }}>
              Хаяг: {catalog.shop.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
