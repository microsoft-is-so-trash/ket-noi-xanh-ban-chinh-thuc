import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Kết Nối Xanh",
  description: "Nền tảng Thương mại điện tử & Mạng xã hội Nông nghiệp",
  manifest: "/manifest.json",
  themeColor: "#22c55e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.className} bg-background w-full h-[100dvh] fixed inset-0 overflow-hidden transition-colors`}>
        <div className="w-full h-full bg-background relative flex flex-col transition-colors">
          {children}
        </div>
      </body>
    </html>
  );
}
