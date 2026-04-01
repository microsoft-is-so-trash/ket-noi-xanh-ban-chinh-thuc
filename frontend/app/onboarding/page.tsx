"use client";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { Leaf, ShoppingCart } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const setRole = useAppStore((state) => state.setRole);

  const handleSelectRole = (role: "farmer" | "buyer") => {
    setRole(role);
    router.push("/home");
  };

  return (
    <div className="flex-1 flex flex-col p-6 bg-gradient-to-b from-primary-50 to-white">
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-4">
            <Leaf size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Kết Nối Xanh</h1>
          <p className="text-gray-500 text-sm">Nền tảng Nông nghiệp Hàng đầu Tây Nguyên</p>
        </motion.div>

        <div className="w-full space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectRole("farmer")}
            className="w-full p-6 bg-white border-2 border-primary-500 rounded-3xl elevation-2 flex flex-col items-center gap-3 transition-colors hover:bg-primary-50 text-left"
          >
            <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
              <span className="text-2xl">🌾</span>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg text-gray-900">Tôi là Nông Dân</h3>
              <p className="text-sm text-gray-500">Bán nông sản, nhận tư vấn AI, quản lý mùa vụ.</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectRole("buyer")}
            className="w-full p-6 bg-white border-2 border-secondary-500 rounded-3xl elevation-2 flex flex-col items-center gap-3 transition-colors hover:bg-orange-50 text-left"
          >
            <div className="w-12 h-12 rounded-full bg-orange-100 text-secondary-600 flex items-center justify-center">
              <ShoppingCart size={24} />
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg text-gray-900">Tôi là Người Mua</h3>
              <p className="text-sm text-gray-500">Khám phá bản đồ nông sản, truy xuất nguồn gốc.</p>
            </div>
          </motion.button>
        </div>
      </div>
      
      <p className="text-xs text-center text-gray-400 mt-8 mb-4">
        Phiên bản Demo Hackathon v1.0
      </p>
    </div>
  );
}
