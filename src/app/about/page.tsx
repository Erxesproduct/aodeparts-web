import Link from "next/link";
import type { Metadata } from "next";
import { Building2, MapPin, Package, ShieldCheck, Wrench } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай — АОДЭ ХХК (2007 оноос) | AODE PARTS",
  description:
    "2007 оноос SINOTRUK, CIMC, XCMG, Shantui брэндийн Монгол дахь албан ёсны дистрибьютер АОДЭ ХХК-ийн түүх, засварын төв болон 4 салбар.",
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "2px solid var(--graphite)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">AODE GROUP · EST. 2007</span>
        <h1 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", marginTop: 4 }}>
          {catalog.about.title}
        </h1>
      </div>

      <div className="split-2" style={{ marginBottom: 48 }}>
        <div style={{ display: "grid", gap: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "var(--steel)", lineHeight: 1.8 }}>
            {catalog.about.content}
          </p>
          <div style={{ padding: 18, background: "var(--graphite)", color: "#FFFFFF", borderLeft: "4px solid var(--accent)" }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>АЛСЫН ХАРАА</div>
            <p style={{ margin: 0, fontSize: 14 }}>
              “Дэлхийн шилдэг үйлчилгээг нэвтрүүлж харилцагчийн байнгын сонголт байна.”
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/products" className="btn btn-primary">
              Сэлбэгийн каталог
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Холбоо барих
            </Link>
          </div>
        </div>

        <div style={{ overflow: "hidden", border: "1px solid var(--border)" }}>
          <img
            src="/images/warehouse-parts.jpg"
            alt="АОДЭ сэлбэгийн агуулах ба үйлчилгээний төв"
            style={{ width: "100%", height: 360, objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Verified Facilities */}
      <section id="facilities" style={{ marginBottom: 48 }}>
        <span className="eyebrow">INFRASTRUCTURE & CAPACITY</span>
        <h2 style={{ fontSize: 28, marginTop: 4, marginBottom: 18 }}>
          Агуулах ба засвар үйлчилгээний хүчин чадал
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {[
            { icon: Building2, value: "4,000 м²", label: "Техникийн зогсоолын талбай" },
            { icon: Wrench, value: "2,950 м²", label: "Бүрэн тоноглогдсон засвар үйлчилгээний төв" },
            { icon: Package, value: "2,160 м²", label: "Сэлбэгийн дэлгүүр" },
            { icon: ShieldCheck, value: "6,000+", label: "Нэр төрлийн сэлбэгийн нөөц (компанийн мэдээлэл)" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  padding: 22,
                  display: "grid",
                  gap: 8,
                }}
              >
                <Icon size={22} color="var(--accent)" />
                <div className="font-display" style={{ fontSize: 32 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Official Branches */}
      <section>
        <span className="eyebrow">4 OFFICIAL BRANCHES</span>
        <h2 style={{ fontSize: 28, marginTop: 4, marginBottom: 18 }}>
          Салбаруудын байршил
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: 16,
          }}
        >
          {catalog.branches.map((br) => (
            <div
              key={br.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderLeft: "4px solid var(--accent)",
                padding: 20,
                display: "grid",
                gap: 7,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 700, color: "var(--accent)" }}>
                <MapPin size={14} /> {br.region}
              </div>
              <h3 style={{ fontSize: 18, textTransform: "none" }}>{br.name}</h3>
              <div style={{ fontSize: 13, color: "var(--graphite)" }}>{br.address}</div>
              <div style={{ fontSize: 12.5, color: "var(--steel)" }}>{br.area}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{br.capacity}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
