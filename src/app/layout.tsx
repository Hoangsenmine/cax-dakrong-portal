import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PublicShell } from "@/components/PublicShell";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings.siteTitle || `Cổng Thông Tin - ${settings.unitName}`,
    description: settings.siteDescription,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  return (
    <html lang="vi" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#f5f5f5] font-sans text-[#111827] antialiased">
        <PublicShell settings={settings}>{children}</PublicShell>
      </body>
    </html>
  );
}
