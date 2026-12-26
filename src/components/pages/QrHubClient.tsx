"use client";

import Image from "next/image";
import { Copy, Download, ExternalLink, Printer, QrCode } from "lucide-react";
import { toast } from "sonner";
import type { SiteSettings } from "@/lib/db";

const BASE_URL = "https://cax-dakrong-portal.onrender.com";

const SUB_QRS = [
  {
    title: "Gửi phản ánh / Tố giác ANTT",
    desc: "Quét để gửi tin báo nhanh, hỗ trợ ẩn danh 24/7.",
    image: "/images/qr/qr-hop-thu-antt.png",
    url: `${BASE_URL}/hop-thu-antt-truc-tuyen/gui`,
    fileName: "QR-Hop-Thu-ANTT-Cong-An-Xa-Dakrong.png",
    badge: "Bảo mật 24/7",
    accent: "text-[#dc2626] bg-[#fef2f2]",
  },
  {
    title: "Thủ tục hành chính",
    desc: "Xem hướng dẫn hồ sơ cư trú, căn cước, đăng ký xe.",
    image: "/images/qr/qr-thu-tuc.png",
    url: `${BASE_URL}/thu-tuc-hanh-chinh`,
    fileName: "QR-Thu-Tuc-Hanh-Chinh-Cong-An-Xa-Dakrong.png",
    badge: "Hướng dẫn chi tiết",
    accent: "text-[#1d4ed8] bg-[#eff6ff]",
  },
  {
    title: "Dịch vụ công trực tuyến",
    desc: "Chuyển nhanh tới Cổng Dịch vụ công Bộ Công an.",
    image: "/images/qr/qr-dich-vu-cong.png",
    url: `${BASE_URL}/dich-vu-cong`,
    fileName: "QR-Dich-Vu-Cong-Cong-An-Xa-Dakrong.png",
    badge: "Nộp hồ sơ online",
    accent: "text-[#15803d] bg-[#dcfce7]",
  },
  {
    title: "Cảnh sát khu vực 11 thôn",
    desc: "Tra cứu SĐT cán bộ phụ trách từng thôn, bản.",
    image: "/images/qr/qr-can-bo.png",
    url: `${BASE_URL}/danh-sach-can-bo`,
    fileName: "QR-Canh-Sat-Khu-Vuc-Cong-An-Xa-Dakrong.png",
    badge: "Gần dân • Sát dân",
    accent: "text-[#b45309] bg-[#fef3c7]",
  },
];

