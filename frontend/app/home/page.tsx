"use client";
import { useEffect, useState, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";
import { TopBar } from "@/components/layout/TopBar";
import { BottomNav } from "@/components/layout/BottomNav";
import SSENotifications from "@/components/shared/SSENotifications";
import { Plus, AlertTriangle, Radio } from "lucide-react";

import FeedContent from "@/components/farmer/FeedContent";
import WeatherBanner from "@/components/farmer/WeatherBanner";
import UploadContent from "@/components/farmer/UploadContent";
import FarmerOrders from "@/components/farmer/FarmerOrders";
import MapTab from "@/components/buyer/MapTab";
import BuyerOrders from "@/components/buyer/BuyerOrders";
import AiTab from "@/components/shared/AiTab";
import MessagesTab from "@/components/shared/MessagesTab";
import ProfileTab from "@/components/shared/ProfileTab";

export default function HomePage() {
  const { role, initTheme } = useAppStore();
  const [currentTab, setCurrentTab] = useState(role === "farmer" ? "feed" : "map");
  const [showUpload, setShowUpload] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initTheme();
    setMounted(true);
    if (role === "farmer" && currentTab === "map") setCurrentTab("feed");
  }, [role, currentTab, initTheme]);

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-950 transition-colors text-primary-500 animate-pulse font-medium">
        Đang tải...
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full bg-white dark:bg-gray-950 relative overflow-hidden transition-colors">
      <BottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />

      <div className="flex-1 flex flex-col h-full bg-white dark:bg-gray-950 relative min-w-0 transition-colors">
        <div className="md:hidden">
          <TopBar title={getTabTitle(currentTab, role)} />
        </div>
        
        <main className={`flex-1 overflow-x-hidden relative h-full ${
          currentTab === "map" && role === "buyer"
            ? "overflow-hidden"
            : "overflow-y-auto pt-14 md:pt-0 pb-[76px] md:pb-0 scroll-smooth"
        }`}>
          {currentTab === "feed" && (
            <div className="flex flex-col xl:flex-row min-h-full bg-gray-50/50 dark:bg-gray-900/50 transition-colors">
               <div className="flex-1 w-full">
                 <div className="p-4 pb-0 w-full xl:hidden"><WeatherBanner /></div>
                 <FeedContent />
               </div>
               {/* Desktop Right Sidebar to fill empty space */}
               <div className="hidden xl:block w-96 p-8 border-l border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-900/20">
                 <div className="sticky top-8 flex flex-col">
                   <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Thời tiết Nông vụ</h3>
                   <WeatherBanner />
                   
                   <div className="mt-6 flex flex-col gap-3">
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-2xl p-4 relative overflow-hidden shadow-sm">
                         <div className="flex items-start gap-3 relative z-10">
                            <AlertTriangle className="text-red-600 dark:text-red-500 shrink-0 mt-0.5" size={20} />
                            <div>
                               <h4 className="font-bold text-red-800 dark:text-red-400 text-sm mb-1">Cảnh báo: Áp thấp nhiệt đới</h4>
                               <p className="text-xs text-red-700/80 dark:text-red-300/80 font-medium leading-relaxed">Biển Đông có khả năng hình thành bão trong 24h tới. Đề nghị bà con chủ động chằng chống nhà ươm, kho bãi.</p>
                            </div>
                         </div>
                      </div>
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/50 rounded-2xl p-4 relative overflow-hidden shadow-sm">
                         <div className="flex items-start gap-3 relative z-10">
                            <Radio className="text-yellow-600 dark:text-yellow-500 shrink-0 mt-0.5" size={20} />
                            <div>
                               <h4 className="font-bold text-yellow-800 dark:text-yellow-400 text-sm mb-1">Thông báo từ Chính quyền</h4>
                               <p className="text-xs text-yellow-700/80 dark:text-yellow-300/80 font-medium leading-relaxed">Hỗ trợ 50% chi phí giống cây trồng chịu mặn. Bà con nộp hồ sơ trước ngày 15/04/2026 tại UBND xã.</p>
                            </div>
                         </div>
                      </div>
                   </div>
                   
                   <div className="mt-6 bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-6 border border-primary-100 dark:border-primary-800/30 shadow-sm">
                     <h4 className="font-bold text-primary-800 dark:text-primary-400 mb-2">🎯 Gợi ý Nông sản Tốt</h4>
                     <p className="text-sm text-primary-600 dark:text-primary-500/80 mb-4">Các loại giống cây trồng đang vào mùa vụ, thích hợp với điều kiện thổ nhưỡng hiện tại của bạn.</p>
                     <button className="w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-all shadow-sm">
                       Khám phá ngay
                     </button>
                   </div>
                 </div>
               </div>
            </div>
          )}
          
          {currentTab === "map" && role === "buyer" && (
            <div className="absolute inset-0 md:relative md:h-full">
              <MapTab />
            </div>
          )}



          {currentTab === "ai" && (
            <AiTab />
          )}

          {/* Placeholders for unfinished tabs */}
          {currentTab === "orders" && role === "farmer" && (
             <FarmerOrders />
          )}
          {currentTab === "orders" && role === "buyer" && (
             <BuyerOrders />
          )}
           {currentTab === "messages" && (
             <MessagesTab />
          )}
           {currentTab === "profile" && (
             <ProfileTab />
          )}
        </main>

        {/* Floating Action Button (Farmer) */}
        {role === "farmer" && currentTab === "feed" && (
          <button
            onClick={() => setShowUpload(true)}
            className="absolute z-40 right-4 bottom-20 md:bottom-8 w-14 h-14 md:w-16 md:h-16 bg-primary-600 rounded-[18px] md:rounded-2xl text-white shadow-[0_8px_16px_rgba(34,197,94,0.4)] flex items-center justify-center hover:bg-primary-700 active:scale-95 transition-all"
          >
            <Plus size={28} className="md:w-8 md:h-8" />
          </button>
        )}

        {/* Upload Modal */}
        {showUpload && (
          <div className="fixed inset-0 z-[100] bg-black/50 flex flex-col items-center justify-end md:justify-center p-4">
            <div className="bg-white w-full max-w-md h-[95vh] rounded-t-3xl md:rounded-3xl overflow-hidden relative shadow-2xl flex flex-col">
              <UploadContent onClose={() => setShowUpload(false)} />
            </div>
          </div>
        )}

        <SSENotifications />
      </div>
    </div>
  );
}

function getTabTitle(tab: string, role: string | null) {
  if (tab === "feed") return "Cộng Đồng";
  if (tab === "map") return "Khám Phá Bản Đồ";
  if (tab === "orders") return "Đơn Hàng";
  if (tab === "ai") return "Trợ Lý Thông Minh";
  if (tab === "messages") return "Tin Nhắn";
  if (tab === "profile") return "Hồ Sơ Của Bạn";
  return "Kết Nối Xanh";
}
