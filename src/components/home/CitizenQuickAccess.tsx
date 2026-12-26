import Link from "next/link";
import {
  ChevronRight,
  FileText,
  Globe,
  QrCode,
  Search,
  Send,
  Users,
} from "lucide-react";

const QUICK_ITEMS = [
  {
    href: "/thu-tuc-hanh-chinh",
    title: "Thủ tục hành chính",
    desc: "Cư trú, Căn cước, Đăng ký xe, PCCC",
    icon: FileText,
    color: "bg-[#fef2f2] text-[#991b1b] border-[#fecaca]",
    hover: "hover:border-[#991b1b]",
  },
  {
    href: "/dich-vu-cong",
    title: "Dịch vụ công trực tuyến",
    desc: "Nộp hồ sơ Bộ Công an 24/7",
    icon: Globe,
    color: "bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]",
    hover: "hover:border-[#1d4ed8]",
  },
  {
    href: "/hop-thu-antt-truc-tuyen/gui",
    title: "Gửi phản ánh / Tố giác",
    desc: "Bảo mật tuyệt đối, hỗ trợ ẩn danh",
    icon: Send,
    color: "bg-[#fef2f2] text-[#dc2626] border-[#fecaca]",
    hover: "hover:border-[#dc2626]",
  },
  {
    href: "/hop-thu-antt-truc-tuyen/tra-cuu",
    title: "Tra cứu kết quả xử lý",
    desc: "Kiểm tra bằng mã biên nhận 6 ký tự",
    icon: Search,
    color: "bg-[#f0fdf4] text-[#15803d] border-[#bbf7d0]",
    hover: "hover:border-[#15803d]",
  },
  {
    href: "/danh-sach-can-bo",
    title: "Cảnh sát khu vực 11 thôn",
    desc: "SĐT cán bộ phụ trách từng địa bàn",
    icon: Users,
    color: "bg-[#fefce8] text-[#a16207] border-[#fde68a]",
    hover: "hover:border-[#a16207]",
  },
  {
    href: "/ma-qr",
    title: "Mã QR & Tờ rơi in A4",
    desc: "Quét mã truy cập nhanh bằng điện thoại",
    icon: QrCode,
    color: "bg-[#f5f3ff] text-[#6d28d9] border-[#ddd6fe]",
    hover: "hover:border-[#6d28d9]",
  },
];

export function CitizenQuickAccess() {
  return (
    <section
      aria-label="Tổng quan tiện ích công dân"
      className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#f3f4f6] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#991b1b] text-xs font-extrabold text-[#fde047]">
            I
          </span>
          <div>
            <h2 className="text-[15px] font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-base">
              TỔNG QUAN TIỆN ÍCH CÔNG DÂN — TRUY CẬP NHANH
            </h2>
            <p className="text-xs text-[#6b7280]">
              Chọn đúng mục bạn cần để thực hiện thủ tục, tra cứu hoặc liên hệ trực ban nhanh nhất.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3.5 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-3.5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md ${item.hover}`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition group-hover:scale-105 ${item.color}`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[14.5px] font-bold text-[#111827] transition group-hover:text-[#991b1b]">
                  {item.title}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#4b5563]">{item.desc}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#9ca3af] transition group-hover:translate-x-0.5 group-hover:text-[#991b1b]" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
