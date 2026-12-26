"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUp, Facebook, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/db";
import { AiAssistantWidget } from "./AiAssistantWidget";

export function FloatingActions({ settings }: { settings: SiteSettings }) {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AiAssistantWidget
        settings={settings}
        open={chatOpen}
        onClose={() => setChatOpen(false)}
      />

      <div className="no-print fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-6">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Cuộn lên đầu trang"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#334155] text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition hover:scale-105 hover:bg-[#1e293b]"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        <a
          href={settings.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook Fanpage"
          title={settings.facebookLabel}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition hover:scale-105 hover:bg-[#1d4ed8]"
        >
          <Facebook className="h-5 w-5" />
        </a>

        <a
          href={`tel:${settings.hotlineTel}`}
          aria-label="Gọi Hotline trực ban"
          title={`Hotline: ${settings.hotlineLabel}`}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition hover:scale-105 hover:bg-[#15803d]"
        >
          <Phone className="h-5 w-5" />
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="group flex items-center gap-2.5 rounded-full border-2 border-[#fde047] bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] py-1.5 pl-1.5 pr-4 text-left text-white shadow-[0_6px_18px_rgba(127,29,29,0.4)] transition hover:scale-[1.03]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-[#fde047]/60">
            <Image
              src={settings.logoPath}
              alt="Trợ lý số"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-[12px] font-extrabold uppercase tracking-wide text-[#fde047]">
              GIẢI ĐÁP NHANH
            </span>
            <span className="block text-[11px] font-medium text-white/95">
              Trợ lý số Công an xã
            </span>
          </span>
        </button>
      </div>
    </>
  );
}
