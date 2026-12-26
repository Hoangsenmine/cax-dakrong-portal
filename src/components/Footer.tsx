import Image from "next/image";
import Link from "next/link";
import { Facebook, Mail, MapPin, MessageCircle, Phone, QrCode } from "lucide-react";
import type { SiteSettings } from "@/lib/db";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="no-print mt-12 text-white">
      <div className="border-t-2 border-[#fde047]/70 bg-[#991b1b] px-4 py-3 text-center shadow-inner">
        <p className="mx-auto max-w-[1400px] text-xs font-medium text-[#fefce8] sm:text-sm">
          {settings.slogan}
        </p>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-br from-[#6b1414] via-[#530d0d] to-[#3b0808]">
        <div className="dongson-overlay-footer pointer-events-none absolute inset-0 opacity-55" />

        <div className="relative mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            {/* Left: Official Công an hiệu + Unit Info */}
            <div className="flex flex-col items-start gap-4 md:col-span-5">
              <div className="flex items-center gap-4">
                <Image
                  src={settings.logoPath}
                  alt={`Công an hiệu ${settings.unitName}`}
                  width={108}
                  height={94}
                  className="h-20 w-auto shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] sm:h-[94px]"
                />
                <div>
                  <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#fde047] sm:text-2xl">
                    {settings.unitName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-white/95 sm:text-base">
                    {settings.provinceName}
                  </p>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-white/80 sm:text-[13px]">
                    Cổng thông tin điện tử phục vụ công tác tuyên truyền pháp luật, bảo đảm an ninh
                    trật tự và cung cấp dịch vụ công trực tuyến cho nhân dân trên địa bàn.
                  </p>
                </div>
              </div>
              <p className="text-xs text-white/65">
                Ghi rõ nguồn &ldquo;Cổng thông tin điện tử {settings.unitShortName}&rdquo; khi phát
                hành lại thông tin từ website này.
              </p>
            </div>

            {/* Middle: Contact */}
            <div className="md:col-span-5">
              <h3 className="mb-4 border-b border-[#fde047]/35 pb-2 text-base font-bold uppercase tracking-wide text-[#fde047]">
                Liên Hệ Trực Tiếp
              </h3>
              <ul className="space-y-2.5 text-sm text-white/90">
                {settings.addresses.map((addr, idx) => (
                  <li key={`${addr.label}-${idx}`} className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fde047]" />
                    <a
                      href={addr.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[#fde047]"
                    >
                      <span className="font-semibold text-white">{addr.label}:</span> {addr.detail}
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#fde047]" />
                  <a href={`tel:${settings.hotlineTel}`} className="transition hover:text-[#fde047]">
                    <span className="font-semibold text-white">Hotline Trực ban:</span>{" "}
                    {settings.hotlineLabel}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#fde047]" />
                  <a href={`mailto:${settings.email}`} className="transition hover:text-[#fde047]">
                    <span className="font-semibold text-white">Email:</span> {settings.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Facebook className="h-4 w-4 shrink-0 text-[#fde047]" />
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#fde047]"
                  >
                    {settings.facebookLabel}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#fde047]" />
                  <a
                    href={settings.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#fde047]"
                  >
                    {settings.zaloLabel}
                  </a>
                </li>
              </ul>
            </div>

            {/* Right: Compact Scannable QR Card */}
            <div className="flex flex-col items-start md:col-span-2 md:items-center">
              <h3 className="mb-3 border-b border-[#fde047]/35 pb-2 text-center text-sm font-bold uppercase tracking-wide text-[#fde047] md:w-full">
                Quét Mã QR
              </h3>
              <Link
                href="/ma-qr"
                className="group flex flex-col items-center rounded-2xl border border-[#fde047]/60 bg-white p-2.5 text-center shadow-lg transition hover:scale-105"
              >
                <img
                  src="/images/qr/qr-trang-chu.png"
                  alt="Quét mã QR vào Cổng thông tin"
                  className="h-28 w-28 object-contain"
                />
                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#991b1b] group-hover:underline">
                  <QrCode className="h-3 w-3" />
                  Tải / In A4
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 bg-black/30 px-4 py-3.5 text-center text-xs text-white/80">
          © {settings.copyrightYear} Cổng thông tin điện tử {settings.unitName}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
