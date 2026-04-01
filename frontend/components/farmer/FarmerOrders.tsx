"use client";
import { useEffect, useState } from "react";
import { fetchOrders } from "@/lib/api";
import {
  TrendingUp, Package, Users, Clock, CheckCircle2, AlertCircle,
  Truck, MapPin, ChevronDown, ChevronUp, BarChart2, PieChart as PieIcon,
  ArrowUpRight, Wallet, Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

/* ─── Chart panel — loaded client-only so recharts Cell.fill works ─── */
type ChartProps = { activeChart: "revenue" | "weekly" | "products" };
const RechartsCharts = dynamic<ChartProps>(
  () => import("./FarmerChartsInner"),
  { ssr: false, loading: () => <div className="h-[220px] bg-gray-100 dark:bg-gray-800 animate-pulse rounded-2xl" /> }
);

/* ─── Demo data ─── */
const demoOrdersDataset = [
  { id: 9991, product_title: "Cà phê Robusta rang mộc 100%",  buyer_name: "Lê Thanh Tùng (Đại lý)",    quantity: 5.5,  total_price: 660000,  created_at: new Date(Date.now() - 7200000).toISOString(),    status: "pending" },
  { id: 9992, product_title: "Tiêu sọ chùm chuẩn VietGAP",   buyer_name: "Nguyễn Thị Hoa",            quantity: 10,   total_price: 2500000, created_at: new Date(Date.now() - 86400000).toISOString(),   status: "delivering" },
  { id: 9993, product_title: "Sầu riêng Ri6 rụng gốc",       buyer_name: "Quán Sinh Tố Anh Tuấn",     quantity: 45,   total_price: 4950000, created_at: new Date(Date.now() - 172800000).toISOString(),  status: "completed" },
  { id: 9994, product_title: "Bơ Sáp 034 Bảo Lộc",           buyer_name: "Siêu thị Co.op Mart",       quantity: 120,  total_price: 3600000, created_at: new Date(Date.now() - 259200000).toISOString(),  status: "completed" },
  { id: 9995, product_title: "Hạt điều rang muối loại A",     buyer_name: "Cửa hàng Đặc sản 3 Miền",  quantity: 25,   total_price: 4500000, created_at: new Date(Date.now() - 18000000).toISOString(),   status: "processing" },
];




/* ─── Main Component ─── */
export default function FarmerOrders() {
  const [orders, setOrders]               = useState<any[]>([]);
  const [loading, setLoading]             = useState(true);
  const [trackingOrderId, setTrackingOrderId] = useState<number | null>(null);
  const [activeChart, setActiveChart]     = useState<"revenue" | "weekly" | "products">("revenue");

  useEffect(() => {
    fetchOrders("demo_farmer")
      .then(data => { setOrders([...demoOrdersDataset, ...(data || [])]); setLoading(false); })
      .catch(() => { setOrders(demoOrdersDataset); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div className="p-4 space-y-4 animate-pulse max-w-7xl mx-auto w-full">
        <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
        <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
        <div className="h-24 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
      </div>
    );
  }

  const totalRevenue   = orders.reduce((s, o) => s + o.total_price, 0);
  const totalCustomers = new Set(orders.map(o => o.buyer_name)).size;
  const completedCount = orders.filter(o => o.status === "completed").length;
  const growthPct = 47; // demo

  const getTrackingSteps = (status: string) => [
    { id: 1, title: "Đơn hàng đã đặt",    desc: "Người mua đã thanh toán",                    time: "10:00 · 24/03", done: true,  active: false },
    { id: 2, title: "Đã lấy hàng",        desc: "Shipper đã lấy hàng từ nông trại",           time: "14:30 · 24/03", done: status !== "pending" && status !== "processing", active: status === "processing" },
    { id: 3, title: "Đang trung chuyển",   desc: "Đơn hàng đến kho phân loại TP.HCM",          time: "08:15 · 25/03", done: status === "completed", active: status === "delivering" },
    { id: 4, title: "Giao thành công",    desc: "Người mua đã nhận được hàng",               time: "16:00 · 25/03", done: status === "completed",  active: status === "completed" },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto w-full pb-28 md:pb-10 bg-white dark:bg-gray-950 min-h-full transition-colors">

      {/* ══════════ KPI CARDS ══════════ */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4 tracking-tight">
          Tổng Quan Bán Hàng
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Revenue */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}
            className="col-span-2 bg-gradient-to-br from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-900 rounded-3xl p-5 text-white shadow-lg relative overflow-hidden"
          >
            <div className="flex items-start justify-between relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-1 opacity-90">
                  <Wallet size={16} />
                  <span className="text-sm font-medium">Tổng Doanh Thu</span>
                </div>
                <h3 className="text-3xl font-bold tracking-tight">
                  {totalRevenue.toLocaleString("vi-VN")}
                  <span className="text-lg opacity-80 font-normal">đ</span>
                </h3>
              </div>
              <span className="flex items-center gap-1 text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">
                <ArrowUpRight size={13} /> +{growthPct}%
              </span>
            </div>
            <p className="text-xs opacity-70 mt-2 relative z-10">So với tháng trước</p>
            <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-2xl" />
          </motion.div>

          {/* Total orders */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-4 shadow-sm flex flex-col justify-between"
          >
            <div className="w-9 h-9 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl flex items-center justify-center mb-2">
              <Package size={18} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{orders.length}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-500 font-medium">Tổng số Đơn</p>
            </div>
          </motion.div>

          {/* Customers */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-4 shadow-sm flex flex-col justify-between"
          >
            <div className="w-9 h-9 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-2">
              <Users size={18} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{totalCustomers}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-500 font-medium">Khách hàng</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ══════════ CHARTS SECTION ══════════ */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-5 shadow-sm"
      >
        {/* Chart Tabs */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-800 dark:text-white text-base flex items-center gap-2">
            <BarChart2 size={18} className="text-primary-600 dark:text-primary-400" />
            Phân Tích Tài Chính
          </h3>
          <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl gap-1">
            {[
              { key: "revenue",  label: "6 Tháng" },
              { key: "weekly",   label: "Tuần này" },
              { key: "products", label: "Sản phẩm" },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveChart(tab.key as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeChart === tab.key
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Charts rendered in separate file to fix recharts Cell colors */}
        <RechartsCharts activeChart={activeChart} />
      </motion.div>

      {/* ══════════ ORDERS LIST ══════════ */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4 tracking-tight">
          Danh Sách Đơn
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orders.map((o, idx) => {
            const status    = o.status || "pending";
            const isTracking = trackingOrderId === o.id;

            return (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.07 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm transition-all relative overflow-hidden group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 pr-3">
                    <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md mb-2 inline-block">
                      #{o.id}
                    </span>
                    <h3 className="font-bold text-gray-800 dark:text-white text-[16px] leading-tight group-hover:text-primary-600 transition-colors">
                      {o.product_title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-lg text-primary-600 dark:text-primary-500">
                      {o.total_price.toLocaleString("vi-VN")}đ
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 font-medium bg-gray-50 dark:bg-gray-800 px-2 rounded mt-1 inline-block">
                      {o.quantity}kg
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-between items-end border-t border-gray-50 dark:border-gray-800 pt-3 gap-3">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium flex items-center gap-1.5 mb-1">
                      <Users size={13} className="text-gray-400 shrink-0" /> {o.buyer_name}
                    </p>
                    <p className="text-[12px] text-gray-400 dark:text-gray-500 flex items-center gap-1.5">
                      <Clock size={12} className="shrink-0" /> {new Date(o.created_at).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setTrackingOrderId(isTracking ? null : o.id)}
                      className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                        isTracking
                          ? "bg-primary-600 text-white shadow-sm"
                          : "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40"
                      }`}
                    >
                      <Truck size={13} />
                      {isTracking ? "Ẩn" : "Vận đơn"}
                      {isTracking ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                    <StatusBadge status={status} />
                  </div>
                </div>

                {/* Tracking Timeline */}
                <AnimatePresence>
                  {isTracking && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                        <h4 className="font-bold text-gray-800 dark:text-white mb-4 text-sm flex items-center gap-2">
                          <MapPin size={15} className="text-gray-400" /> Hành trình đơn hàng
                        </h4>
                        <div className="relative pl-6 space-y-5 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100 dark:before:bg-gray-800">
                          {getTrackingSteps(status).map(step => (
                            <div key={step.id} className="relative flex items-start gap-3">
                              <span className={`absolute -left-[29px] mt-0.5 w-[14px] h-[14px] rounded-full border-2 bg-white dark:bg-gray-900 flex items-center justify-center z-10 ${
                                step.active
                                  ? "border-primary-500 shadow-[0_0_0_4px_rgba(34,197,94,0.1)]"
                                  : step.done
                                  ? "border-primary-500 bg-primary-500"
                                  : "border-gray-200 dark:border-gray-700"
                              }`}>
                                {step.done  && !step.active && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                                {step.active && <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />}
                              </span>
                              <div>
                                <h5 className={`font-semibold text-sm ${step.active ? "text-primary-600" : step.done ? "text-gray-700 dark:text-gray-200" : "text-gray-400 dark:text-gray-600"}`}>
                                  {step.title}
                                </h5>
                                <p className={`text-xs mt-0.5 ${step.active || step.done ? "text-gray-500 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"}`}>
                                  {step.desc}
                                </p>
                                {(step.done || step.active) && (
                                  <span className="text-[11px] text-gray-400 block mt-1">🕐 {step.time}</span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
    pending:    { label: "Chờ xác nhận", cls: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400", icon: <AlertCircle size={13}/> },
    processing: { label: "Chờ lấy hàng",cls: "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400", icon: <Clock size={13}/> },
    delivering: { label: "Đang giao",   cls: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",         icon: <Truck size={13}/> },
    completed:  { label: "Hoàn thành",  cls: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400",     icon: <CheckCircle2 size={13}/> },
  };
  const cfg = map[status];
  if (!cfg) return null;
  return (
    <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-[11px] whitespace-nowrap ${cfg.cls}`}>
      {cfg.icon} {cfg.label}
    </span>
  );
}
