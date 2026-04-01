"use client";
import { useEffect, useState, useRef } from "react";
import { chatWithAI } from "@/lib/api";
import { useAppStore } from "@/store/useAppStore";
import { Bot, User as UserIcon, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from 'react-markdown';

interface Message {
  role: "model" | "user";
  content: string;
}

export default function AiTab() {
  const { role } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: role === "farmer" 
        ? "Chào bạn, mình là Kỹ sư Nông nghiệp Nguyễn Minh Tuấn. Mình có thể giúp gì cho bạn hôm nay?"
        : "Chào bạn, mình là Chuyên gia thực phẩm sạch Lê Thanh Hà. Bạn cần mình tư vấn gì không?",
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading || !role) return;

    const userMsg = input;
    setInput("");
    const newMessages = [...messages, { role: "user", content: userMsg } as Message];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await chatWithAI(
        newMessages.map(m => ({ role: m.role, content: m.content })),
        role,
        sessionId || undefined
      );
      
      setSessionId(res.session_id);
      setMessages(prev => [...prev, { role: "model", content: res.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "model", content: "Xin lỗi, hiện tại hệ thống AI đang quá tải." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-row h-full bg-gray-50 dark:bg-gray-950 w-full relative transition-colors">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-white dark:bg-gray-900 relative border-r border-gray-100 dark:border-gray-800 transition-colors">
        
        {/* Header Desktop */}
        <div className="hidden md:flex h-16 border-b border-gray-100 dark:border-gray-800 items-center px-6 bg-white dark:bg-gray-900 shrink-0 transition-colors">
          <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mr-3">
            <Bot size={18} />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 dark:text-white">Trợ Lý Thông Minh</h2>
            <p className="text-[10px] text-green-600 dark:text-green-400 font-bold tracking-widest uppercase">Online</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5 pb-24 scroll-smooth">
           <AnimatePresence initial={false}>
              {messages.map((msg, i) => {
                const isAi = msg.role === "model";
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={i} 
                    className={`flex gap-3 md:gap-4 max-w-[90%] md:max-w-[85%] ${isAi ? "self-start" : "self-end flex-row-reverse float-right clear-both"}`}
                  >
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 ${isAi ? "bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 shadow-sm" : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"}`}>
                      {isAi ? <Bot size={18} className="md:w-5 md:h-5" /> : <UserIcon size={18} className="md:w-5 md:h-5" />}
                    </div>
                    <div className={`p-3.5 md:p-4 rounded-2xl md:rounded-3xl text-[15px] leading-relaxed relative ${
                      isAi 
                       ? "bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm" 
                       : "bg-primary-600 text-white shadow-md rounded-tr-sm"
                    }`}>
                      <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
                        <ReactMarkdown>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
           </AnimatePresence>
           
           {loading && (
             <div className="flex gap-3 md:gap-4 max-w-[85%] self-start">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                   <Bot size={18} />
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl rounded-tl-sm flex items-center gap-1">
                   <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                   <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                   <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
             </div>
           )}
           <div ref={endRef} className="h-4 clear-both" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800">
          <div className="flex gap-2 items-center bg-gray-50 dark:bg-gray-800 p-1.5 md:p-2 rounded-full border border-gray-200 dark:border-gray-700 pr-2 md:pr-3 focus-within:ring-2 focus-within:ring-primary-500/30 transition-all">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Bạn muốn hỏi gì hôm nay?..."
              className="flex-1 bg-transparent px-4 py-2 outline-none text-[15px] md:text-base text-gray-900 dark:text-white"
              disabled={loading}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="w-10 h-10 md:w-12 md:h-12 bg-primary-500 rounded-full flex items-center justify-center text-white disabled:bg-gray-300 dark:disabled:bg-gray-700 transition-colors shadow-md active:scale-95"
            >
              <Send size={18} className="translate-x-[1px] translate-y-[-1px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Suggestion Sidebar Desktop */}
      <div className="hidden xl:flex flex-col w-80 bg-white dark:bg-gray-900 border-l border-gray-100 dark:border-gray-800 p-6 overflow-y-auto shrink-0 z-10 transition-colors">
        <h3 className="font-bold text-gray-800 dark:text-white mb-5 flex items-center gap-2 text-lg">
          <Sparkles className="text-primary-500" size={22} />
          Gợi ý chủ đề
        </h3>
        
        <div className="space-y-3">
          {role === 'farmer' ? (
            <SuggestionItem text="Tư vấn lá cà phê bị vàng" onClick={() => setInput("Tại sao lá cà phê nhà tôi bị vàng úa?")} />
          ) : (
            <SuggestionItem text="Cách nhận biết sầu riêng Ri6 chính gốc" onClick={() => setInput("Làm sao để nhận biết sầu riêng Ri6 chuẩn?")} />
          )}
          <SuggestionItem text="Phân tích chất lượng sầu riêng qua ảnh" onClick={() => setInput("Hệ thống có phân tích được sầu riêng qua ảnh không?")} />
          <SuggestionItem text="Giá hồ tiêu hôm nay" onClick={() => setInput("Giá hồ tiêu tại Đắk Lắk hôm nay?")} />
        </div>
      </div>
    </div>
  );
}

function SuggestionItem({ text, onClick }: { text: string, onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full text-left p-3.5 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all text-[14px] font-medium text-gray-700 dark:text-gray-300 shadow-sm">
      {text}
    </button>
  );
}
