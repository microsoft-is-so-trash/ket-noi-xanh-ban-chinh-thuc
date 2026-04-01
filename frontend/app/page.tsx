"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";

export default function RootPage() {
  const router = useRouter();
  const { role } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!role) {
      router.replace("/login");
    } else {
      router.replace("/home");
    }
  }, [role, router, mounted]);

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-primary-500 animate-pulse">Đang tải Kết Nối Xanh...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-primary-500 animate-pulse">Đang tải Kết Nối Xanh...</div>
    </div>
  );
}