export function QrHubClient({ settings }: { settings: SiteSettings }) {
  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Đã sao chép đường dẫn!");
    } catch {
      toast.info(url);
    }
  };

  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Screen-only Header */}
      <div className="no-print flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-4 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef2f2] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
            <QrCode className="h-3.5 w-3.5" />
            Chuyển đổi số cơ sở
          </span>
          <h1 className="mt-2 text-2xl font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-3xl">
            MÃ QR TRUY CẬP CỔNG THÔNG TIN
          </h1>
          <p className="mt-1 text-sm text-[#4b5563]">
            Dùng camera điện thoại hoặc Zalo quét mã để truy cập ngay — hỗ trợ tải ảnh PNG và in tờ
            rơi A4 dán tại trụ sở, nhà văn hóa các thôn.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
        >
          <Printer className="h-4 w-4" />
          In Tờ rơi A4 (Dán trụ sở / thôn)
        </button>
      </div>

      {/* Main QR Card / Printable A4 Poster */}
      <section className="qr-print-poster overflow-hidden rounded-3xl border-2 border-[#991b1b]/25 bg-white shadow-md">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#6b1414] via-[#991b1b] to-[#6b1414] px-6 py-7 text-center text-white sm:py-8">
          <div className="dongson-overlay pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <Image
              src={settings.logoPath}
              alt={`Công an hiệu ${settings.unitName}`}
              width={86}
              height={74}
              className="h-[72px] w-auto object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#fde68a]">
                {settings.provinceName}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-wide text-[#fde047] sm:text-3xl">
                {settings.unitName}
              </h2>
              <p className="mt-1 text-sm font-semibold text-white/95">
                QUÉT MÃ QR ĐỂ TRUY CẬP CỔNG THÔNG TIN ĐIỆN TỬ
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="rounded-3xl border-4 border-[#991b1b] bg-white p-3 shadow-lg">
              <img
                src="/images/qr/qr-trang-chu.png"
                alt="Mã QR Cổng thông tin Công an xã Đakrông"
                className="h-64 w-64 object-contain sm:h-72 sm:w-72"
              />
            </div>
            <p className="mt-3 text-center text-xs font-bold text-[#991b1b]">
              {BASE_URL}/
            </p>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div>
              <h3 className="text-xl font-extrabold text-[#111827]">
                Hướng dẫn quét mã trong 3 giây:
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#374151]">
                <li>
                  <strong className="text-[#991b1b]">Bước 1:</strong> Mở ứng dụng{" "}
                  <strong>Camera</strong> trên điện thoại hoặc <strong>Zalo</strong> (chọn biểu
                  tượng quét QR).
                </li>
                <li>
                  <strong className="text-[#991b1b]">Bước 2:</strong> Hướng camera vào mã QR màu
                  đỏ bên cạnh.
                </li>
                <li>
                  <strong className="text-[#991b1b]">Bước 3:</strong> Chạm vào đường link hiện ra
                  để vào <strong>Cổng Thông Tin Điện Tử {settings.unitShortName}</strong>.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-[#fde68a] bg-[#fefce8] p-4 text-sm text-[#78350f]">
              <p className="font-bold text-[#991b1b]">Thông tin hỗ trợ trực tiếp:</p>
              <p className="mt-1">
                <strong>Hotline trực ban 24/7:</strong> {settings.hotline}
              </p>
              <p className="mt-0.5">
                <strong>Trụ sở:</strong> {settings.addresses[0]?.detail}
              </p>
            </div>

            <div className="no-print flex flex-wrap gap-3">
              <a
                href="/images/qr/qr-trang-chu.png"
                download="QR-Cong-Thong-Tin-Cong-An-Xa-Dakrong.png"
                className="inline-flex items-center gap-2 rounded-xl bg-[#991b1b] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
              >
                <Download className="h-4 w-4" />
                Tải ảnh QR (.png)
              </a>
              <button
                type="button"
                onClick={() => void copyLink(`${BASE_URL}/`)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-bold text-[#1f2937] transition hover:border-[#991b1b] hover:bg-[#fef2f2] hover:text-[#991b1b]"
              >
                <Copy className="h-4 w-4" />
                Sao chép link
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#fde047] bg-[#fefce8] px-5 py-2.5 text-sm font-bold text-[#7f1d1d] transition hover:bg-[#fef08a]"
              >
                <Printer className="h-4 w-4" />
                In tờ rơi A4
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Sub-QRs */}
      <section className="no-print space-y-4">
        <h2 className="text-lg font-extrabold uppercase tracking-wide text-[#991b1b]">
          Mã QR chuyên mục truy cập trực tiếp
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUB_QRS.map((item) => (
            <div
              key={item.fileName}
              className="flex flex-col items-center rounded-2xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm transition hover:shadow-md"
            >
              <span className={`mb-2 rounded-full px-3 py-0.5 text-[11px] font-bold ${item.accent}`}>
                {item.badge}
              </span>
              <h3 className="text-sm font-extrabold text-[#111827]">{item.title}</h3>
              <p className="mt-1 min-h-[36px] text-xs text-[#4b5563]">{item.desc}</p>
              <div className="my-4 rounded-2xl border-2 border-[#e5e7eb] bg-white p-2 shadow-sm">
                <img src={item.image} alt={item.title} className="h-44 w-44 object-contain" />
              </div>
              <div className="mt-auto flex w-full gap-2">
                <a
                  href={item.image}
                  download={item.fileName}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#991b1b] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#7f1d1d]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Tải PNG
                </a>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Mở đường dẫn"
                  className="inline-flex items-center justify-center rounded-xl border border-[#e5e7eb] px-3 py-2 text-[#374151] transition hover:border-[#991b1b] hover:text-[#991b1b]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => void copyLink(item.url)}
                  title="Sao chép link"
                  className="inline-flex items-center justify-center rounded-xl border border-[#e5e7eb] px-3 py-2 text-[#374151] transition hover:border-[#991b1b] hover:text-[#991b1b]"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
