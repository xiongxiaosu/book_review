import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "分层书评",
  description: "按读者阶段查看书籍评价",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
