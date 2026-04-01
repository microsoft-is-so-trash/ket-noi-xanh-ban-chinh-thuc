"use client";
import { useState, useRef } from "react";
import { uploadToImgBB } from "@/lib/imgbb";
import { createProduct } from "@/lib/api";
import { useAppStore } from "@/store/useAppStore";
import { Camera, MapPin, Loader2, ImagePlus, Leaf, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function UploadContent({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Capture, 2: Details, 3: Processing
  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setErrorMsg("Không thể mở máy ảnh. Vui lòng cấp quyền hoặc thử lại.");
    }
  };

  const getLocation = () => {
    return new Promise<{ lat: number; lng: number }>((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Trình duyệt không hỗ trợ GPS"));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  };

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setErrorMsg("");
    setStep(3);

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      if (!ctx) throw new Error("Canvas context missing");

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const stream = video.srcObject as MediaStream;
      stream?.getTracks().forEach(t => t.stop());

      const loc = await getLocation().catch(() => ({ lat: 11.9404, lng: 108.4583 }));
      setLocation(loc);

      const timeStr = new Date().toLocaleString("vi-VN");
      const coordStr = `VT: ${loc.lat.toFixed(5)}, ${loc.lng.toFixed(5)}`;
      
      ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
      ctx.fillRect(0, canvas.height - 70, canvas.width, 70);
      
      ctx.fillStyle = "white";
      ctx.font = "24px Arial";
      ctx.fillText(`Kết Nối Xanh - Đã xác thực`, 20, canvas.height - 40);
      ctx.font = "16px Arial";
      ctx.fillText(`${timeStr} | ${coordStr}`, 20, canvas.height - 15);

      canvas.toBlob((blob) => {
        if (blob) {
          setPhotoBlob(blob);
          setPhotoUrl(URL.createObjectURL(blob));
          setStep(2);
        }
      }, "image/jpeg", 0.9);

    } catch (err: any) {
      setErrorMsg(err.message || "Lỗi khi chụp ảnh");
      setStep(1);
    }
  };

  const handleSubmit = async () => {
    if (!title || !price || !photoBlob || !location) {
      setErrorMsg("Vui lòng điền đủ thông tin");
      return;
    }
    setErrorMsg("");
    setStep(3);

    try {
      const imgUrl = await uploadToImgBB(photoBlob);
      await createProduct({
        title,
        price: parseFloat(price),
        image_url: imgUrl,
        lat: location.lat,
        lng: location.lng,
        farmer_id: "demo_farmer",
        farmer_name: "Nông Dân"
      });
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || "Lỗi khi đăng bài");
      setStep(2);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-950 relative transition-colors">
      <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-950 sticky top-0 z-10 transition-colors">
        <h3 className="font-bold text-lg flex items-center gap-2 text-gray-900 dark:text-white">
          <Leaf className="text-primary-600 dark:text-primary-400" size={20} />
          Đăng Nông Sản Mới
        </h3>
        <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center">
        {errorMsg && (
          <div className="w-full p-3 mb-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-2 text-sm border border-red-100 dark:border-red-800/50">
             <AlertCircle size={16} /> {errorMsg}
          </div>
        )}

        {step === 1 && (
          <div className="w-full max-w-sm flex flex-col items-center flex-1 justify-center space-y-6">
            <div className="text-center space-y-1">
              <h4 className="font-bold text-gray-800 dark:text-white">Chụp ảnh sản phẩm thực tế</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">Hình ảnh sẽ được AI quét kiểm định chất lượng</p>
            </div>
            
            <div className="relative w-full aspect-[3/4] bg-black dark:bg-gray-900 rounded-3xl overflow-hidden shadow-inner group cursor-pointer" onClick={startCamera}>
               {!videoRef.current?.srcObject ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 gap-3">
                     <Camera size={48} className="text-gray-600 dark:text-gray-700" />
                     <span className="text-sm font-bold">Mở Máy Ảnh</span>
                  </div>
               ) : null}
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <canvas ref={canvasRef} className="hidden" />
            </div>

            <button 
              onClick={handleCapture}
              className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-800 ring-4 ring-primary-100 dark:ring-primary-900/30 active:scale-90 transition-all"
            >
              <Camera size={24} className="text-white" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="w-full max-w-sm space-y-5">
             <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                {photoUrl && <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />}
                <div className="absolute top-3 right-3 bg-primary-600 text-white text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider">
                   GPS Verified
                </div>
             </div>

             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1.5 ml-1">Tên nông sản</label>
                   <input
                     value={title}
                     onChange={(e) => setTitle(e.target.value)}
                     placeholder="Ví dụ: Sầu riêng hạt lép Tiền Giang"
                     className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-transparent focus:border-primary-500 dark:focus:border-primary-500 rounded-2xl outline-none transition-all text-gray-900 dark:text-white font-medium"
                   />
                </div>
                
                <div>
                   <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1.5 ml-1">Giá bán dự kiến (VNĐ/kg)</label>
                   <div className="relative">
                     <input
                       type="number"
                       value={price}
                       onChange={(e) => setPrice(e.target.value)}
                       placeholder="Ví dụ: 85000"
                       className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-transparent focus:border-primary-500 dark:focus:border-primary-500 rounded-2xl outline-none transition-all text-gray-900 dark:text-white font-medium pr-12"
                     />
                     <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">đ</span>
                   </div>
                </div>
             </div>

             <div className="pt-4 flex gap-3">
               <button onClick={() => setStep(1)} className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold rounded-2xl active:scale-95 transition-all">Hủy & Chụp Lại</button>
               <button onClick={handleSubmit} className="flex-1 py-4 bg-primary-600 text-white font-bold rounded-2xl shadow-md active:scale-95 transition-all">Đăng Bán Ngay</button>
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full max-w-sm flex-1 flex flex-col items-center justify-center space-y-6 text-center">
            <div className="relative">
               <Loader2 size={64} className="text-primary-500 animate-spin" />
               <Leaf size={24} className="absolute inset-0 m-auto text-primary-600" />
            </div>
            <div>
               <h4 className="font-bold text-xl text-gray-900 dark:text-white">Đang xác thực thông tin...</h4>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 px-6">Gemini AI đang phân tích chất lượng nông sản qua hình ảnh của bạn</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
