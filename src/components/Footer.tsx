import Image from "next/image";
import { Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/db";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="mt-10 text-white">
      <div className="bg-[#991b1b] px-4 py-3 text-center shadow-inner">
        <p className="mx-auto max-w-[1400px] text-xs font-medium text-[#fefce8] sm:text-sm">
          {settings.slogan}
        </p>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-br from-[#7f1d1d] via-[#5c0d0d] to-[#450a0a]">
        <div className="dongson-overlay-footer pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="flex flex-col items-start gap-4 md:col-span-6 lg:col-span-7">
              <div className="flex items-center gap-4">
                <Image
                  src={settings.logoPath}
                  alt={`Biểu trưng ${settings.unitName}`}
                  width={104}
                  height={104}
                  className="h-20 w-20 shrink-0 object-contain drop-shadow-lg sm:h-[104px] sm:w-[104px]"
                />
                <div>
                  <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#fde047] sm:text-2xl">
                    {settings.unitName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-white/90 sm:text-base">
                    {settings.provinceName}
                  </p>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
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

            <div className="md:col-span-6 lg:col-span-5">
              <h3 className="mb-4 border-b border-[#fde047]/30 pb-2 text-lg font-bold uppercase tracking-wide text-[#fde047]">
                Liên Hệ
              </h3>
              <ul className="space-y-3 text-sm text-white/90">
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
          </div>
        </div>

        <div className="border-t border-white/15 bg-black/25 px-4 py-3.5 text-center text-xs text-white/80">
          © {settings.copyrightYear} Cổng thông tin điện tử {settings.unitName}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
