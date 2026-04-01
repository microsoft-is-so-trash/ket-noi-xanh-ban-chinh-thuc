"use client";
import { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { AnimatePresence, motion } from "framer-motion";

export function ToastNotification() {
  const { notifications, clearNotifications } = useAppStore();
  const [visible, setVisible] = useState(false);
  const latestNotification = notifications[0];

  useEffect(() => {
    if (latestNotification) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [latestNotification]);

  return (
    <AnimatePresence>
      {visible && latestNotification && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 16, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          className="fixed top-0 left-0 right-0 z-[100] w-[calc(100%-2rem)] max-w-sm mx-auto flex items-center p-4 bg-green-500 rounded-2xl shadow-xl text-white pointer-events-auto"
        >
          <div className="bg-white/20 p-2 rounded-xl text-white min-w-[3rem] text-center">
            {latestNotification.title.includes('🎉') ? '🎉' : '🔔'}
          </div>
          <div className="flex-1 ml-4">
            <h4 className="font-bold text-base leading-tight">
              {latestNotification.title}
            </h4>
            <p className="text-sm mt-1 text-green-50 leading-tight">
              {latestNotification.message}
            </p>
          </div>
          <button 
            type="button" 
            onClick={() => setVisible(false)}
            className="p-2 ml-2 hover:bg-white/20 rounded-xl"
            aria-label="Đóng"
          >
            <span className="sr-only">Đóng</span>
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
