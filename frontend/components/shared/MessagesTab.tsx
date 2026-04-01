"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { Search, Send, ChevronLeft, MoreVertical, CheckCheck, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const fakeChats = [
  {
    id: "c1",
    name: "Lê Thanh Tùng (Đại lý)",
    avatar: "https://images.unsplash.com/photo-1595878715977-2e8f8df18ea8?w=100",
    lastMsg: "Anh ơi, mẻ sầu riêng Ri6 mai em ghé lấy được chưa ạ?",
    time: "10:30",
    unread: 2,
    online: true,
    history: [
      { sender: "them", text: "Chào anh An, em bên Đại lý nông sản Tùng Phát đây.", time: "09:00" },
      { sender: "me", text: "Chào Tùng, sầu riêng vườn anh bắt đầu rụng rồi, cơm vàng đẹp lắm.", time: "09:15" },
      { sender: "them", text: "Dạ vâng, vậy chốt giá 85k/kg như cũ anh nha?", time: "09:20" },
      { sender: "me", text: "Ok em, hàng chuẩn anh bao đổi trả nếu sượng nhé.", time: "09:30" },
      { sender: "them", text: "Anh ơi, mẻ sầu riêng Ri6 mai em ghé lấy được chưa ạ?", time: "10:30" },
    ]
  },
  {
    id: "c2",
    name: "Kỹ sư Nông nghiệp Minh",
    avatar: "https://images.unsplash.com/photo-1543165365-07232ed12fad?w=100",
    lastMsg: "Pha liều lượng 20ml cho bình 16 lít bác nhé.",
    time: "08:45",
    unread: 0,
    online: false,
    history: [
      { sender: "me", text: "Chào Minh, cây sầu riêng lá bị cháy đuôi là bị bệnh gì vậy?", time: "19:00" },
      { sender: "them", text: "Bác chụp ảnh gửi em xem thử, thường là do thiếu Kali hoặc nấm bệnh.", time: "20:00" },
      { sender: "me", text: "Gửi ảnh cho Minh xem nhé.", time: "20:05" },
      { sender: "them", text: "Dạ bác nên phun Anvil kết hợp bón phân vi lượng.", time: "08:30" },
      { sender: "them", text: "Pha liều lượng 20ml cho bình 16 lít bác nhé.", time: "08:45" },
    ]
  },
  {
    id: "c3",
    name: "Chị Hoa (Khách mua lẻ)",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    lastMsg: "Dạ vâng, cảm ơn anh nhiều ạ!",
    time: "Hôm qua",
    unread: 0,
    online: true,
    history: [
      { sender: "them", text: "Anh ơi em vừa nhận được 5kg bơ, bơ dẻo ngon quá ạ.", time: "14:00" },
      { sender: "me", text: "Cảm ơn chị Hoa đã ủng hộ vườn nhé.", time: "14:30" },
      { sender: "them", text: "Dạ vâng, cảm ơn anh nhiều ạ!", time: "Hôm qua" },
    ]
  }
];

export default function MessagesTab() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedChat = fakeChats.find(c => c.id === selectedId);

  return (
    <div className="flex h-full bg-white dark:bg-gray-950 transition-colors relative overflow-hidden">
      
      {/* Search & List */}
      <div className={`flex-1 flex flex-col h-full bg-white dark:bg-gray-950 transition-colors ${selectedId ? 'hidden md:flex' : 'flex'}`}>
         <div className="p-4 border-b border-gray-100 dark:border-gray-800">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Trò chuyện</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                placeholder="Tìm kiếm hội thoại..." 
                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900/30 text-gray-900 dark:text-white transition-all"
              />
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto">
            {fakeChats.map(chat => (
               <button 
                 key={chat.id}
                 onClick={() => setSelectedId(chat.id)}
                 className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors border-b border-gray-50 dark:border-gray-800 ${selectedId === chat.id ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}
               >
                 <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800 ring-2 ring-white dark:ring-gray-900 ring-offset-1 dark:ring-offset-gray-800 transition-all">
                       <Image src={chat.avatar} alt={chat.name} width={56} height={56} className="object-cover w-full h-full" />
                    </div>
                    {chat.online && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-950 rounded-full" />}
                 </div>
                 <div className="flex-1 text-left min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                       <h4 className="font-bold text-gray-900 dark:text-white truncate">{chat.name}</h4>
                       <span className="text-[11px] text-gray-400 dark:text-gray-500">{chat.time}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <p className={`text-sm truncate ${chat.unread > 0 ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 dark:text-gray-400'}`}>
                         {chat.lastMsg}
                       </p>
                       {chat.unread > 0 && (
                         <div className="bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center ml-2">
                           {chat.unread}
                         </div>
                       )}
                    </div>
                 </div>
               </button>
            ))}
         </div>
      </div>

      {/* Chat View */}
      <AnimatePresence>
        {selectedId && selectedChat && (
          <motion.div 
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            className="fixed inset-0 md:relative md:flex-[2] z-[60] bg-white dark:bg-gray-950 flex flex-col h-full border-l border-gray-100 dark:border-gray-800 transition-colors"
          >
             {/* Header */}
             <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md">
                <div className="flex items-center gap-3">
                   <button onClick={() => setSelectedId(null)} className="md:hidden p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full">
                      <ChevronLeft />
                   </button>
                   <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                      <Image src={selectedChat.avatar} alt={selectedChat.name} width={40} height={40} className="object-cover" />
                   </div>
                   <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-[15px]">{selectedChat.name}</h4>
                      <p className="text-[11px] text-green-500 font-bold">{selectedChat.online ? '• Đang hoạt động' : 'Ngoại tuyến'}</p>
                   </div>
                </div>
                <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                   <MoreVertical />
                </button>
             </div>

             {/* Messages */}
             <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
                {selectedChat.history.map((msg, i) => {
                  const isMe = msg.sender === "me";
                  return (
                    <div key={i} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                       <div className={`max-w-[80%] p-3 px-4 rounded-2xl shadow-sm text-[15px] leading-relaxed transition-colors ${
                         isMe 
                           ? 'bg-primary-600 text-white rounded-tr-sm' 
                           : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm'
                       }`}>
                          {msg.text}
                       </div>
                       <span className="text-[10px] text-gray-400 dark:text-gray-600 mt-1 flex items-center gap-1">
                          {msg.time} {isMe && <CheckCheck size={12} className="text-primary-500" />}
                       </span>
                    </div>
                  );
                })}
             </div>

             {/* Input */}
             <div className="absolute bottom-0 left-0 right-0 p-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
                <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-full px-4 py-2 flex items-center">
                   <input 
                     placeholder="Viết tin nhắn..." 
                     className="bg-transparent border-none flex-1 text-sm outline-none text-gray-900 dark:text-white"
                   />
                </div>
                <button className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 active:scale-95 transition-all">
                   <Send size={18} className="translate-x-[1px]" />
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
