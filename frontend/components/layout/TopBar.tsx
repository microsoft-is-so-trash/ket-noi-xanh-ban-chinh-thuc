"use client";
import { useAppStore } from "@/store/useAppStore";
import { LogOut, Leaf } from "lucide-react";
import { useRouter } from "next/navigation";

export function TopBar({ title }: { title: string }) {
  const { role, setRole } = useAppStore();
  const router = useRouter();

  const handleLogout = () => {
    setRole(null);
    router.push("/onboarding");
  };

  return (
    <header className="absolute top-0 w-full z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 h-14 flex items-center justify-between shadow-sm transition-colors">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-sm">
          <Leaf size={18} strokeWidth={2.5} />
        </div>
        <h1 className="font-bold text-lg text-gray-800 dark:text-white tracking-tight">
          {title}
        </h1>
      </div>
      
      <div className="flex items-center gap-3">
        <span className="text-[10px] md:text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400 capitalize whitespace-nowrap">
          {role === 'farmer' ? '🌾 Nông dân' : '🛒 Người mua'}
        </span>
        <button 
          onClick={handleLogout}
          className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-full transition-colors"
          title="Đổi vai trò (Demo)"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
