import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quản trị viên - Cổng Thông Tin Công An Xã",
  description: "Khu vực quản trị nội dung và hộp thư ANTT trực tuyến.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#f3f4f6] text-[#111827]">{children}</div>;
}
