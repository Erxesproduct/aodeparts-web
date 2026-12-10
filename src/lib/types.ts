export type PlaceholderCategory =
  | "engine"
  | "transmission"
  | "brake_air"
  | "chassis"
  | "cabin"
  | "electrical"
  | "cooling"
  | "tire"
  | "oil_filter"
  | "trailer"
  | "bundle"
  | "general";

export type ImageAuditStatus =
  | "verified_zochil"
  | "recovered_aode_mn_oem"
  | "missing_needs_verification";

export interface Category {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  isFeatured?: boolean;
  children: Category[];
}

export interface ProductVariantOption {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  options: ProductVariantOption[];
  image: string | null;
  sku: string | null;
  stock: number | null;
  price: number | null;
  salePrice: number | null;
  saleStartsAt: string | null;
  saleEndsAt: string | null;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  shortDescription?: string;
  specs: string;
  sku: string | null;
  categoryId: number;
  categoryIds: number[];
  brand: string | null;
  machineModels: string[];
  tireSize: string | null;
  oilGrade: string | null;
  volume: string | null;
  featured: boolean;
  createdAt: string;
  stock: number | null;
  price: number | null;
  salePrice: number | null;
  saleStartsAt: string | null;
  saleEndsAt: string | null;
  images: string[];
  thumbnail: string | null;
  placeholderCategory: PlaceholderCategory;
  imageStatus: ImageAuditStatus;
  imageNeedsVerification: boolean;
  variants: ProductVariant[];
  sourceUrl: string;
}

export interface CorpPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string | null;
  date: string;
  sourceUrl: string;
  sourcePlatform: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  region: string;
  address: string;
  area: string;
  capacity: string;
  phone: string;
  hours: string;
}

export interface BankAccountInfo {
  bankCode: string;
  accountNumber: string;
  accountName: string;
}

export interface ShopInfo {
  id: number;
  name: string;
  brandTitle: string;
  description: string;
  phone: string;
  supportPhones: string[];
  email: string;
  corporateEmail: string;
  address: string;
  logo: string | null;
  facebookUrl: string;
  corporateUrl: string;
  youtubeUrl: string;
  paymentRule: string;
  deliveryRule: string;
  deliveryOptionDescription: string;
  termsOfService: string;
  bankAccount: BankAccountInfo | null;
}

export interface ImageAuditSummary {
  totalProducts: number;
  verifiedOriginalImages: number;
  recoveredExactOemImages: number;
  enrichedWithExtraOfficialAngles: number;
  missingNeedsVerification: number;
}

export interface Catalog {
  importedAt: string;
  shop: ShopInfo;
  about: {
    title: string;
    foundedYear: number;
    companyStatedStockVariety: number;
    content: string;
  };
  branches: BranchInfo[];
  imageAuditSummary: ImageAuditSummary;
  categories: Category[];
  products: Product[];
  posts: CorpPost[];
}

export interface CartItem {
  productId: number;
  variantId?: string;
  variantLabel?: string;
  name: string;
  sku: string | null;
  brand: string | null;
  machineModels: string[];
  image: string | null;
  placeholderCategory: PlaceholderCategory;
  unitPrice: number;
  originalPrice: number | null;
  quantity: number;
}

export type DeliveryZoneId =
  | "ub_west"
  | "ub_east"
  | "pickup_aode_center"
  | "countryside_cargo";

export type OrderStatusCode =
  | "pending_payment"
  | "confirmed"
  | "preparing"
  | "out_for_delivery"
  | "ready_for_pickup"
  | "completed"
  | "exchange_requested";

export interface SavedOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatusCode;
  customerType: "company" | "individual";
  customerName: string;
  regNo: string;
  phone: string;
  email: string;
  address: string;
  deliveryZone: DeliveryZoneId;
  paymentMethod: "qpay" | "bank_transfer";
  note: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number | null;
  deliveryLabel: string;
  total: number;
}
