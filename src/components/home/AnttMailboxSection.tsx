"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Lock,
  Phone,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { ANTT_CATEGORIES, HOME_DEMO_EXAMPLES } from "@/data/antt";
import type { SiteSettings } from "@/lib/db";

export function AnttMailboxSection({ settings }: { settings: SiteSettings }) {
  const [demoIdx, setDemoIdx] = useState(0);
  const [phase, setPhase] = useState<"scanning" | "done">("done");

  useEffect(() => {
    const cycle = window.setInterval(() => {
      setPhase("scanning");
      window.setTimeout(() => {
        setDemoIdx((prev) => (prev + 1) % HOME_DEMO_EXAMPLES.length);
        setPhase("done");
      }, 900);
    }, 5200);
    return () => window.clearInterval(cycle);
  }, []);

  const demo = HOME_DEMO_EXAMPLES[demoIdx];
  const featuredCategories = ANTT_CATEGORIES.filter((c) => c.featuredOnHome);

  return (
    <section className="space-y-5">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-2.5">
        <div className="relative">
          <h2 className="text-lg font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-xl">
            HỘP THƯ ANTT TRỰC TUYẾN
          </h2>
          <span className="absolute -bottom-[11px] left-0 h-[3px] w-24 rounded-full bg-[#991b1b]" />
        </div>
        <Link
          href="/hop-thu-antt-truc-tuyen"
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#991b1b] hover:underline sm:text-[13px]"
        >
          <span>Xem tất cả</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Sub-card 1: Split CTA + Animated Demo Preview */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm lg:grid-cols-12 lg:p-7">
        {/* Left side */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#fef2f2] px-3 py-1 text-xs font-bold text-[#991b1b]">
            <ShieldAlert className="h-3.5 w-3.5" />
            Tiếp nhận ý kiến &amp; Tố giác tội phạm
          </span>
          <h3 className="text-xl font-extrabold leading-snug text-[#111827] sm:text-2xl">
            Gửi phản ánh an ninh trật tự nhanh chóng, an toàn và bảo mật
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">
            Kênh tiếp nhận trực tuyến 24/7 của {settings.unitShortName}. Bạn có thể gửi thông tin
            kèm hình ảnh, âm thanh, định vị hoặc gửi ẩn danh hoàn toàn và theo dõi tiến độ xử lý
            bằng mã biên nhận 6 ký tự.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/hop-thu-antt-truc-tuyen/gui"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
            >
              <Send className="h-4 w-4" />
              Gửi ý kiến / Tố giác ngay
            </Link>
            <Link
              href="/hop-thu-antt-truc-tuyen/tra-cuu"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-bold text-[#1f2937] transition hover:border-[#991b1b] hover:bg-[#fef2f2] hover:text-[#991b1b]"
            >
              <Search className="h-4 w-4" />
              Tra cứu kết quả
            </Link>
          </div>

          <div className="mt-5 space-y-2 border-t border-[#f3f4f6] pt-4 text-[13px] font-medium text-[#374151]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16a34a]" />
              <span>Bảo mật danh tính theo Điều 25 Luật Tố cáo</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16a34a]" />
              <span>Tiếp nhận trực tuyến 24/7 • Cấp mã tra cứu tức thì</span>
            </div>
          </div>
        </div>

        {/* Right side: Animated AI normalization preview */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#fecaca] bg-[#fafafa] shadow-inner">
            <div className="flex items-center justify-between border-b border-[#fee2e2] bg-[#fef2f2] px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#991b1b]">
                <Sparkles className="h-4 w-4" />
                <span>Minh họa cách gửi phản ánh</span>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                  phase === "scanning"
                    ? "bg-[#fef3c7] text-[#b45309]"
                    : "bg-[#dcfce7] text-[#15803d]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    phase === "scanning" ? "animate-pulse bg-[#f59e0b]" : "bg-[#16a34a]"
                  }`}
                />
                {phase === "scanning" ? "Đang rà soát..." : "Đã rà soát nội dung"}
              </span>
            </div>

            <div className="space-y-3 p-4">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
                  Người dân nhập nội dung thô:
                </p>
                <div className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 text-[13px] italic text-[#4b5563]">
                  &ldquo;{demo.raw}&rdquo;
                </div>
              </div>

              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-[#991b1b]">
                  Hệ thống chuẩn hóa gửi trực ban:
                </p>
                <div
                  className={`rounded-xl border border-[#fecaca] bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111827] transition-opacity duration-300 ${
                    phase === "scanning" ? "opacity-50" : "opacity-100"
                  }`}
                >
                  {demo.normalized}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 text-[11.5px]">
                <span className="rounded-full bg-[#fef2f2] px-2.5 py-1 font-semibold text-[#991b1b]">
                  Nhóm: {demo.group}
                </span>
                <span className="rounded-full bg-[#eff6ff] px-2.5 py-1 font-semibold text-[#1d4ed8]">
                  Lĩnh vực: {demo.field}
                </span>
                <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 font-semibold text-[#15803d]">
                  Địa bàn: {demo.area}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-card 2: 3x2 Crime Reporting Quick Grid */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm lg:p-6">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-[15px] font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-base">
              PHÒNG CHỐNG TỘI PHẠM &amp; TỆ NẠN XÃ HỘI
            </h3>
            <p className="mt-0.5 text-xs text-[#6b7280] sm:text-sm">
              Chọn chuyên mục để gửi tin nhanh. Bạn có thể lựa chọn gửi ẩn danh.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#f0fdf4] px-3 py-1 text-xs font-semibold text-[#15803d]">
            <Lock className="h-3.5 w-3.5" />
            Hỗ trợ gửi ẩn danh
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCategories.map((cat) => (
            <Link
              key={cat.key}
              href={`/hop-thu-antt-truc-tuyen/gui?type=${cat.key}`}
              className="group flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-4 transition hover:border-[#991b1b] hover:bg-[#fef2f2] hover:shadow-sm"
            >
              <div>
                <h4 className="text-[15px] font-bold text-[#111827] group-hover:text-[#991b1b]">
                  {cat.label}
                </h4>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#4b5563]">
                  {cat.shortDesc}
                </p>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#991b1b]">
                <span>Gửi tin báo chuyên mục này</span>
                <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Sub-card 3: Safety Advisories & Hotline */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#fecaca] bg-gradient-to-r from-[#fef2f2] via-white to-[#fefce8] p-5 shadow-sm md:flex-row md:items-center lg:p-6">
        <div className="space-y-2">
          <h3 className="flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-wide text-[#991b1b]">
            <AlertTriangle className="h-5 w-5 text-[#dc2626]" />
            Khuyến cáo an ninh &amp; Phòng ngừa tội phạm
          </h3>
          <ul className="space-y-1.5 text-[13.5px] text-[#374151]">
            <li>• Tuyệt đối không cung cấp mã OTP, mật khẩu ngân hàng hay bấm link lạ tự xưng cơ quan chức năng.</li>
            <li>• Nâng cao cảnh giác khóa cửa, bảo quản tài sản cá nhân và phương tiện vào ban đêm.</li>
            <li>• Kịp thời thông báo khi phát hiện đối tượng nghi vấn ma túy, cờ bạc hoặc tín dụng đen tại địa bàn.</li>
          </ul>
        </div>
        <a
          href={`tel:${settings.hotlineTel}`}
          className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#991b1b] px-6 py-3.5 text-center text-sm font-extrabold text-[#fde047] shadow-md transition hover:bg-[#7f1d1d]"
        >
          <Phone className="h-5 w-5 text-white" />
          <span>Hotline: {settings.hotline}</span>
        </a>
      </div>
    </section>
  );
}
