import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "老吴咖啡实验室 | LAOWU-CAFE Labs",
  description: "老吴咖啡实验室：人工智能研究、具身智能、下一代个人终端与基本应用软件 LabSoft。",
  icons: {
    icon: { url: "/images/smile-favicon.png", type: "image/png", sizes: "64x64" },
    apple: { url: "/images/smile-apple-touch-icon.png", sizes: "180x180" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
