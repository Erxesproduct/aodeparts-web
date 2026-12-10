import rawCatalog from "@/data/catalog.json";
import type { Catalog, Category, Product, ProductVariant } from "./types";

export const catalog = rawCatalog as unknown as Catalog;

const categoryMap = new Map<number, Category>();
const parentMap = new Map<number, number | null>();

function indexCategories(list: Category[], parentId: number | null = null) {
  for (const cat of list) {
    categoryMap.set(cat.id, cat);
    parentMap.set(cat.id, parentId);
    if (cat.children?.length) {
      indexCategories(cat.children, cat.id);
    }
  }
}
indexCategories(catalog.categories);

export function getRootCategories(): Category[] {
  return catalog.categories;
}

export function getCategoryById(id: number): Category | undefined {
  return categoryMap.get(id);
}

export function getCategoryTrail(id: number): Category[] {
  const trail: Category[] = [];
  let current: number | null | undefined = id;
  while (current) {
    const cat = categoryMap.get(current);
    if (!cat) break;
    trail.unshift(cat);
    current = parentMap.get(current);
  }
  return trail;
}

export function getCategoryDescendantIds(id: number): number[] {
  const root = categoryMap.get(id);
  if (!root) return [id];
  const ids = [root.id];
  const walk = (children: Category[]) => {
    for (const c of children) {
      ids.push(c.id);
      if (c.children?.length) walk(c.children);
    }
  };
  walk(root.children || []);
  return ids;
}

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getCategoryProductCount(categoryId: number): number {
  const allowed = new Set(getCategoryDescendantIds(categoryId));
  return catalog.products.filter(
    (p) => allowed.has(p.categoryId) || p.categoryIds.some((id) => allowed.has(id))
  ).length;
}

export interface EffectivePricing {
  currentPrice: number | null;
  originalPrice: number | null;
  isOnSale: boolean;
  discountPercent: number;
}

export function getEffectivePricing(
  item: Pick<Product | ProductVariant, "price" | "salePrice" | "saleStartsAt" | "saleEndsAt">
): EffectivePricing {
  const base = item.price;
  const sale = item.salePrice;
  if (base === null) {
    return { currentPrice: null, originalPrice: null, isOnSale: false, discountPercent: 0 };
  }
  if (sale !== null && sale > 0 && sale < base) {
    const now = Date.now();
    const afterStart = !item.saleStartsAt || Date.parse(item.saleStartsAt) <= now;
    const beforeEnd = !item.saleEndsAt || Date.parse(item.saleEndsAt) >= now;
    if (afterStart && beforeEnd) {
      return {
        currentPrice: sale,
        originalPrice: base,
        isOnSale: true,
        discountPercent: Math.round(((base - sale) / base) * 100),
      };
    }
  }
  return { currentPrice: base, originalPrice: null, isOnSale: false, discountPercent: 0 };
}

export function formatMnt(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount)) return "Үнэ тодруулах";
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export interface BrandSummary {
  name: string;
  count: number;
  officialDistributor: boolean;
  tagline: string;
}

const BRAND_INFO: Record<string, { officialDistributor: boolean; tagline: string }> = {
  SINOTRUK: {
    officialDistributor: true,
    tagline: "Монгол дахь албан ёсны дистрибьютер · Хүнд даацын ачааны автомашин ба сэлбэг",
  },
  HOWO: {
    officialDistributor: true,
    tagline: "SINOTRUK HOWO 336, 371, T7H, 70, V7X загваруудын эх сэлбэгийн хангамж",
  },
  XCMG: {
    officialDistributor: true,
    tagline: "Монгол дахь албан ёсны дистрибьютер · Уул уурхай, зам барилгын ковш ба механизм",
  },
  CIMC: {
    officialDistributor: true,
    tagline: "Монгол дахь албан ёсны дистрибьютер · Давхар тавцант болон өөрөө буулгагч чиргүүл",
  },
  WEICHAI: {
    officialDistributor: false,
    tagline: "WD615, WP10, WP12 хөдөлгүүрийн шүүр, масло, үйлчилгээний багц болон сэлбэг",
  },
  SHANTUI: {
    officialDistributor: true,
    tagline: "Монгол дахь албан ёсны дистрибьютер · Зам барилгын хүнд механизм",
  },
  ADVANCE: {
    officialDistributor: false,
    tagline: "Хүнд даацын болон уурхайн дугуйн нийлүүлэлт",
  },
  AODE: {
    officialDistributor: false,
    tagline: "АОДЭ ХХК-ийн улирлын болон үйлчилгээний иж бүрэн сэлбэгийн багц",
  },
};

export function getVerifiedBrands(): BrandSummary[] {
  const counts = new Map<string, number>();
  for (const p of catalog.products) {
    if (!p.brand) continue;
    counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      officialDistributor: BRAND_INFO[name]?.officialDistributor ?? false,
      tagline: BRAND_INFO[name]?.tagline ?? "Каталогт баталгаажсан бүтээгдэхүүн",
    }));
}

