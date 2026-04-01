"use client";
import { useEffect, useState } from "react";
import { fetchProducts } from "@/lib/api";
import { MapPin, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function BuyerMarket() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full animate-pulse p-4 md:p-8 max-w-7xl mx-auto">
        {[...Array(6)].map((_, i) => (
           <div key={i} className="h-80 bg-gray-200 dark:bg-gray-800 rounded-3xl w-full"></div>
        ))}
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full p-4 md:p-8 max-w-7xl mx-auto pb-24 md:pb-8"
    >
      {products.map((p, idx) => (
       <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: idx * 0.05 }}
         key={p.id} 
         className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden relative group hover:shadow-md transition-all"
       >
         <div className="absolute top-3 right-3 bg-black/50 text-white backdrop-blur-md px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 z-10">
            <MapPin size={12}/> Đã định vị GPS
         </div>
         
         <div className="w-full aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden relative">
            <img src={p.image_url} alt={p.title} className="w-full h-full object-cover will-change-transform hover:scale-105 transition-transform duration-500" loading="lazy" />
         </div>
         
         <div className="p-5">
           <div className="flex justify-between items-start mb-2">
               <h3 className="font-bold text-lg leading-tight text-gray-800 dark:text-white break-words flex-1 pr-4">{p.title}</h3>
               <span className="font-bold text-primary-600 dark:text-primary-500 text-lg whitespace-nowrap">{p.price.toLocaleString()}đ</span>
           </div>
           
           {p.ai_badge === 'PASS' && (
              <div className="inline-flex mt-1 items-center gap-1.5 px-2.5 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium rounded-md border border-green-100 dark:border-green-800/50">
                 <CheckCircle size={14} className="text-green-500 dark:text-green-500" />
                 {p.ai_comment || "AI Kiểm Định: Đạt Tiêu Chuẩn"}
              </div>
           )}
            {p.ai_badge === 'FAIL' && (
              <div className="inline-flex mt-1 items-center gap-1.5 px-2.5 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-xs font-medium rounded-md border border-red-100 dark:border-red-800/50">
                 <AlertCircle size={14} className="text-red-500 dark:text-red-500" />
                 {p.ai_comment || "Chưa Đạt Tiêu Chuẩn"}
              </div>
           )}

           <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-sm text-gray-500 dark:text-gray-500">
              <span className="flex items-center gap-1.5">
                 <div className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-xs uppercase cursor-pointer">
                    {p.farmer_name.charAt(0)}
                 </div>
                 {p.farmer_name}
              </span>
              <span className="flex items-center gap-1">
                 <Clock size={14}/> {new Date(p.created_at).toLocaleDateString('vi-VN')}
              </span>
           </div>
         </div>
       </motion.div>
      ))}
      
      {products.length === 0 && !loading && (
         <div className="text-center py-10 text-gray-500 dark:text-gray-600 col-span-full">Chưa có nông sản nào được đăng bán.</div>
      )}
    </motion.div>
  );
}
