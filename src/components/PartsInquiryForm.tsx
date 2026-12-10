"use client";

import { useState } from "react";
import { Check, Copy, Mail, Phone, Upload } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function PartsInquiryForm({ compact = false }: { compact?: boolean }) {
  const [brand, setBrand] = useState("SINOTRUK / HOWO");
  const [model, setModel] = useState("");
  const [partName, setPartName] = useState("");
  const [oemNumber, setOemNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [photoName, setPhotoName] = useState<string>("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedMessage = [
    `[AODE PARTS — СЭЛБЭГ ХАЙЛГАХ ХҮСЭЛТ]`,
    `Машины брэнд: ${brand}`,
    `Загвар: ${model || "Тодорхойгүй"}`,
    `Сэлбэгийн нэр: ${partName}`,
    `OEM / Сэлбэгийн дугаар: ${oemNumber || "Байхгүй"}`,
    `Холбогдох утас: ${phone}`,
    photoName ? `Хуучин сэлбэгийн зураг: ${photoName} (имэйл эсвэл Facebook чатаар хавсаргана)` : "",
    notes ? `Нэмэлт тайлбар: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${catalog.shop.email}?subject=${encodeURIComponent(
    `Сэлбэг хайлгаж өгөх: ${partName || oemNumber || brand}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        padding: compact ? 22 : 28,
      }}
    >
      {ready ? (
        <div style={{ display: "grid", gap: 14 }}>
          <span className="eyebrow">ХҮСЭЛТИЙН МЭДЭЭЛЭЛ БЭЛТГЭГДЛЭЭ</span>
          <h3 style={{ fontSize: 22 }}>Борлуулалтын инженер рүү шууд илгээх</h3>
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--steel)" }}>
            Манай онлайн системд автомат CRM хүлээн авагч холбогдоогүй тул таны бөглөсөн
            мэдээллийг доорх албан ёсны сувгуудаар шууд илгээнэ үү (хуучин сэлбэгийн зургийг
            хавсаргах боломжтой):
          </p>
          <pre
            className="font-mono"
            style={{
              margin: 0,
              padding: 14,
              background: "var(--surface-subtle)",
              border: "1px solid var(--border)",
              fontSize: 12,
              whiteSpace: "pre-wrap",
              lineHeight: 1.6,
            }}
          >
            {formattedMessage}
          </pre>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href={mailtoHref} className="btn btn-primary">
              <Mail size={15} /> Имэйлээр илгээх ({catalog.shop.email})
            </a>
            <a
              href={catalog.shop.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark"
            >
              Facebook (AODEhowo) руу илгээх
            </a>
            <a href={`tel:${catalog.shop.phone}`} className="btn btn-outline">
              <Phone size={15} /> {catalog.shop.phone}
            </a>
            <button type="button" onClick={handleCopy} className="btn btn-outline">
              {copied ? <Check size={15} /> : <Copy size={15} />}{" "}
              {copied ? "Хуулагдлаа" : "Текст хуулах"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setReady(false)}
            style={{
              justifySelf: "start",
              background: "none",
              border: "none",
              color: "var(--accent)",
              fontSize: 12.5,
              fontWeight: 700,
              padding: 0,
            }}
          >
            ← Мэдээлэл засах
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setReady(true);
          }}
          style={{ display: "grid", gap: 14 }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 12,
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Машины брэнд *
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                style={{
                  width: "100%",
                  height: 42,
                  padding: "0 10px",
                  border: "1px solid var(--border-strong)",
                  background: "#FFFFFF",
                  fontSize: 13.5,
                }}
              >
                <option value="SINOTRUK / HOWO">SINOTRUK / HOWO</option>
                <option value="XCMG">XCMG</option>
                <option value="CIMC">CIMC</option>
                <option value="WEICHAI">WEICHAI</option>
                <option value="SHANTUI">SHANTUI</option>
                <option value="Бусад">Бусад</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Машины загвар *
              </label>
              <input
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="Ж: HOWO 336, HOWO 371, T7H, LW500FN"
                style={{
                  width: "100%",
                  height: 42,
                  padding: "0 12px",
                  border: "1px solid var(--border-strong)",
                  fontSize: 13.5,
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 12,
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Сэлбэгийн нэр *
              </label>
              <input
                required
                value={partName}
                onChange={(e) => setPartName(e.target.value)}
                placeholder="Ж: Агаар шүүгч, урд цапны холхивч..."
                style={{
                  width: "100%",
                  height: 42,
                  padding: "0 12px",
                  border: "1px solid var(--border-strong)",
                  fontSize: 13.5,
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                OEM / Сэлбэгийн дугаар
              </label>
              <input
                value={oemNumber}
                onChange={(e) => setOemNumber(e.target.value)}
                placeholder="Ж: WG9719720001 (байвал)"
                className="font-mono"
                style={{
                  width: "100%",
                  height: 42,
                  padding: "0 12px",
                  border: "1px solid var(--border-strong)",
                  fontSize: 13.5,
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 12,
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Утасны дугаар *
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="8800-XXXX"
                style={{
                  width: "100%",
                  height: 42,
                  padding: "0 12px",
                  border: "1px solid var(--border-strong)",
                  fontSize: 13.5,
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Хуучин сэлбэгийн зураг (сонголтоор)
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  height: 42,
                  padding: "0 12px",
                  border: "1px dashed var(--border-strong)",
                  background: "var(--surface-subtle)",
                  fontSize: 12.5,
                  cursor: "pointer",
                  overflow: "hidden",
                }}
              >
                <Upload size={14} color="var(--accent)" />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {photoName || "Зураг сонгох (JPG/PNG)"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  style={{ display: "none" }}
                />
              </label>
            </div>
          </div>

          {photoPreview && (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={photoPreview}
                alt="Сэлбэгийн зураг"
                style={{ width: 64, height: 64, objectFit: "cover", border: "1px solid var(--border)" }}
              />
              <span style={{ fontSize: 12, color: "var(--muted)" }}>
                Зураг сонгогдлоо: <strong>{photoName}</strong>
              </span>
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
              Нэмэлт мэдээлэл
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Тоо ширхэг, орон нутгийн хүргэлт эсвэл техникийн дэлгэрэнгүй"
              style={{
                width: "100%",
                padding: "9px 12px",
                border: "1px solid var(--border-strong)",
                fontSize: 13.5,
              }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ minHeight: 46 }}>
            Хүсэлт бэлтгэх →
          </button>
        </form>
      )}
    </div>
  );
}
