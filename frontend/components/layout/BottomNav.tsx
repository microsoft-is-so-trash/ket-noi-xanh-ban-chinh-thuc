"use client";
import { useAppStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { Home, Search, ShoppingBag, Bot, User, MessageCircle, FileText, Store, Leaf } from "lucide-react";
import clsx from "clsx";

interface BottomNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export function BottomNav({ currentTab, setCurrentTab }: BottomNavProps) {
  const { role } = useAppStore();

  const farmerTabs = [
    { id: "feed", icon: FileText, label: "Cộng Đồng" },
    { id: "orders", icon: ShoppingBag, label: "Đơn Bán" },
    { id: "ai", icon: Bot, label: "Trợ Lý AI" },
    { id: "messages", icon: MessageCircle, label: "Tin Nhắn" },
    { id: "profile", icon: User, label: "Hồ Sơ" },
  ];

  const buyerTabs = [
    { id: "feed", icon: FileText, label: "Cộng Đồng" },
    { id: "map", icon: Search, label: "Khám Phá" },
    { id: "orders", icon: ShoppingBag, label: "Đơn Hàng" },
    { id: "ai", icon: Bot, label: "Trợ Lý AI" },
    { id: "messages", icon: MessageCircle, label: "Tin Nhắn" },
    { id: "profile", icon: User, label: "Hồ Sơ" },
  ];

  const tabs = role === "farmer" ? farmerTabs : buyerTabs;

  return (
    <>
      <div className="hidden md:flex flex-col w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-full p-4 relative z-50 transition-colors">
        <div className="flex items-center gap-3 mb-8 px-2">
           <div className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-sm shrink-0">
             <Leaf size={22} strokeWidth={2.5} />
           </div>
           <h1 className="font-bold text-xl text-gray-800 dark:text-white tracking-tight">
             Kết Nối Xanh
           </h1>
        </div>
        
        <div className="flex flex-col gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={clsx(
                  "flex items-center gap-4 p-3 rounded-2xl transition-all duration-200 group text-left",
                  isActive 
                    ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-semibold" 
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                )}
              >
                <div className={clsx("p-2 rounded-xl", isActive ? "bg-white dark:bg-gray-800 shadow-sm" : "")}>
                   <Icon size={22} className={isActive ? "text-primary-600 dark:text-primary-500" : "text-gray-500 dark:text-gray-400"} />
                </div>
                <span className="text-[15px]">{tab.label}</span>
              </button>
            );
          })}
        </div>
        
        <div className="mt-auto px-2 pb-4">
           <div className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-4 rounded-2xl flex items-center justify-between">
              <div>
                 <p className="text-sm font-bold capitalize text-primary-700 dark:text-primary-400 text-left">
                   {role === 'farmer' ? '🌾 Nông Dân' : '🛒 Người Mua'}
                 </p>
                 <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Phiên bản Demo</p>
              </div>
           </div>
        </div>
      </div>

      <div className="absolute md:hidden flex w-full bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pb-[env(safe-area-inset-bottom)] z-50 transition-colors">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className="flex-1 flex flex-col items-center justify-center pt-3 pb-2 relative touch-manipulation group"
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute top-1 max-w-[48px] w-3/4 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <Icon 
                size={24} 
                className={clsx(
                  "relative z-10 transition-colors duration-200", 
                  isActive ? "text-primary-700 dark:text-primary-400 font-bold" : "text-gray-500 dark:text-gray-400"
                )}
              />
              <span 
                className={clsx(
                  "text-[10px] mt-1 relative z-10 font-medium transition-colors duration-200",
                  isActive ? "text-primary-700 dark:text-primary-400" : "text-gray-500 dark:text-gray-400"
                )}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
