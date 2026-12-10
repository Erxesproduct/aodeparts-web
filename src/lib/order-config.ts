import type { DeliveryZoneId, OrderStatusCode } from "./types";

export interface DeliveryZoneConfig {
  id: DeliveryZoneId;
  title: string;
  shortLabel: string;
  areas: string;
  window: string;
  freeThresholdMnt: number | null;
  baseFeeMnt: number | null; // null = coordinated with dispatch/admin
  notes: string;
}

/**
 * Verified directly from aodeparts.com live store configuration (Shop ID 27031):
 * - delivery_rule: "Улаанбаатар хот дотор 09:00-16:00 цагийн хооронд Баруун тийшээ Драгон, 22 товчоо, Нисэх, Яармаг, Зүүн тийшээ Нарантуул, Офицер, Тэнгэр плаза хүртэл хүргэлт хийнэ."
 * - delivery_options[0]: "Аодэ ХХК баруун тийш 22 товчоо нисэх /200.000 төгрөгөөс дээш/, Зүүн тийш нарантуул зах Тэнгэр плаза, Офицер /500.000 төгрөгөөс дээш/ хүртэл хүргэлт хийнэ."
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    id: "ub_west",
    title: "Улаанбаатар — Баруун бүс",
    shortLabel: "УБ Баруун бүс",
    areas: "Драгон, 22 товчоо, Нисэх, Яармаг, БГД 20-р хороо орчим",
    window: "09:00 – 16:00",
    freeThresholdMnt: 200000,
    baseFeeMnt: null,
    notes: "200,000₮ ба түүнээс дээш захиалгад үнэгүй хүргэлттэй. 200,000₮-өөс доош захиалгыг АОДЭ Центрээс авах эсвэл хүргэлтийн нөхцөлийг утсаар тодруулна.",
  },
  {
    id: "ub_east",
    title: "Улаанбаатар — Зүүн бүс",
    shortLabel: "УБ Зүүн бүс",
    areas: "Нарантуул зах, Офицер, Тэнгэр плаза хүртэл",
    window: "09:00 – 16:00",
    freeThresholdMnt: 500000,
    baseFeeMnt: null,
    notes: "500,000₮ ба түүнээс дээш захиалгад үнэгүй хүргэлттэй. 500,000₮-өөс доош захиалгыг АОДЭ Центрээс авах эсвэл хүргэлтийн нөхцөлийг утсаар тодруулна.",
  },
  {
    id: "pickup_aode_center",
    title: "АОДЭ Центрээс өөрөө авах",
    shortLabel: "Салбараас авах",
    areas: "Улаанбаатар, БГД – 20р хороо, Үйлдвэрчний гудамж, АОДЭ ЦЕНТР",
    window: "Даваа–Бямба 09:00 – 18:00",
    freeThresholdMnt: 0,
    baseFeeMnt: 0,
    notes: "Төлбөр 100% баталгаажсаны дараа сэлбэгийн дэлгүүрээс шууд олгоно.",
  },
  {
    id: "countryside_cargo",
    title: "Орон нутаг / Уурхайн тээвэр",
    shortLabel: "Орон нутаг",
    areas: "Заамар, Цагаан хад, Таван толгой болон бусад аймаг, уурхайн чиглэл",
    window: "Тээврийн хуваарийн дагуу",
    freeThresholdMnt: null,
    baseFeeMnt: null,
    notes: "Орон нутгийн унаа, уурхайн хангамжийн тээвэрт хүргэж өгөх нөхцөлийг борлуулалтын ажилтантай (70004411) тохиролцоно.",
  },
];

export interface OrderStatusMeta {
  code: OrderStatusCode;
  label: string;
  description: string;
  badgeBg: string;
  badgeText: string;
}

export const ORDER_STATUSES: Record<OrderStatusCode, OrderStatusMeta> = {
  pending_payment: {
    code: "pending_payment",
    label: "Төлбөр хүлээгдэж буй",
    description: "Захиалсан барааны төлбөр 100% төлөгдсөний дараа захиалга баталгаажна.",
    badgeBg: "#FFF7ED",
    badgeText: "#C2410C",
  },
  confirmed: {
    code: "confirmed",
    label: "Баталгаажсан",
    description: "Төлбөр баталгаажиж, агуулахын бэлтгэл рүү шилжсэн.",
    badgeBg: "#ECFDF5",
    badgeText: "#047857",
  },
  preparing: {
    code: "preparing",
    label: "Агуулахад бэлтгэж буй",
    description: "Сэлбэгийн OEM код болон тоо ширхэгийг шалгаж савлаж байна.",
    badgeBg: "#EFF6FF",
    badgeText: "#1D4ED8",
  },
  out_for_delivery: {
    code: "out_for_delivery",
    label: "Хүргэлтэд гарсан",
    description: "Улаанбаатар хотын 09:00–16:00 цагийн хүргэлтийн ээлжинд гарсан.",
    badgeBg: "#FEF3C7",
    badgeText: "#B45309",
  },
  ready_for_pickup: {
    code: "ready_for_pickup",
    label: "Авахад бэлэн",
    description: "АОДЭ Центр (БГД 20-р хороо) сэлбэгийн дэлгүүрээс авахад бэлэн.",
    badgeBg: "#F0FDF4",
    badgeText: "#15803D",
  },
  completed: {
    code: "completed",
    label: "Хүргэгдсэн",
    description: "Захиалга харилцагчид бүрэн хүлээлгэн өгөгдсөн.",
    badgeBg: "#F3F4F6",
    badgeText: "#111827",
  },
  exchange_requested: {
    code: "exchange_requested",
    label: "Солилцооны хүсэлт (7 хоног)",
    description: "7 хоногийн дотор АОДЭ Центрт авчирч солиулах хүсэлт бүртгэгдсэн (70004411-1 / 88922639).",
    badgeBg: "#FEF2F2",
    badgeText: "#B91C1C",
  },
};

export function evaluateDelivery(zoneId: DeliveryZoneId, subtotal: number) {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId) ?? DELIVERY_ZONES[0];

  if (zone.id === "pickup_aode_center") {
    return {
      zone,
      fee: 0 as number | null,
      qualifiesFree: true,
      shortfall: 0,
      summaryLabel: "Үнэгүй (АОДЭ Центрээс авах)",
    };
  }

  if (zone.freeThresholdMnt !== null && subtotal >= zone.freeThresholdMnt) {
    return {
      zone,
      fee: 0 as number | null,
      qualifiesFree: true,
      shortfall: 0,
      summaryLabel: `Үнэгүй хүргэлт (${zone.window})`,
    };
  }

  if (zone.freeThresholdMnt !== null && subtotal < zone.freeThresholdMnt) {
    const shortfall = zone.freeThresholdMnt - subtotal;
    return {
      zone,
      fee: null as number | null,
      qualifiesFree: false,
      shortfall,
      summaryLabel: `Хүргэлт тохиролцоно (үнэгүй босгод ${shortfall.toLocaleString("en-US")}₮ дутуу)`,
    };
  }

  return {
    zone,
    fee: null as number | null,
    qualifiesFree: false,
    shortfall: 0,
    summaryLabel: "Админтай тохиролцоно (70004411)",
  };
}
