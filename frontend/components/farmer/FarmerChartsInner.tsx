"use client";
// This file is imported dynamically (ssr:false) so recharts can use window
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Data ─── */
const revenueData = [
  { month: "T10", revenue: 3200000 },
  { month: "T11", revenue: 5800000 },
  { month: "T12", revenue: 4100000 },
  { month: "T1",  revenue: 7500000 },
  { month: "T2",  revenue: 6200000 },
  { month: "T3",  revenue: 9100000 },
];

const weeklyData = [
  { day: "T2", revenue: 800000 },
  { day: "T3", revenue: 1200000 },
  { day: "T4", revenue: 600000 },
  { day: "T5", revenue: 2100000 },
  { day: "T6", revenue: 1800000 },
  { day: "T7", revenue: 3200000 },
  { day: "CN", revenue: 900000 },
];

const productData = [
  { name: "Sầu riêng",  value: 4950000, color: "#22c55e" },
  { name: "Điều rang",  value: 4500000, color: "#16a34a" },
  { name: "Bơ Sáp",     value: 3600000, color: "#4ade80" },
  { name: "Tiêu sọ",    value: 2500000, color: "#86efac" },
  { name: "Cà phê",     value: 660000,  color: "#bbf7d0" },
];

function fmtMoney(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`;
  return n.toLocaleString("vi-VN");
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-bold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color || "#22c55e" }} className="font-semibold">
          Doanh thu: {Number(p.value).toLocaleString("vi-VN")}đ
        </p>
      ))}
    </div>
  );
}

interface Props { activeChart: "revenue" | "weekly" | "products"; }

export default function FarmerChartsInner({ activeChart }: Props) {
  return (
    <AnimatePresence mode="wait">

      {/* 6-month area chart */}
      {activeChart === "revenue" && (
        <motion.div key="revenue" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
          <div className="mb-3 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 inline-block" /> Doanh thu (đ)
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={fmtMoney} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone" dataKey="revenue"
                stroke="#22c55e" strokeWidth={2.5}
                fill="url(#colorRev)"
                dot={{ r: 4, fill: "#22c55e", strokeWidth: 2, stroke: "#fff" }}
                activeDot={{ r: 6, fill: "#22c55e" }}
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "Cao nhất",    value: "9.1Mđ",  sub: "Tháng 3",  col: "text-green-600 dark:text-green-400" },
              { label: "Tăng trưởng",value: "+47%",    sub: "vs T10",   col: "text-blue-600 dark:text-blue-400" },
              { label: "Trung bình",  value: "6.0Mđ",  sub: "/tháng",   col: "text-gray-700 dark:text-gray-300" },
            ].map((s, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-3 text-center">
                <p className={`text-sm font-bold ${s.col}`}>{s.value}</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold">{s.label}</p>
                <p className="text-[9px] text-gray-400">{s.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Weekly bar chart */}
      {activeChart === "weekly" && (
        <motion.div key="weekly" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">Doanh thu 7 ngày gần nhất</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={fmtMoney} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(34,197,94,0.06)" }} />
              <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                {weeklyData.map((_, i) => (
                  <Cell key={i} fill={i === 5 ? "#16a34a" : "#22c55e"} opacity={i === 5 ? 1 : 0.78} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "Tốt nhất",  value: "3.2Mđ", day: "Thứ 7",  col: "text-primary-600 dark:text-primary-400" },
              { label: "Tổng tuần", value: "10.6Mđ",day: "7 ngày", col: "text-blue-600 dark:text-blue-400" },
              { label: "TB/ngày",   value: "1.5Mđ", day: "",       col: "text-gray-700 dark:text-gray-300" },
            ].map((s, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-3 text-center">
                <p className={`text-sm font-bold ${s.col}`}>{s.value}</p>
                <p className="text-[10px] text-gray-500 font-semibold">{s.label}</p>
                <p className="text-[9px] text-gray-400">{s.day}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Products donut */}
      {activeChart === "products" && (
        <motion.div key="products" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">Tỷ trọng doanh thu theo sản phẩm</p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Donut */}
            <div className="shrink-0">
              <ResponsiveContainer width={190} height={190}>
                <PieChart>
                  <Pie
                    data={productData} cx="50%" cy="50%"
                    innerRadius={52} outerRadius={82}
                    paddingAngle={3} dataKey="value" stroke="none"
                    isAnimationActive={true}
                  >
                    {productData.map((entry, i) => (
                      <Cell key={`cell-${i}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [`${Number(val).toLocaleString("vi-VN")}đ`, "Doanh thu"]}
                    contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend + progress bars */}
            <div className="flex-1 w-full space-y-2.5">
              {productData.map((p, i) => {
                const total = productData.reduce((acc, d) => acc + d.value, 0);
                const pct   = Math.round((p.value / total) * 100);
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: p.color }} />
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 dark:text-gray-500">{fmtMoney(p.value)}đ</span>
                        <span className="text-[10px] font-bold text-gray-500 w-7 text-right">{pct}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, delay: i * 0.08 }}
                        className="h-full rounded-full"
                        style={{ background: p.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}
