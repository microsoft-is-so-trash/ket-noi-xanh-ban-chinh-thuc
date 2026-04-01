"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, ArrowRight, MapPin, User, Award, Phone, Compass, Package, Link } from "lucide-react";
import { createOrder } from "@/lib/api";
import { useAppStore } from "@/store/useAppStore";
import { useState } from "react";
import Image from "next/image";

export default function ProductBottomSheet({ product, onClose }: { product: any, onClose: () => void }) {
  const { role } = useAppStore();
  const [ordering, setOrdering] = useState(false);
  const [ordered, setOrdered] = useState(false);

  if (!product) return null;

  const handleOrder = async () => {
    setOrdering(true);
    try {
      await createOrder({
        product_id: product.id,
        product_title: product.title,
        buyer_id: role, // Default is likely 'buyer'
        buyer_name: "Tài khoản Người Mua",
        farmer_id: product.farmer_id || "demo_farmer",
        quantity: 1.0,
        total_price: product.price
      });

      setOrdered(true);
      setTimeout(() => {
        setOrdered(false);
        onClose();
      }, 2000);
    } catch (e) {
      console.error(e);
      alert("Lỗi kết nối tới Server. Hãy đảm bảo Backend đang chạy và bạn đã cài đặt đủ thư viện!");
    } finally {
      setOrdering(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-gray-900 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.2)] max-h-[95vh] flex flex-col max-w-md mx-auto"
      >
        <div className="flex justify-center pt-3 pb-2 cursor-pointer" onClick={onClose}>
          <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        </div>

        <div className="overflow-y-auto pb-28">
          
          {/* Hình ảnh thực tế - Chùm ảnh */}
          <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar">
             {product.images ? product.images.map((img: string, idx: number) => (
                <div key={idx} className="relative w-full aspect-square shrink-0 snap-center bg-gray-100">
                  <Image src={img} alt={`${product.title} ${idx+1}`} fill className="object-cover" />
                </div>
             )) : (
                <div className="relative w-full aspect-square shrink-0 snap-center bg-gray-100">
                  <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                </div>
             )}
          </div>
          
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full backdrop-blur-sm z-10">
            <X size={20} />
          </button>
          
          {product.ai_badge === 'PASS' && (
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-green-500/90 text-white text-sm font-semibold border border-white/20 rounded-xl backdrop-blur-md shadow-lg z-10">
               <CheckCircle size={16} /> AI Xác thực nguồn gốc
            </div>
          )}

          <div className="p-5 space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">{product.title}</h2>
              <div className="text-primary-600 dark:text-primary-500 font-bold text-xl mt-1">{product.price.toLocaleString()}đ / {product.unit}</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pb-5 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                 <Package size={18} className="text-gray-400 mt-0.5" />
                 <div><div className="font-medium text-gray-500 dark:text-gray-400 text-xs uppercase mb-0.5">Số lượng bán</div> <span className="font-semibold text-gray-900 dark:text-white">{product.quantity || "Đang cập nhật"}</span></div>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                 <Compass size={18} className="text-gray-400 mt-0.5" />
                 <div><div className="font-medium text-gray-500 dark:text-gray-400 text-xs uppercase mb-0.5">Tọa độ</div> <span className="font-semibold text-gray-900 dark:text-white">{product.lat.toFixed(4)}, {product.lng.toFixed(4)}</span></div>
              </div>
            </div>

            {/* Thông tin liên hệ */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 space-y-3 border border-gray-100 dark:border-gray-700">
               <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2"><User size={18} className="text-primary-600"/> Thông tin người bán</h3>
               
               <div className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <User size={16} className="text-gray-400 mt-0.5 shrink-0" />
                  <span className="font-semibold">{product.farmer_name}</span>
               </div>
               
               {product.contact && (
                 <>
                   <div className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                      <Phone size={16} className="text-gray-400 mt-0.5 shrink-0" />
                      <span className="font-semibold text-primary-600 dark:text-primary-400 cursor-pointer">{product.contact.phone}</span>
                   </div>
                   <div className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                      <Link size={16} className="text-gray-400 mt-0.5 shrink-0" />
                      <a className="text-blue-500 underline" href={`https://${product.contact.social}`} target="_blank" rel="noreferrer">{product.contact.social}</a>
                   </div>
                   <div className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                      <MapPin size={16} className="text-gray-400 mt-0.5 shrink-0" />
                      <span>{product.contact.address}</span>
                   </div>
                 </>
               )}
            </div>

            <div className="pt-2">
               <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-sm uppercase">Mô tả chi tiết</h3>
               <p className="text-gray-600 dark:text-gray-400 text-[15px] leading-relaxed">
                 {product.description}
               </p>
            </div>
            
            {product.ai_comment && (
              <div className="bg-green-50/80 dark:bg-green-900/20 border border-green-100 dark:border-green-800/50 p-4 rounded-2xl flex gap-3 items-start">
                 <div className="bg-green-100 dark:bg-green-800 p-2 rounded-full text-green-600 dark:text-green-400 shrink-0"><Award size={20}/></div>
                 <div className="text-sm">
                    <span className="font-bold text-green-800 dark:text-green-300 block mb-0.5">Gemini AI đánh giá:</span>
                    <span className="text-green-700 dark:text-green-400/90">{product.ai_comment}</span>
                 </div>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800">
          <button 
            disabled={ordering || ordered || role !== 'buyer'}
            onClick={handleOrder}
            className="w-full py-4 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:text-gray-500 dark:disabled:bg-gray-800 dark:disabled:text-gray-600 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-colors elevation-2 active:scale-95"
          >
            {ordered ? (
               <><CheckCircle size={22} className="text-white" /> Đã đặt hàng!</>
            ) : ordering ? (
               "Đang xử lý..."
            ) : (
               <>Liên hệ mua hàng <ArrowRight size={20} /></>
            )}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
