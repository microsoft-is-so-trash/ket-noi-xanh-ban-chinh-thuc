import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { 
  User, Settings, MapPin, CreditCard, LogOut, Star, Package, 
  ShoppingBag, TrendingUp, Leaf, Store, ShieldCheck, Wallet, ChevronRight, Gift, Moon, Sun
} from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

export default function ProfileTab() {
  const router = useRouter();
  const { role, setRole, theme, toggleTheme, initTheme } = useAppStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  const farmerData = {
    name: "Nguyễn Văn An",
    avatar: "https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?q=80&w=200&auto=format&fit=crop",
    badge: "Hợp tác xã Nông nghiệp Xanh",
    badgeIcon: <Leaf className="w-4 h-4 text-primary-500" />,
    stats: [
      { label: "Tín nhiệm", value: "4.9", icon: <Star className="w-5 h-5 text-yellow-500" /> },
      { label: "Sản phẩm", value: "15", icon: <Package className="w-5 h-5 text-blue-500" /> },
      { label: "Đơn hàng", value: "240", icon: <ShoppingBag className="w-5 h-5 text-primary-600" /> },
      { label: "Doanh thu", value: "+12%", icon: <TrendingUp className="w-5 h-5 text-emerald-500" /> },
    ],
    menus: [
      { title: "Cửa hàng của tôi", icon: <Store className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
      { title: "Quản lý tài chính", icon: <Wallet className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
      { title: "Xác thực gian hàng", icon: <ShieldCheck className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
      { title: "Cài đặt & Quyền riêng tư", icon: <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
    ]
  };

  const buyerData = {
    name: "Nguyễn Văn An",
    avatar: "https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?q=80&w=200&auto=format&fit=crop",
    badge: "Thành viên Ưu tú",
    badgeIcon: <Star className="w-4 h-4 text-yellow-500" />,
    stats: [
      { label: "Điểm thưởng", value: "1,250", icon: <Gift className="w-5 h-5 text-purple-500" /> },
      { label: "Đang giao", value: "2", icon: <Package className="w-5 h-5 text-blue-500" /> },
      { label: "Đã mua", value: "24", icon: <ShoppingBag className="w-5 h-5 text-primary-600" /> },
      { label: "Đánh giá", value: "15", icon: <Star className="w-5 h-5 text-yellow-500" /> },
    ],
    menus: [
      { title: "Ví điện tử / Thanh toán", icon: <CreditCard className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
      { title: "Địa chỉ giao hàng", icon: <MapPin className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
      { title: "Trung tâm trợ giúp", icon: <ShieldCheck className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
      { title: "Cài đặt & Quyền riêng tư", icon: <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400" /> },
    ]
  };

  const currentData = role === "farmer" ? farmerData : buyerData;

  const handleRoleToggle = () => {
    router.push("/onboarding");
  };

  return (
    <div className="flex flex-col h-full bg-gray-50/50 dark:bg-gray-900 overflow-y-auto pb-6 relative transition-colors">
      {/* Background Cover */}
      <div className="h-40 w-full bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-950 relative">
        <div className="absolute inset-0 bg-white/10 pattern-dots" />
      </div>

      {/* Profile Header */}
      <div className="px-4 relative -mt-16">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-xl shadow-black/5 dark:shadow-black/40 ring-1 ring-black/5 dark:ring-white/10 transition-colors">
          <div className="flex justify-between items-start">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-md overflow-hidden bg-gray-100">
                <Image 
                  src={currentData.avatar} 
                  alt={currentData.name}
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
            
            <button 
              onClick={handleRoleToggle}
              className="px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-sm font-semibold rounded-full border border-primary-100 dark:border-primary-800/50 hover:bg-primary-100 dark:hover:bg-primary-800/50 transition-colors flex items-center gap-2"
            >
              Đổi vai trò
            </button>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{currentData.name}</h2>
              <div className="flex items-center gap-1.5 mt-1 text-gray-600 dark:text-gray-400">
                {currentData.badgeIcon}
                <span className="text-sm font-medium">{currentData.badge}</span>
              </div>
            </div>
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-yellow-400 shadow-inner hover:scale-105 transition-transform"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="mt-6 flex bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-2xl relative">
            <div 
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white dark:bg-gray-700 rounded-xl shadow-sm transition-all duration-300 ease-out ${
                role === "farmer" ? "left-1.5" : "translate-x-[calc(100%+12px)]"
              }`} 
            />
            <button 
              onClick={() => setRole("farmer")}
              className={`flex-1 py-2.5 text-sm font-semibold z-10 transition-colors ${role === "farmer" ? "text-primary-700 dark:text-primary-400" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}
            >
              Nông dân
            </button>
            <button 
              onClick={() => setRole("buyer")}
              className={`flex-1 py-2.5 text-sm font-semibold z-10 transition-colors ${role === "buyer" ? "text-primary-700 dark:text-primary-400" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}
            >
              Người mua
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-4 mt-6">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3 px-1">Tổng quan</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {currentData.stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm ring-1 ring-black/5 dark:ring-white/5 flex flex-col gap-2 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center">
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white leading-none mb-1">{stat.value}</div>
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu List */}
      <div className="px-4 mt-6">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm ring-1 ring-black/5 dark:ring-white/5 overflow-hidden transition-colors">
          {currentData.menus.map((menu, idx) => (
            <button key={idx} className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 active:bg-gray-100 dark:active:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700/50 last:border-0">
              <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center">
                {menu.icon}
              </div>
              <span className="flex-1 text-left font-medium text-gray-700 dark:text-gray-200">{menu.title}</span>
              <ChevronRight className="w-5 h-5 text-gray-300 dark:text-gray-500" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-4 mt-6 mb-8">
        <button 
          onClick={() => {
            setRole(null);
            router.push("/login");
          }}
          className="w-full flex items-center justify-center gap-2 py-4 text-red-600 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-2xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Đăng xuất
        </button>
      </div>
    </div>
  );
}
