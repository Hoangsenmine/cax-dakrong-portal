"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, Search } from "lucide-react";
import type { SiteSettings } from "@/lib/db";

interface HeaderProps {
  settings: SiteSettings;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
}

const WEEKDAYS = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];

function formatVietnameseClock(date: Date) {
  const weekday = WEEKDAYS[date.getDay()];
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return {
    dateStr: `${weekday}, ${day}/${month}/${year}`,
    timeStr: `${hours}:${minutes}:${seconds}`,
  };
}

export function Header({ settings, onOpenMobileMenu, onOpenSearch }: HeaderProps) {
  const [clock, setClock] = useState<{ dateStr: string; timeStr: string } | null>(null);

  useEffect(() => {
    setClock(formatVietnameseClock(new Date()));
    const timer = window.setInterval(() => {
      setClock(formatVietnameseClock(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="no-print relative overflow-hidden border-b-2 border-[#fde047]/70 bg-gradient-to-r from-[#6b1414] via-[#991b1b] to-[#6b1414] text-white shadow-md">
      {/* Subtle Đông Sơn bronze drum pattern */}
      <div className="dongson-overlay pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto flex h-[84px] max-w-[1400px] items-center justify-between px-4 sm:h-[104px] sm:px-6">
        {/* Left: Emblem + Unit Name */}
        <Link href="/" className="group flex items-center gap-3 sm:gap-4">
          <div className="relative h-14 w-16 shrink-0 sm:h-[74px] sm:w-[86px]">
            <Image
              src={settings.logoPath}
              alt={`Công an hiệu ${settings.unitName}`}
              width={86}
              height={74}
              className="h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)] transition-transform group-hover:scale-105"
              priority
            />
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-extrabold uppercase tracking-wide text-[#fde047] drop-shadow-sm sm:text-2xl md:text-[27px]">
              {settings.unitName}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-white/95 sm:text-sm md:text-[15px]">
              {settings.provinceName}
            </p>
          </div>
        </Link>

        {/* Right: Desktop Live Clock */}
        <div className="hidden items-center sm:flex">
          <div className="min-w-[178px] rounded-2xl border border-[#fde68a]/40 bg-white px-5 py-2.5 text-center shadow-md">
            <div className="text-[12px] font-medium text-[#4b5563]">
              {clock ? clock.dateStr : "Đang tải ngày..."}
            </div>
            <div className="mt-0.5 text-[22px] font-extrabold leading-none tracking-wider text-[#991b1b] tabular-nums">
              {clock ? clock.timeStr : "--:--:--"}
            </div>
          </div>
        </div>

        {/* Right: Mobile actions */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm toàn bộ website"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Mở menu điều hướng"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
