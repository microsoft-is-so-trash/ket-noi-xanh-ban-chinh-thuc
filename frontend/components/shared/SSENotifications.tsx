"use client";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { getOrderStreamUrl } from "@/lib/api";
import { ToastNotification } from "@/components/shared/ToastNotification";

export default function SSENotifications() {
  const { addNotification, role } = useAppStore();

  useEffect(() => {
    // Only farmers receive order notifications in this demo
    if (role !== "farmer") return;

    const eventSource = new EventSource(getOrderStreamUrl());

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "new_order") {
          addNotification({
            id: Date.now().toString(),
            title: "Đơn hàng mới! 🎉",
            message: `${data.buyer_name} vừa đặt ${data.quantity} đơn vị: ${data.product_title}`,
            type: "success",
            timestamp: data.timestamp
          });
        }
      } catch (err) {
        // Ignore ping or malformed
      }
    };

    return () => {
      eventSource.close();
    };
  }, [role, addNotification]);

  return <ToastNotification />;
}
