import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Сэлбэгийн каталог (1,483 бүтээгдэхүүн) | AODE PARTS",
  description:
    "SINOTRUK, HOWO 336/371/T7H, XCMG, Weichai, CIMC хүнд даацын автомашин ба уул уурхайн техникийн сэлбэг, дугуй, тос тосолгооны багц.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: "48px 24px" }}>
          Каталог ачааллаж байна...
        </div>
      }
    >
      <CatalogBrowser />
    </Suspense>
  );
}
