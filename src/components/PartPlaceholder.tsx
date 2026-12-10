import type { PlaceholderCategory } from "@/lib/types";

const LABELS: Record<PlaceholderCategory, string> = {
  engine: "ХӨДӨЛГҮҮРИЙН СЭЛБЭГ",
  transmission: "ХУРДНЫ ХАЙРЦАГ / РЕДУКТОР",
  brake_air: "ТООРМОС / ХИЙН СИСТЕМ",
  chassis: "ЯВАХ ЭД АНГИ",
  cabin: "КАБИН / ГАДНА ЭД АНГИ",
  electrical: "ЦАХИЛГААН СИСТЕМ",
  cooling: "ХӨРГӨЛТИЙН СИСТЕМ",
  tire: "ДУГУЙ / ОБУД",
  oil_filter: "ТОС ТОСОЛГОО / ШҮҮР",
  trailer: "ЧИРГҮҮЛИЙН СЭЛБЭГ",
  bundle: "ҮЙЛЧИЛГЭЭНИЙ БАГЦ",
  general: "ТЕХНИКИЙН СЭЛБЭГ",
};

/**
 * Neutral category-specific industrial technical schematic placeholder.
 * Never shows internal admin verification warnings to storefront shoppers.
 */
export function PartPlaceholder({
  category = "general",
  sku,
  compact = false,
}: {
  category?: PlaceholderCategory;
  sku?: string | null;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: compact ? 4 : 8,
        background:
          "linear-gradient(135deg, #F4F6F8 0%, #EBEEF2 100%)",
        backgroundImage:
          "radial-gradient(rgba(17, 20, 24, 0.08) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
        color: "#4A535E",
        padding: compact ? 8 : 16,
        textAlign: "center",
      }}
    >
      <svg
        width={compact ? 34 : 54}
        height={compact ? 34 : 54}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        aria-hidden="true"
        style={{ opacity: 0.72 }}
      >
        {category === "tire" ? (
          <>
            <circle cx="32" cy="32" r="23" />
            <circle cx="32" cy="32" r="11" />
            <circle cx="32" cy="32" r="4" />
            <path d="M32 9v6M32 49v6M9 32h6M49 32h6M16 16l4 4M44 44l4 4M48 16l-4 4M20 44l-4 4" />
          </>
        ) : category === "oil_filter" || category === "bundle" ? (
          <>
            <rect x="18" y="14" width="28" height="38" rx="2" />
            <path d="M24 14v-4h16v4M18 24h28M18 42h28" />
            <path d="M32 28c-3 4-5 6.2-5 8.5a5 5 0 0 0 10 0c0-2.3-2-4.5-5-8.5Z" />
          </>
        ) : category === "engine" || category === "transmission" ? (
          <>
            <circle cx="28" cy="34" r="12" />
            <circle cx="28" cy="34" r="4" />
            <circle cx="46" cy="22" r="7" />
            <path d="M28 18v4M28 46v4M12 34h4M40 34h4M17 23l3 3M36 42l3 3M39 23l-3 3M20 42l-3 3" />
          </>
        ) : category === "brake_air" ? (
          <>
            <circle cx="32" cy="32" r="20" />
            <circle cx="32" cy="32" r="8" />
            <path d="M44 16l6 6v20l-6 6" strokeWidth="2.4" />
          </>
        ) : category === "electrical" ? (
          <>
            <rect x="14" y="18" width="36" height="28" rx="2" />
            <path d="M22 18v-4h6v4M36 18v-4h6v4M33 24l-5 9h6l-3 7" />
          </>
        ) : (
          <>
            <path d="M12 22h40v20H12z" />
            <circle cx="22" cy="32" r="4" />
            <circle cx="42" cy="32" r="4" />
            <path d="M26 32h12M18 16h28M18 48h28" />
          </>
        )}
      </svg>

      {!compact && (
        <>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#4A535E",
            }}
          >
            {LABELS[category]}
          </div>
          {sku && (
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11,
                fontWeight: 600,
                padding: "2px 8px",
                background: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(17,20,24,0.14)",
                color: "#111418",
              }}
            >
              OEM: {sku}
            </div>
          )}
        </>
      )}
    </div>
  );
}
