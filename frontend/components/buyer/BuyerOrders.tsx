"use client";
import { useState } from "react";
import {
  Package, Truck, CheckCircle2, Clock, MapPin, ChevronDown,
  ChevronUp, AlertCircle, ShoppingBag, Sparkles, Phone
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

/* ─── Mock data dùng ảnh local đúng loại nông sản ─── */
const buyerOrdersDataset = [
  {
    id: "B1024",
    product: "Sầu riêng Ri6 rụng gốc (5kg)",
    farmer: "Ông Bảy Sầu Riêng",
    farmerPhone: "0901.234.567",
    location: "Cai Lậy, Tiền Giang",
    total: 425000,
    status: "delivering",
    date: "25/03/2026",
    image: "/images/saurieng.png",
    trackingCode: "GHTK-2048931",
    estimatedDelivery: "27/03/2026",
    steps: [
      { id: 1, title: "Đơn hàng đã đặt", desc: "Bạn đã đặt hàng thành công", time: "08:21 · 25/03", done: true, active: false },
      { id: 2, title: "Người bán xác nhận", desc: "Ông Bảy Sầu Riêng đã xác nhận đơn hàng", time: "09:05 · 25/03", done: true, active: false },
      { id: 3, title: "Đã lấy hàng", desc: "GHTK đã lấy hàng tại nông trại", time: "13:40 · 25/03", done: true, active: false },
      { id: 4, title: "Đang vận chuyển", desc: "Đơn hàng đang trên đường giao tới bạn", time: "06:00 · 26/03", done: false, active: true },
      { id: 5, title: "Giao hàng thành công", desc: "Dự kiến hoàn thành 27/03/2026", time: "", done: false, active: false },
    ]
  },
  {
    id: "B1025",
    product: "Vải thiều Lục Ngạn (2kg)",
    farmer: "HTX Vải Lục Ngạn",
    farmerPhone: "0987.654.321",
    location: "Lục Ngạn, Bắc Giang",
    total: 70000,
    status: "completed",
    date: "20/03/2026",
    image: "/images/vaithieu.png",
    trackingCode: "GHTK-1928743",
    estimatedDelivery: "22/03/2026",
    steps: [
      { id: 1, title: "Đơn hàng đã đặt", desc: "Bạn đã đặt hàng thành công", time: "10:15 · 20/03", done: true, active: false },
      { id: 2, title: "Người bán xác nhận", desc: "HTX Vải Lục Ngạn đã xác nhận", time: "11:00 · 20/03", done: true, active: false },
      { id: 3, title: "Đã lấy hàng", desc: "Shipper đã lấy hàng", time: "15:00 · 20/03", done: true, active: false },
      { id: 4, title: "Đang vận chuyển", desc: "Đơn hàng đang được vận chuyển", time: "07:30 · 21/03", done: true, active: false },
      { id: 5, title: "Giao hàng thành công", desc: "Bạn đã nhận được hàng — Cảm ơn!", time: "16:45 · 22/03", done: true, active: false },
    ]
  },
  {
    id: "B1026",
    product: "Cà phê Robusta rang mộc (1kg)",
    farmer: "Y Niê Kđơk",
    farmerPhone: "0912.345.678",
    location: "Buôn Ma Thuột, Đắk Lắk",
    total: 150000,
    status: "pending",
    date: "26/03/2026",
    image: "/images/caphe.png",
    trackingCode: "GHTK-3019283",
    estimatedDelivery: "30/03/2026",
    steps: [
      { id: 1, title: "Đơn hàng đã đặt", desc: "Bạn đã đặt hàng thành công", time: "21:07 · 26/03", done: true, active: false },
      { id: 2, title: "Chờ người bán xác nhận", desc: "Đang chờ Y Niê Kđơk xác nhận", time: "", done: false, active: true },
      { id: 3, title: "Chờ lấy hàng", desc: "Shipper sẽ đến lấy hàng sau khi xác nhận", time: "", done: false, active: false },
      { id: 4, title: "Đang vận chuyển", desc: "Đơn hàng trên đường giao đến bạn", time: "", done: false, active: false },
      { id: 5, title: "Giao hàng thành công", desc: "Dự kiến 30/03/2026", time: "", done: false, active: false },
    ]
  }
];

/* ─── Status config ─── */
type OrderStatus = "pending" | "processing" | "delivering" | "completed";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  pending:    { label: "Đang chờ",  color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-900/20", icon: <Clock size={12} /> },
  processing: { label: "Đóng gói", color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-900/20", icon: <Package size={12} /> },
  delivering: { label: "Đang giao", color: "text-blue-600 dark:text-blue-400",   bg: "bg-blue-50 dark:bg-blue-900/20",   icon: <Truck size={12} /> },
  completed:  { label: "Đã nhận",   color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900/20", icon: <CheckCircle2 size={12} /> },
};

/* ─── Main Component ─── */
export default function BuyerOrders() {
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const delivering = buyerOrdersDataset.filter(o => o.status === "delivering").length;
  const completed  = buyerOrdersDataset.filter(o => o.status === "completed").length;
  const pending    = buyerOrdersDataset.filter(o => o.status === "pending").length;

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto w-full pb-28 md:pb-10 bg-white dark:bg-gray-950 min-h-full transition-colors">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">Đơn hàng của tôi</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Theo dõi trạng thái và hành trình vận chuyển</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Đang giao", value: delivering, color: "text-blue-600 dark:text-blue-400",   bg: "bg-blue-50 dark:bg-blue-900/20",   icon: <Truck size={18}/> },
          { label: "Đã nhận",   value: completed,  color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900/20", icon: <CheckCircle2 size={18}/> },
          { label: "Đang chờ",  value: pending,    color: "text-orange-600 dark:text-orange-400",bg: "bg-orange-50 dark:bg-orange-900/20",icon: <Clock size={18}/> },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className={`${stat.bg} rounded-2xl p-3 flex flex-col items-center justify-center gap-1 border border-transparent`}
          >
            <div className={stat.color}>{stat.icon}</div>
            <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">{stat.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {buyerOrdersDataset.map((order, idx) => {
          const cfg = STATUS_CONFIG[order.status as OrderStatus] ?? STATUS_CONFIG.pending;
          const isOpen = trackingId === order.id;

          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-colors"
            >
              {/* Order Card Header */}
              <div className="flex gap-4 p-4">
                {/* Product image — local /images/ */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 relative">
                  <Image
                    src={order.image}
                    alt={order.product}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-tight line-clamp-2">
                      {order.product}
                    </h3>
                    <span className={`shrink-0 flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mb-1">
                    <MapPin size={10} className="shrink-0" /> {order.farmer} · {order.location}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-primary-600 dark:text-primary-500 text-sm">
                      {order.total.toLocaleString()}đ
                    </span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500">
                      {order.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="px-4 pb-3 flex items-center gap-3 border-t border-gray-50 dark:border-gray-800 pt-3">
                {/* Tracking code */}
                <div className="flex-1 text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1.5 truncate">
                  <Truck size={12} className="shrink-0 text-gray-400" />
                  <span className="font-mono font-semibold truncate">{order.trackingCode}</span>
                </div>

                {/* Tracking toggle button */}
                <button
                  onClick={() => setTrackingId(isOpen ? null : order.id)}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full transition-all shrink-0 ${
                    isOpen
                      ? "bg-primary-600 text-white shadow-sm"
                      : "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40"
                  }`}
                >
                  {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  {isOpen ? "Ẩn vận đơn" : "Theo dõi"}
                </button>
              </div>

              {/* ─── Tracking Timeline ─── */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">

                      {/* Tracking header */}
                      <div className="flex items-center justify-between py-3 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/40 rounded-xl flex items-center justify-center">
                            <Sparkles size={15} className="text-primary-600 dark:text-primary-400" />
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hành trình vận đơn</p>
                            <p className="font-bold text-gray-800 dark:text-white text-sm">{order.trackingCode}</p>
                          </div>
                        </div>
                        {order.estimatedDelivery && order.status !== "completed" && (
                          <div className="text-right">
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Dự kiến nhận</p>
                            <p className="text-xs font-bold text-primary-600 dark:text-primary-400">{order.estimatedDelivery}</p>
                          </div>
                        )}
                        {order.status === "completed" && (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full">
                            <CheckCircle2 size={13} /> Đã giao xong
                          </span>
                        )}
                      </div>

                      {/* Timeline steps */}
                      <div className="relative pl-7 space-y-5 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200 dark:before:bg-gray-700">
                        {order.steps.map((step) => (
                          <div key={step.id} className="relative flex items-start gap-3">
                            {/* Dot */}
                            <span
                              className={`absolute -left-[29px] mt-0.5 shrink-0 w-[14px] h-[14px] rounded-full border-2 flex items-center justify-center z-10 transition-all ${
                                step.active
                                  ? "border-primary-500 bg-white dark:bg-gray-900 shadow-[0_0_0_4px_rgba(34,197,94,0.15)]"
                                  : step.done
                                  ? "border-primary-500 bg-primary-500"
                                  : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
                              }`}
                            >
                              {step.done && !step.active && (
                                <div className="w-[5px] h-[5px] bg-white rounded-full" />
                              )}
                              {step.active && (
                                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                              )}
                            </span>

                            {/* Content */}
                            <div className="flex-1">
                              <p className={`font-semibold text-sm leading-tight ${
                                step.active
                                  ? "text-primary-600 dark:text-primary-400"
                                  : step.done
                                  ? "text-gray-800 dark:text-gray-200"
                                  : "text-gray-400 dark:text-gray-600"
                              }`}>
                                {step.title}
                              </p>
                              <p className={`text-xs mt-0.5 leading-snug ${
                                step.done || step.active ? "text-gray-500 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"
                              }`}>
                                {step.desc}
                              </p>
                              {step.time && (
                                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium mt-1 block">
                                  🕐 {step.time}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Contact farmer */}
                      <div className="mt-5 flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                        <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0">
                          <Phone size={15} className="text-primary-600 dark:text-primary-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-gray-400 dark:text-gray-500">Liên hệ người bán</p>
                          <p className="font-bold text-sm text-gray-800 dark:text-white truncate">{order.farmer}</p>
                        </div>
                        <a
                          href={`tel:${order.farmerPhone.replace(/\./g, "")}`}
                          className="shrink-0 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
                        >
                          {order.farmerPhone}
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-8 text-center text-gray-400 dark:text-gray-600">
        <div className="w-14 h-14 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-3">
          <ShoppingBag size={26} className="text-gray-300 dark:text-gray-700" />
        </div>
        <p className="text-sm font-medium">Bạn có {buyerOrdersDataset.length} đơn hàng gần đây</p>
        <p className="text-xs mt-1">Nhấn <strong>Theo dõi</strong> để xem chi tiết hành trình vận chuyển</p>
      </div>
    </div>
  );
}
