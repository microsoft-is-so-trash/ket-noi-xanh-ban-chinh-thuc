"use client";
import { useState } from "react";
import { mockTools } from "@/lib/mockData";
import { MapPin, CheckCircle, AlertCircle, Clock, MessageSquare, Heart, Share2, MoreHorizontal, Sparkles, Send, Wrench, ImagePlus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useAppStore } from "@/store/useAppStore";
import BuyerMarket from "@/components/buyer/BuyerMarket";

const fakePosts = [
  {
    id: "p1",
    author: "Bác Tư Sầu Riêng",
    avatar: "https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?q=80&w=100&auto=format&fit=crop",
    time: "2 giờ trước",
    content: "Hôm nay vườn cắt được mẻ sầu riêng đầu mùa, dẻo ngọt vàng ươm các bác ạ. Bác thương lái nào có nhu cầu inbox em nhé. Đảm bảo chất lượng quay đầu, đạt chuẩn xuất khẩu!",
    image: "/images/saurieng.png",
    likes: 124,
    comments: 15,
    aiComment: "Dựa trên hình ảnh và mô tả, sầu riêng có gai nở đều, vỏ xanh nhạt ngả vàng tự nhiên, cuống còn tươi. Đây là dấu hiệu của sầu riêng cắt rụng tự nhiên, tỷ lệ sượng múi rất thấp. Rất đáng tin cậy!",
    aiBadge: "PASS",
    userComments: [
      { id: "c1", author: "Hải Nhập Khẩu", avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=100&auto=format&fit=crop", content: "Bác inbox giá sỉ 10 tấn giúp em", time: "1 giờ trước" },
      { id: "c2", author: "Phạm Trang", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop", content: "Sầu tươi quá bác ơi. Hàng R6 hay Monthong vậy?", time: "30 phút trước" }
    ]
  },
  {
    id: "p2",
    author: "Kỹ sư Nông nghiệp Phát",
    avatar: "https://images.unsplash.com/photo-1543165365-07232ed12fad?q=80&w=100&auto=format&fit=crop",
    time: "5 giờ trước",
    content: "🌱 CHIA SẺ KINH NGHIỆM: Cách xử lý nấm hồng trên cây cao su mùa mưa.\nMọi người lưu ý giai đoạn này độ ẩm cao, nấm dễ lây lan. Nên phun phòng trị định kỳ bằng Validamycin hoặc Anvil. Vệ sinh vườn sạch sẽ, tránh hiện tượng đọng nước bề mặt.",
    image: "",
    likes: 432,
    comments: 56,
    aiComment: "Nội dung chia sẻ hoàn toàn chính xác theo phác đồ bảo vệ thực vật hiện chuẩn. Khuyến nghị phun phòng trị bằng Validamycin là phương pháp sinh học hiệu quả và an toàn. Thông tin rất hữu ích!",
    aiBadge: "PASS",
    userComments: [
      { id: "c3", author: "Lê Văn Tám", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop", content: "Nhà tôi dùng Anvil thấy cháy lá non, kỹ sư có thể giải đáp thêm không?", time: "2 giờ trước" }
    ]
  },
  {
    id: "p3",
    author: "Chị Hương Trang Trại",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
    time: "10 giờ trước",
    content: "[HỎI ĐÁP] Mọi người ơi cho em hỏi khí hậu Bảo Lộc hiện tại có phù hợp xuống giống chuối LaBa không ạ? Cần lưu ý gì về nguồn giống không? Em cảm ơn cả nhà.",
    image: "",
    likes: 45,
    comments: 24,
    aiComment: "Khí hậu Bảo Lộc (ôn đới núi cao, độ cao 800-1000m) là vựa trồng chuối Laba tốt nhất Việt Nam. Tuy nhiên, hiện tại chuẩn bị bước vào mùa mưa bão, cần lưu ý các kỹ thuật chống úng và lên luống cao khi xuống giống.",
    aiBadge: "WARN",
    userComments: [
      { id: "c4", author: "Chú Châu Chuối", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop", content: "Tôi có 1000 gốc Laba cấy mô chuẩn giống viện, bao tư vấn kỹ thuật. Chị Hương check inbox nhé", time: "5 giờ trước" }
    ]
  },
  {
    id: "p4",
    author: "Hợp tác xã Nam Hà",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop",
    time: "Hôm qua",
    content: "Chuẩn bị thu hoạch 5 tấn hồ tiêu hữu cơ. Trồng theo chuẩn Global GAP. Mùi siêu thơm, hạt mẩy đều. Sẵn sàng giao hàng toàn quốc nha bà con.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
    likes: 589,
    comments: 110,
    aiComment: "Đã trích xuất thông tin: Hình ảnh tiêu hữu cơ chân thực, không có dấu hiệu chỉnh sửa màu. Hợp tác xã Nam Hà có hồ sơ đánh giá tích cực trên hệ thống. Thông tin đạt tiêu chuẩn kiểm nghiệm của Kết Nối Xanh.",
    aiBadge: "PASS",
    userComments: []
  }
];

export default function FeedContent() {
  const { role } = useAppStore();
  const [posts, setPosts] = useState(fakePosts);
  const [newPostContent, setNewPostContent] = useState("");
  const [feedMode, setFeedMode] = useState<"forum" | "tools" | "market">("forum"); 
  
  // New States for Interactivity
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    
    const newPost = {
      id: `p${Date.now()}`,
      author: "Người dùng Khách",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop", // generic avatar
      time: "Vừa xong",
      content: newPostContent,
      image: "",
      likes: 0,
      comments: 0,
      aiComment: "",
      aiBadge: "",
      userComments: []
    };
    
    setPosts([newPost, ...posts]);
    setNewPostContent("");
  };

  const handleLike = (id: string) => {
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleComments = (id: string) => {
    setExpandedComments(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col max-w-7xl mx-auto w-full relative z-0 transition-colors">
      
      {/* Dynamic Tabs */}
      <div className="px-4 py-3 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 z-10 sticky top-14 md:top-0 transition-colors">
         <div className="flex bg-gray-100 dark:bg-gray-900 p-1 rounded-xl relative max-w-md mx-auto overflow-hidden">
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-gray-800 rounded-lg shadow-sm transition-transform duration-300 ease-out`}
              style={{ left: '4px', transform: feedMode === 'forum' ? 'translateX(0)' : 'translateX(calc(100% + 8px))' }}
            />
            <button 
              onClick={() => setFeedMode("forum")}
              className={`flex-1 py-1.5 text-sm font-semibold z-10 transition-colors ${feedMode === "forum" ? "text-primary-700 dark:text-primary-400" : "text-gray-500 dark:text-gray-500"}`}
            >
              Diễn Đàn
            </button>
            {role === "farmer" ? (
                <button 
                  onClick={() => setFeedMode("tools")}
                  className={`flex-1 py-1.5 text-sm font-semibold z-10 transition-colors ${feedMode === "tools" ? "text-primary-700 dark:text-primary-400" : "text-gray-500 dark:text-gray-500"}`}
                >
                  Chợ Nông Cụ
                </button>
            ) : (
                <button 
                  onClick={() => setFeedMode("market")}
                  className={`flex-1 py-1.5 text-sm font-semibold z-10 transition-colors ${feedMode === "market" ? "text-primary-700 dark:text-primary-400" : "text-gray-500 dark:text-gray-500"}`}
                >
                  Chợ Nông Sản
                </button>
            )}
         </div>
      </div>

      <AnimatePresence mode="wait">
        {feedMode === "forum" && (
          <motion.div 
            key="forum"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="flex flex-col gap-4 p-4 md:p-8 max-w-2xl mx-auto w-full pb-24 md:pb-8"
          >
            {/* CREATE POST INPUT BOX */}
            <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden mb-2">
               <div className="flex gap-3 items-start">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold uppercase border border-primary-200 dark:border-primary-800">
                     UX
                  </div>
                  <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-2xl border border-transparent focus-within:border-primary-300 dark:focus-within:border-primary-700 transition-colors">
                     <textarea 
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        placeholder="Bạn có câu hỏi hay muốn chia sẻ thông tin gì?"
                        className="w-full bg-transparent border-none outline-none resize-none text-gray-800 dark:text-gray-200 text-sm md:text-base font-medium placeholder-gray-400"
                        rows={2}
                     />
                  </div>
               </div>
               <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <button className="text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 flex items-center gap-2 text-sm font-bold transition-colors">
                     <ImagePlus size={18} /> Ảnh/Video
                  </button>
                  <button 
                     onClick={handleCreatePost}
                     disabled={!newPostContent.trim()}
                     className={`px-6 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${newPostContent.trim() ? "bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg active:scale-95" : "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"}`}
                  >
                     <Send size={16} className={newPostContent.trim() ? "text-white" : "text-gray-400"} /> Đăng bài
                  </button>
               </div>
            </div>

            {posts.map((post, idx) => (
               <motion.div 
                 key={post.id}
                 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                 className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors relative"
               >
                 <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-gray-100 dark:bg-gray-800">
                          <Image src={post.avatar} alt={post.author} width={40} height={40} className="object-cover w-full h-full" />
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-900 dark:text-white leading-tight">{post.author}</h4>
                          <span className="text-xs text-gray-500 dark:text-gray-500">{post.time}</span>
                       </div>
                    </div>
                    <button className="text-gray-400 dark:text-gray-600 hover:text-primary-600 dark:hover:text-primary-500"><MoreHorizontal className="w-5 h-5"/></button>
                 </div>
                 
                 <p className="text-gray-800 dark:text-gray-200 text-sm md:text-base leading-relaxed whitespace-pre-line mb-3">
                   {post.content}
                 </p>
                 
                 {post.image && (
                   <div className="w-full h-48 md:h-64 rounded-2xl overflow-hidden mb-3 relative bg-gray-100 dark:bg-gray-800">
                      <Image src={post.image} alt="Post image" fill className="object-cover" />
                   </div>
                 )}
                 
                 <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800 text-gray-500 dark:text-gray-500 mt-2">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1.5 text-sm font-medium transition-transform active:scale-95 ${likedPosts[post.id] ? 'text-red-500 dark:text-red-500' : 'hover:text-red-500 dark:hover:text-red-400'}`}
                    >
                       <Heart className="w-5 h-5" fill={likedPosts[post.id] ? "currentColor" : "none"}/> {post.likes + (likedPosts[post.id] ? 1 : 0)}
                    </button>
                    <button 
                      onClick={() => toggleComments(post.id)}
                      className={`flex items-center gap-1.5 text-sm font-medium transition-transform active:scale-95 ${expandedComments[post.id] ? 'text-primary-600 dark:text-primary-500' : 'hover:text-primary-600 dark:hover:text-primary-500'}`}
                    >
                       <MessageSquare className="w-5 h-5" fill={expandedComments[post.id] ? "currentColor" : "none"}/> {post.comments + post.userComments.length} <span className="hidden xs:inline">Bình luận</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 active:scale-95 transition-transform">
                       <Share2 className="w-5 h-5" /> <span className="hidden xs:inline">Chia sẻ</span>
                    </button>
                 </div>

                 {/* EXPANDABLE COMMENTS SECTION */}
                 <AnimatePresence>
                   {expandedComments[post.id] && (
                     <motion.div 
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: 'auto', opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       className="overflow-hidden border-t border-gray-100 dark:border-gray-800 mt-3"
                     >
                       <div className="pt-4 pb-1 flex flex-col gap-4">
                         
                         {/* PINNED AI COMMENT */}
                         {post.aiComment && (
                           <div className="px-4 py-3 bg-gradient-to-r from-primary-50 to-emerald-50 dark:from-primary-900/10 dark:to-emerald-900/10 rounded-2xl border border-primary-200/50 dark:border-primary-800/30 flex items-start gap-3 relative overflow-hidden shadow-sm">
                             <div className="absolute top-0 right-0 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 text-[9px] uppercase font-black tracking-wider px-2 py-0.5 rounded-bl-xl z-20 shadow-sm border-l border-b border-primary-200/30 dark:border-primary-800/30">Ghim (AI)</div>
                             <div className="bg-primary-100 dark:bg-primary-900/40 p-1.5 rounded-lg shrink-0 mt-0.5 z-10 border border-primary-100 dark:border-primary-800/20">
                               <Sparkles className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                             </div>
                             <div className="flex-1 z-10">
                               <h5 className="text-[13px] font-bold text-primary-800 dark:text-primary-400 mb-1 flex items-center gap-2">
                                 Hệ thống AI Đánh giá
                                 {post.aiBadge === 'PASS' && <span className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded text-[10px] uppercase font-black tracking-wider shadow-sm">Chuẩn Đẹp</span>}
                                 {post.aiBadge === 'WARN' && <span className="bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400 px-1.5 py-0.5 rounded text-[10px] uppercase font-black tracking-wider shadow-sm">Cần Lưu ý</span>}
                               </h5>
                               <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                                 {post.aiComment}
                               </p>
                             </div>
                           </div>
                         )}

                         {/* USER COMMENTS */}
                         {post.userComments.map(cmt => (
                           <div key={cmt.id} className="flex gap-2.5 px-1">
                              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-100 dark:bg-gray-800 border border-gray-100 dark:border-gray-800">
                                <Image src={cmt.avatar} alt={cmt.author} width={32} height={32} className="object-cover w-full h-full" />
                              </div>
                              <div className="flex-1">
                                <div className="bg-gray-50 dark:bg-gray-800/60 px-3.5 py-2.5 rounded-2xl rounded-tl-sm inline-block max-w-full">
                                  <h6 className="text-[13px] font-bold text-gray-900 dark:text-white hover:underline cursor-pointer inline-block mb-0.5">{cmt.author}</h6>
                                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">{cmt.content}</p>
                                </div>
                                <div className="flex gap-3 mt-1 ml-2 text-[11px] font-semibold text-gray-500 dark:text-gray-500">
                                  <span className="hover:text-primary-600 dark:hover:text-primary-500 cursor-pointer">Thích</span>
                                  <span className="hover:text-primary-600 dark:hover:text-primary-500 cursor-pointer">Phản hồi</span>
                                  <span className="font-normal text-gray-400">{cmt.time}</span>
                                </div>
                              </div>
                           </div>
                         ))}

                         {/* COMMENT INPUT */}
                         <div className="flex gap-3 items-center mt-2 px-1">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800">
                              <span className="font-semibold text-xs tracking-wider">KNX</span>
                            </div>
                            <div className="flex-1 bg-gray-50 dark:bg-gray-800/80 rounded-full border border-gray-200 dark:border-gray-700 flex items-center px-4 py-2 hover:border-primary-300 dark:hover:border-primary-700 transition-colors focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-300">
                               <input type="text" placeholder="Viết bình luận của bạn..." className="bg-transparent flex-1 outline-none text-sm text-gray-800 dark:text-gray-200" />
                               <button className="text-primary-600 dark:text-primary-500 hover:text-primary-700 dark:hover:text-primary-400 hover:scale-110 transition-transform p-1">
                                 <Send size={16} className="translate-x-[1px] translate-y-[-1px]" />
                               </button>
                            </div>
                         </div>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>

               </motion.div>
            ))}
          </motion.div>
        )}
        
        {feedMode === "tools" && (
          <motion.div 
            key="tools"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-4 md:p-8 w-full pb-24 md:pb-8"
          >
            {mockTools.map((t, idx) => (
             <motion.div 
               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
               key={t.id} 
               className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden relative group hover:shadow-md transition-all"
             >
               <div className="absolute top-3 right-3 bg-black/60 text-white backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 z-10">
                  <Wrench size={12}/> Vật tư / Máy móc
               </div>
               
               <div className="w-full aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden relative">
                  <img src={t.image_url} alt={t.title} className="w-full h-full object-cover will-change-transform hover:scale-105 transition-transform duration-500" loading="lazy" />
               </div>
               
               <div className="p-5">
                 <div className="flex justify-between items-start mb-2">
                     <h3 className="font-bold text-lg leading-tight text-gray-800 dark:text-white break-words flex-1 pr-4">{t.title}</h3>
                     <span className="font-bold text-primary-600 dark:text-primary-500 text-lg whitespace-nowrap">{t.price.toLocaleString()}đ</span>
                 </div>
                 
                 {t.ai_badge === 'PASS' && (
                    <div className="inline-flex mt-1 items-center gap-1.5 px-2.5 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium rounded-md border border-green-100 dark:border-green-800/50">
                       <CheckCircle size={14} className="text-green-500 dark:text-green-500" />
                       {t.ai_comment || "Chính hãng - Chống rỉ sét"}
                    </div>
                 )}
                  {t.ai_badge === 'WARN' && (
                    <div className="inline-flex mt-1 items-center gap-1.5 px-2.5 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 text-xs font-medium rounded-md border border-orange-100 dark:border-orange-800/50">
                       <AlertCircle size={14} className="text-orange-500 dark:text-orange-500" />
                       {t.ai_comment || "Lưu ý bảo quản kỹ sau sử dụng"}
                    </div>
                 )}

                 <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-sm text-gray-500 dark:text-gray-500">
                    <span className="flex items-center gap-1.5">
                       <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs uppercase cursor-pointer">
                          {t.farmer_name.charAt(0)}
                       </div>
                       {t.farmer_name}
                    </span>
                    <span className="flex items-center gap-1">
                       <Clock size={14}/> {new Date(t.created_at).toLocaleDateString('vi-VN')}
                    </span>
                 </div>
               </div>
             </motion.div>
            ))}
          </motion.div>
        )}

        {feedMode === "market" && (
           <motion.div key="market" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="w-full">
              <BuyerMarket />
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