export interface MachineModelSummary {
  name: string;
  brandGroup: string;
  count: number;
  withImagesCount: number;
}

const MODEL_BRAND_GROUP: Record<string, string> = {
  "HOWO 336": "SINOTRUK / HOWO",
  "HOWO 371": "SINOTRUK / HOWO",
  "HOWO T7H": "SINOTRUK / HOWO",
  "HOWO 70": "SINOTRUK / HOWO",
  "HOWO V7X": "SINOTRUK / HOWO",
  "SINOTRUK MAN": "SINOTRUK",
  SINOTRUK: "SINOTRUK",
  "XCMG Ковш": "XCMG",
  "Weichai WD615": "WEICHAI",
  "Weichai WP10": "WEICHAI",
  "Weichai WP12": "WEICHAI",
  "Weichai Хөдөлгүүр": "WEICHAI",
  "CIMC Чиргүүл": "CIMC",
};

export function getVerifiedMachineModels(): MachineModelSummary[] {
  const counts = new Map<string, { count: number; withImages: number }>();
  for (const p of catalog.products) {
    for (const m of p.machineModels) {
      const cur = counts.get(m) || { count: 0, withImages: 0 };
      cur.count += 1;
      if (p.thumbnail) cur.withImages += 1;
      counts.set(m, cur);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1].count - a[1].count)
    .map(([name, stat]) => ({
      name,
      brandGroup: MODEL_BRAND_GROUP[name] || "SINOTRUK / HOWO",
      count: stat.count,
      withImagesCount: stat.withImages,
    }));
}

export function getDistinctTireSizes(): string[] {
  const set = new Set<string>();
  for (const p of catalog.products) {
    if (p.tireSize) set.add(p.tireSize);
  }
  return [...set].sort();
}

export function getDistinctOilGrades(): string[] {
  const set = new Set<string>();
  for (const p of catalog.products) {
    if (p.oilGrade) set.add(p.oilGrade);
  }
  return [...set].sort();
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const candidates = catalog.products.filter((p) => p.id !== product.id);
  const scored = candidates.map((p) => {
    let score = 0;
    if (p.categoryId === product.categoryId && product.categoryId > 0) score += 4;
    const sharedModels = p.machineModels.filter((m) => product.machineModels.includes(m));
    score += sharedModels.length * 3;
    if (p.brand && p.brand === product.brand) score += 2;
    if (p.thumbnail) score += 2;
    return { product: p, score };
  });
  return scored
    .filter((s) => s.score >= 4)
    .sort((a, b) => b.score - a.score || (b.product.price ?? 0) - (a.product.price ?? 0))
    .slice(0, limit)
    .map((s) => s.product);
}

/**
 * Deduplicated homepage collections — guarantees zero repeated products across homepage sections.
 */
export function getHomepageSections() {
  const used = new Set<number>();

  const take = (list: Product[], count: number) => {
    const out: Product[] = [];
    for (const p of list) {
      if (used.has(p.id)) continue;
      used.add(p.id);
      out.push(p);
      if (out.length >= count) break;
    }
    return out;
  };

  // 1. Maintenance & Oil Bundles (Category 266735 or "багц" in name, prioritizing imaged kits)
  const bundlePool = catalog.products
    .filter((p) => p.categoryId === 266735 || /багц/i.test(p.name))
    .sort((a, b) => Number(Boolean(b.thumbnail)) - Number(Boolean(a.thumbnail)));
  const bundles = take(bundlePool, 4);

  // 2. Tires & Rims (Category 221591 & descendants)
  const tireCatIds = new Set(getCategoryDescendantIds(221591));
  const tirePool = catalog.products
    .filter(
      (p) =>
        (tireCatIds.has(p.categoryId) || p.categoryIds.some((id) => tireCatIds.has(id))) &&
        Boolean(p.thumbnail)
    )
    .sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  const tires = take(tirePool, 4);

  // 3. Featured Heavy-Duty Parts (imaged, distinct major assemblies, with OEM SKUs & verified models)
  const featuredPool = catalog.products
    .filter(
      (p) =>
        Boolean(p.thumbnail) &&
        Boolean(p.sku) &&
        p.machineModels.length > 0 &&
        (p.price ?? 0) >= 60000
    )
    .sort((a, b) => {
      const fDiff = Number(b.featured) - Number(a.featured);
      if (fDiff !== 0) return fDiff;
      const mDiff = b.images.length - a.images.length;
      if (mDiff !== 0) return mDiff;
      return (b.price ?? 0) - (a.price ?? 0);
    });
  const featuredParts = take(featuredPool, 8);

  // 4. High-Demand Service & Replacement Parts (filters, brakes, electrical, chassis, cabin — imaged)
  const popularPool = catalog.products
    .filter(
      (p) =>
        Boolean(p.thumbnail) &&
        Boolean(p.sku) &&
        (p.price ?? 0) >= 15000 &&
        (p.price ?? 0) <= 650000
    )
    .sort((a, b) => Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0"));
  const popularParts = take(popularPool, 8);

  return {
    featuredParts,
    tires,
    bundles,
    popularParts,
  };
}
