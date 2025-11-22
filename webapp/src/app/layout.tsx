import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  display: "swap",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "منصة إعداد الاتفاقية الجماعية",
  description:
    "منصة تفاعلية باللغة العربية لتنظيم مضامين البحث حول الاتفاقية الجماعية وإدارة العلاقات المهنية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${notoArabic.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
