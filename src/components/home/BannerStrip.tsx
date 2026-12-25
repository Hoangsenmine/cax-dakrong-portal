import Link from "next/link";
import { ArrowRight, MessageCircle, Shield, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/lib/db";

export function BannerStripOne() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Link
        href="/tin-tuc?category=ACTIVITIES"
        className="group relative flex min-h-[112px] items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#b91c1c] px-6 py-5 text-white shadow-sm transition hover:shadow-md"
      >
        <div className="dongson-overlay pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 max-w-[75%]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#fde68a]">
            <Shield className="h-3.5 w-3.5" />
            Truyền thống Công an nhân dân
          </span>
          <h3 className="mt-1 text-base font-extrabold uppercase leading-snug text-white sm:text-lg">
            TRUYỀN THỐNG, THÀNH TỰU CÔNG AN NHÂN DÂN VIỆT NAM
          </h3>
        </div>
        <span className="relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#fde047] px-4 py-2 text-xs font-extrabold text-[#7f1d1d] shadow transition group-hover:scale-105 sm:text-sm">
          Xem chi tiết
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>

      <Link
        href="/tin-tuc?category=DOMESTIC"
        className="group relative flex min-h-[112px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#fde047] bg-gradient-to-r from-[#fef9c3] via-[#fef08a] to-[#fde68a] px-6 py-5 text-center shadow-sm transition hover:shadow-md"
      >
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#991b1b]">
          Thi đua lập thành tích
        </span>
        <h3 className="mt-1 text-sm font-extrabold uppercase leading-snug text-[#7f1d1d] sm:text-base">
          CHÀO MỪNG ĐẠI HỘI THI ĐUA YÊU NƯỚC TOÀN QUỐC
          <br />
          VÀ PHONG TRÀO &ldquo;VÌ AN NINH TỔ QUỐC&rdquo;
        </h3>
      </Link>
    </section>
  );
}

export function BannerStripTwo() {
  const items = [
    {
      href: "/dich-vu-cong",
      label: "Chuyển đổi số Quốc gia",
      title: "ĐẨY MẠNH ĐỀ ÁN 06 & ĐỊNH DANH ĐIỆN TỬ VNeID",
      gradient: "from-[#1e3a8a] to-[#1d4ed8]",
    },
    {
      href: "/thu-tuc-hanh-chinh",
      label: "Cải cách hành chính",
      title: "THỦ TỤC NHANH GỌN • MINH BẠCH • PHỤC VỤ NHÂN DÂN",
      gradient: "from-[#7f1d1d] to-[#b91c1c]",
    },
    {
      href: "/cuoc-thi",
      label: "Hưởng ứng trực tuyến",
      title: "CUỘC THI TÌM HIỂU PHÁP LUẬT NĂM 2026",
      gradient: "from-[#065f46] to-[#047857]",
    },
  ];
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className={`group flex min-h-[96px] flex-col justify-center rounded-2xl bg-gradient-to-r ${item.gradient} px-5 py-4 text-white shadow-sm transition hover:shadow-md`}
        >
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#fde047]">
            <Sparkles className="h-3 w-3" />
            {item.label}
          </span>
          <h3 className="mt-1 text-sm font-extrabold leading-snug text-white group-hover:underline">
            {item.title}
          </h3>
        </Link>
      ))}
    </section>
  );
}

export function BannerStripThree() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Link
        href="/hop-thu-antt-truc-tuyen/gui?type=LUA_DAO_MANG"
        className="flex min-h-[92px] items-center justify-between rounded-2xl border border-[#fecaca] bg-gradient-to-r from-[#fef2f2] to-white px-6 py-4 shadow-sm transition hover:border-[#991b1b] hover:shadow-md"
      >
        <div>
          <p className="text-xs font-bold uppercase text-[#dc2626]">Cảnh báo nóng</p>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#7f1d1d] sm:text-base">
            TUYỆT ĐỐI KHÔNG BẤM LINK LẠ, KHÔNG CUNG CẤP MÃ OTP
          </h3>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-[#991b1b]" />
      </Link>

      <Link
        href="/van-ban-phap-luat"
        className="flex min-h-[92px] items-center justify-between rounded-2xl border border-[#fde68a] bg-gradient-to-r from-[#fefce8] to-white px-6 py-4 shadow-sm transition hover:border-[#b45309] hover:shadow-md"
      >
        <div>
          <p className="text-xs font-bold uppercase text-[#b45309]">Thư viện pháp luật</p>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#78350f] sm:text-base">
            CẬP NHẬT LUẬT, NGHỊ ĐỊNH, THÔNG TƯ MỚI NHẤT
          </h3>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-[#b45309]" />
      </Link>
    </section>
  );
}

export function BannerStripFour({ settings }: { settings: SiteSettings }) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Link
        href="/danh-sach-can-bo"
        className="flex min-h-[98px] flex-col justify-center rounded-2xl bg-gradient-to-r from-[#7f1d1d] to-[#991b1b] px-5 py-4 text-white shadow-sm transition hover:shadow-md"
      >
        <span className="text-[11px] font-semibold uppercase text-[#fde047]">
          Gần dân • Sát dân
        </span>
        <h3 className="mt-1 text-sm font-extrabold uppercase">
          TRA CỨU CẢNH SÁT KHU VỰC PHỤ TRÁCH TỪNG THÔN, BẢN
        </h3>
      </Link>

      <a
        href={settings.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex min-h-[98px] items-center justify-between rounded-2xl bg-gradient-to-r from-[#0284c7] to-[#2563eb] px-5 py-4 text-white shadow-sm transition hover:shadow-md"
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wide text-[#e0f2fe]">
            Kết nối cộng đồng
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold uppercase">
            THAM GIA NHÓM ZALO ANTT {settings.unitShortName}
          </h3>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 transition group-hover:scale-110">
          <MessageCircle className="h-5 w-5" />
        </span>
      </a>

      <Link
        href="/hop-thu-antt-truc-tuyen"
        className="flex min-h-[98px] flex-col justify-center rounded-2xl bg-gradient-to-r from-[#1e293b] to-[#334155] px-5 py-4 text-white shadow-sm transition hover:shadow-md"
      >
        <span className="text-[11px] font-semibold uppercase text-[#fde047]">
          Trực tuyến 24/7
        </span>
        <h3 className="mt-1 text-sm font-extrabold uppercase">
          TIẾP NHẬN PHẢN ÁNH &amp; TỐ GIÁC TỘI PHẠM ẨN DANH
        </h3>
      </Link>
    </section>
  );
}
