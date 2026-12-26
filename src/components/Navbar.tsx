"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, MoreHorizontal, QrCode, Search, X } from "lucide-react";
import type { SiteSettings } from "@/lib/db";

export const NAV_ITEMS = [
  { href: "/", label: "Trang chủ" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/thu-tuc-hanh-chinh", label: "Thủ tục hành chính" },
  { href: "/van-ban-phap-luat", label: "Văn bản pháp luật" },
  { href: "/cuoc-thi", label: "Cuộc thi" },
  { href: "/danh-sach-can-bo", label: "Danh sách cán bộ" },
  { href: "/hop-thu-antt-truc-tuyen", label: "Hộp thư ANTT trực tuyến" },
  { href: "/dich-vu-cong", label: "Dịch vụ công trực tuyến" },
];

interface NavbarProps {
  settings: SiteSettings;
  mobileOpen: boolean;
  onCloseMobileMenu: () => void;
  onOpenSearch: () => void;
}

export function Navbar({ settings, mobileOpen, onCloseMobileMenu, onOpenSearch }: NavbarProps) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <nav
        aria-label="Điều hướng chính"
        className="no-print sticky top-0 z-40 hidden border-b border-[#e5e7eb] bg-[#fefce8] shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:block"
      >
        <div className="mx-auto flex h-[56px] max-w-[1400px] items-center justify-center gap-1 px-4 lg:gap-1.5 lg:px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-1 lg:gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[14px] font-medium transition-colors lg:px-3.5 ${
                    active
                      ? "bg-[#991b1b] font-semibold text-white shadow-sm"
                      : "text-[#1f2937] hover:bg-[#fef2f2] hover:text-[#991b1b]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Overflow "..." dropdown */}
          <div className="relative shrink-0" ref={moreRef}>
            <button
              id="desktop-more-menu-button"
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-label="Mở thêm liên kết"
              aria-expanded={moreOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#1f2937] transition hover:bg-[#fef2f2] hover:text-[#991b1b]"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-[#e5e7eb] bg-white p-1.5 shadow-lg">
                <Link
                  href="/ma-qr"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-[#991b1b] transition hover:bg-[#fef2f2]"
                >
                  <span>Mã QR truy cập nhanh</span>
                  <QrCode className="h-4 w-4" />
                </Link>
                <div className="my-1 border-t border-[#f3f4f6]" />
                <a
                  href={settings.dvcQuocGiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#1f2937] transition hover:bg-[#fef2f2] hover:text-[#991b1b]"
                >
                  <span>Cổng DVC Quốc gia</span>
                  <ExternalLink className="h-4 w-4 text-[#6b7280]" />
                </a>
                <a
                  href={settings.dvcBoCongAnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#1f2937] transition hover:bg-[#fef2f2] hover:text-[#991b1b]"
                >
                  <span>Cổng DVC Bộ Công an</span>
                  <ExternalLink className="h-4 w-4 text-[#6b7280]" />
                </a>
              </div>
            )}
          </div>

          {/* Global search button */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm toàn bộ website"
            className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#7f1d1d] transition hover:bg-[#fef2f2] hover:text-[#991b1b]"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 sm:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={onCloseMobileMenu}
          />
          <div className="absolute right-0 top-0 flex h-full w-[290px] max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#991b1b] px-4 py-4 text-white">
              <span className="text-sm font-bold uppercase tracking-wide text-[#fde047]">
                Menu điều hướng
              </span>
              <button
                type="button"
                onClick={onCloseMobileMenu}
                aria-label="Đóng menu"
                className="rounded-lg p-1 text-white/90 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onCloseMobileMenu}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                          active
                            ? "bg-[#991b1b] font-semibold text-white"
                            : "text-[#1f2937] hover:bg-[#fef2f2] hover:text-[#991b1b]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-[#e5e7eb] pt-4">
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-[#6b7280]">
                  Liên kết ngoài
                </p>
                <Link
                  href="/ma-qr"
                  onClick={onCloseMobileMenu}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#991b1b] hover:bg-[#fef2f2]"
                >
                  <span>Mã QR truy cập nhanh</span>
                  <QrCode className="h-4 w-4" />
                </Link>
                <a
                  href={settings.dvcQuocGiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm text-[#374151] hover:bg-[#f3f4f6]"
                >
                  <span>Cổng DVC Quốc gia</span>
                  <ExternalLink className="h-4 w-4 text-[#6b7280]" />
                </a>
                <a
                  href={settings.dvcBoCongAnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm text-[#374151] hover:bg-[#f3f4f6]"
                >
                  <span>Cổng DVC Bộ Công an</span>
                  <ExternalLink className="h-4 w-4 text-[#6b7280]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
