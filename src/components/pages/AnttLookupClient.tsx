"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  Send,
} from "lucide-react";
import type { AnttReport } from "@/data/antt";

export function AnttLookupClient() {
  const searchParams = useSearchParams();
  const initialCode = (searchParams.get("code") || "").toUpperCase().slice(0, 6);

  const [chars, setChars] = useState<string[]>(() =>
    Array.from({ length: 6 }, (_, i) => initialCode[i] || "")
  );
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<AnttReport | undefined>(undefined);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [loadingLookup, setLoadingLookup] = useState(false);

  const performLookup = async (targetCode: string) => {
    const clean = targetCode.trim().toUpperCase();
    if (clean.length !== 6) return;
    setLoadingLookup(true);
    try {
      const res = await fetch(`/api/antt?code=${encodeURIComponent(clean)}`);
      if (!res.ok) {
        setResult(undefined);
      } else {
        const data = (await res.json()) as { report?: AnttReport };
        setResult(data.report);
      }
      setSearched(true);
    } catch {
      setResult(undefined);
      setSearched(true);
    } finally {
      setLoadingLookup(false);
    }
  };

  useEffect(() => {
    if (initialCode.length === 6) {
      void performLookup(initialCode);
    }
  }, [initialCode]);

  const code = chars.join("").toUpperCase();

  const handleLookup = (override?: string) => {
    void performLookup(override ?? code);
  };

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const next = [...chars];
    next[index] = clean.slice(-1);
    setChars(next);
    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !chars[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "Enter" && code.length === 6) {
      handleLookup();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] || "");
    setChars(next);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const applySample = (sample: string) => {
    setChars(sample.split(""));
    handleLookup(sample);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb]">
          <Search className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-2xl">
          TRA CỨU TIẾN ĐỘ &amp; KẾT QUẢ XỬ LÝ PHẢN ÁNH
        </h1>
        <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#6b7280]">
          NHẬP 6 KÝ TỰ MÃ TRA CỨU
        </p>

        {/* 6 OTP-style boxes */}
        <div className="mt-5 flex justify-center gap-2 sm:gap-3">
          {chars.map((ch, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="text"
              maxLength={1}
              value={ch}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              aria-label={`Ký tự thứ ${idx + 1} của mã tra cứu`}
              className="h-12 w-10 rounded-xl border-2 border-[#d1d5db] bg-[#fafafa] text-center text-xl font-extrabold uppercase text-[#991b1b] outline-none transition focus:border-[#991b1b] focus:bg-white focus:ring-2 focus:ring-[#991b1b]/20 sm:h-14 sm:w-12 sm:text-2xl"
            />
          ))}
        </div>

        <button
          type="button"
          disabled={code.length !== 6 || loadingLookup}
          onClick={() => handleLookup()}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-8 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:bg-[#cbd5e1]"
        >
          <Search className="h-4 w-4" />
          {loadingLookup ? "Đang tra cứu..." : "Tra cứu hồ sơ"}
        </button>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6b7280]">
          <span>Mã mẫu thử nghiệm:</span>
          {["DK2026", "QS2026"].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => applySample(sample)}
              className="rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 font-bold text-[#1d4ed8] transition hover:bg-[#dbeafe]"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* Result area */}
      {searched && (
        <div className="mt-6">
          {!result ? (
            <div className="flex flex-col items-center rounded-2xl border border-[#fecaca] bg-[#fef2f2] p-6 text-center">
              <AlertCircle className="h-8 w-8 text-[#dc2626]" />
              <h2 className="mt-2 text-base font-bold text-[#991b1b]">
                Không tìm thấy hồ sơ với mã &ldquo;{code}&rdquo;
              </h2>
              <p className="mt-1 text-sm text-[#4b5563]">
                Vui lòng kiểm tra lại 6 ký tự trên biên nhận điện tử của bạn hoặc thử mã mẫu{" "}
                <strong>DK2026</strong> / <strong>QS2026</strong>.
              </p>
              <Link
                href="/hop-thu-antt-truc-tuyen/gui"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#991b1b] px-4 py-2 text-xs font-bold text-white hover:bg-[#7f1d1d]"
              >
                <Send className="h-3.5 w-3.5" />
                Gửi phản ánh mới
              </Link>
            </div>
          ) : (
            <div className="space-y-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3f4f6] pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase text-[#6b7280]">
                    Mã biên nhận:
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-widest text-[#991b1b]">
                    {result.code}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                    result.status === "Đã xử lý"
                      ? "bg-[#dcfce7] text-[#15803d]"
                      : result.status === "Đang xác minh"
                      ? "bg-[#fef3c7] text-[#b45309]"
                      : "bg-[#eff6ff] text-[#1d4ed8]"
                  }`}
                >
                  {result.status}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <span className="text-xs font-semibold text-[#6b7280]">Chuyên mục:</span>
                  <p className="font-bold text-[#111827]">{result.categoryLabel}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#6b7280]">Ngày gửi:</span>
                  <p className="font-medium text-[#111827]">{result.createdAt}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs font-semibold text-[#6b7280]">
                    Nội dung đã chuẩn hóa:
                  </span>
                  <p className="mt-1 rounded-xl bg-[#fafafa] p-3 text-sm leading-relaxed text-[#1f2937]">
                    {result.normalizedContent}
                  </p>
                </div>
              </div>

              {result.officerResponse && (
                <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
                  <h3 className="text-xs font-extrabold uppercase text-[#15803d]">
                    Phản hồi từ Công an xã Darkong
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#166534]">
                    {result.officerResponse}
                  </p>
                </div>
              )}

              <div>
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wide text-[#991b1b]">
                  Tiến trình xử lý
                </h3>
                <ol className="space-y-3">
                  {result.timeline.map((t, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {t.done ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16a34a]" />
                      ) : (
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9ca3af]" />
                      )}
                      <div>
                        <div className="text-sm font-bold text-[#111827]">{t.title}</div>
                        <div className="text-xs text-[#6b7280]">{t.time}</div>
                        <div className="mt-0.5 text-sm text-[#4b5563]">{t.detail}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
