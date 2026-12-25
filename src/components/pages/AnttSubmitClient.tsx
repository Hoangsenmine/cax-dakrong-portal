"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Copy,
  ImagePlus,
  MapPin,
  Mic,
  Paperclip,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { toast } from "sonner";
import {
  ANTT_CATEGORIES,
  normalizeCitizenText,
  type AnttReport,
} from "@/data/antt";

export function AnttSubmitClient() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "";
  const validInitialType = ANTT_CATEGORIES.some((c) => c.key === initialType)
    ? initialType
    : "ANTT";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [anonymous, setAnonymous] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [categoryKey, setCategoryKey] = useState(validInitialType);
  const [content, setContent] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);
  const [locationLabel, setLocationLabel] = useState("");
  const [recording, setRecording] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<AnttReport | null>(null);

  const imgInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  const selectedCategory =
    ANTT_CATEGORIES.find((c) => c.key === categoryKey) ?? ANTT_CATEGORIES[0];

  const normalizedPreview = normalizeCitizenText(content, selectedCategory.label);

  const handleAttachFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const names = Array.from(files).map((f) => f.name);
    setAttachments((prev) => [...prev, ...names]);
    toast.success(`Đã đính kèm ${names.length} tệp`);
  };

  const handleGps = () => {
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = `GPS: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
          setLocationLabel(coords);
          toast.success("Đã lấy tọa độ định vị GPS");
        },
        () => {
          setLocationLabel("Khu vực xã Darkong, tỉnh Quảng Trị (định vị mô phỏng)");
          toast.info("Không thể truy cập GPS trình duyệt, đã gắn vị trí mặc định");
        }
      );
    } else {
      setLocationLabel("Khu vực xã Darkong, tỉnh Quảng Trị");
    }
  };

  const handleVoiceToggle = () => {
    if (!recording) {
      setRecording(true);
      toast.info("Đang ghi âm mô phỏng... Bấm lần nữa để dừng.");
    } else {
      setRecording(false);
      setAttachments((prev) => [...prev, `ghi-am-${Date.now().toString().slice(-4)}.mp3`]);
      toast.success("Đã lưu đoạn ghi âm phản ánh");
    }
  };

  const goToStepTwo = () => {
    if (!anonymous && (!fullName.trim() || !phone.trim())) {
      toast.error("Vui lòng nhập Họ tên và Số điện thoại, hoặc chuyển sang chế độ Gửi tin ẩn danh.");
      return;
    }
    if (content.trim().length < 15) {
      toast.error("Vui lòng mô tả nội dung phản ánh tối thiểu 15 ký tự.");
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [submitting, setSubmitting] = useState(false);

  const handleFinalSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/antt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anonymous,
          fullName: anonymous ? undefined : fullName.trim(),
          phone: anonymous ? undefined : phone.trim(),
          address: anonymous ? undefined : address.trim(),
          categoryKey: selectedCategory.key,
          rawContent: content.trim(),
          urgent,
          attachments,
          locationLabel,
        }),
      });
      const data = (await res.json()) as { report?: AnttReport; error?: string };
      if (!res.ok || !data.report) {
        toast.error(data.error || "Không thể gửi phản ánh. Vui lòng thử lại.");
        return;
      }
      setSubmittedReport(data.report);
      setStep(3);
      toast.success(`Gửi thành công! Mã tra cứu của bạn là ${data.report.code}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error("Lỗi kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(`Đã sao chép mã ${code}`);
    } catch {
      toast.info(`Mã tra cứu: ${code}`);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top link */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-2xl">
          GỬI Ý KIẾN / TỐ GIÁC TỘI PHẠM
        </h1>
        <Link
          href="/hop-thu-antt-truc-tuyen/tra-cuu"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#1d4ed8] hover:underline sm:text-sm"
        >
          <span>Đã có mã? Tra cứu ngay</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* 3-Step Stepper */}
      <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#e5e7eb] bg-white p-3 shadow-sm sm:gap-4 sm:p-4">
        {[
          { num: 1, title: "Soạn thảo & Đính kèm" },
          { num: 2, title: "Kiểm tra & Phân loại" },
          { num: 3, title: "Biên nhận điện tử" },
        ].map((s) => {
          const active = step === s.num;
          const done = step > s.num;
          return (
            <div key={s.num} className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-center sm:text-left">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                  done
                    ? "bg-[#16a34a] text-white"
                    : active
                    ? "bg-[#991b1b] text-white"
                    : "bg-[#f3f4f6] text-[#6b7280]"
                }`}
              >
                {done ? "✓" : s.num}
              </span>
              <span
                className={`text-[11px] font-bold sm:text-[13px] ${
                  active ? "text-[#991b1b]" : done ? "text-[#15803d]" : "text-[#6b7280]"
                }`}
              >
                {s.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="space-y-6 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm sm:p-7">
          {/* Contact / Anonymous toggle */}
          <div>
            <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#f3f4f6] p-1 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setAnonymous(false)}
                className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                  !anonymous ? "bg-white text-[#991b1b] shadow-sm" : "text-[#4b5563]"
                }`}
              >
                Cung cấp thông tin liên hệ (Khuyên dùng)
              </button>
              <button
                type="button"
                onClick={() => setAnonymous(true)}
                className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                  anonymous ? "bg-white text-[#15803d] shadow-sm" : "text-[#4b5563]"
                }`}
              >
                Gửi tin ẩn danh
              </button>
            </div>

            {anonymous ? (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-3.5 text-xs text-[#166534] sm:text-[13px]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Bạn đang ở chế độ <strong>Ẩn danh</strong>. Hệ thống không thu thập họ tên hay số
                  điện thoại; bạn sẽ nhận mã 6 ký tự để theo dõi kết quả xử lý.
                </span>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#374151]">
                    Họ và tên <span className="text-[#dc2626]">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#374151]">
                    Số điện thoại liên hệ <span className="text-[#dc2626]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#374151]">
                    Địa chỉ (Thôn / Bản)
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ví dụ: Thôn 2, xã Darkong, tỉnh Quảng Trị"
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 11 Selectable Category Grid */}
          <div>
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wide text-[#374151]">
              Lĩnh vực / Chuyên mục phản ánh: <span className="text-[#dc2626]">*</span>
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {ANTT_CATEGORIES.map((cat) => {
                const active = categoryKey === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setCategoryKey(cat.key)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? "border-[#991b1b] bg-[#fef2f2] text-[#991b1b] ring-1 ring-[#991b1b]"
                        : "border-[#e5e7eb] bg-[#fafafa] text-[#374151] hover:border-[#991b1b]/50"
                    }`}
                  >
                    <div className="text-[13px] font-bold">{cat.label}</div>
                    <div className="mt-0.5 line-clamp-1 text-[11px] text-[#6b7280]">
                      {cat.group}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Textarea */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wide text-[#374151]">
                Nội dung phản ánh / tố giác <span className="text-[#dc2626]">*</span>
              </label>
              <span className="text-xs text-[#6b7280]">{content.length}/2000 ký tự</span>
            </div>
            <textarea
              rows={5}
              maxLength={2000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Mô tả rõ thời gian, địa điểm, sự việc hoặc đặc điểm đối tượng nghi vấn..."
              className="w-full rounded-xl border border-[#d1d5db] p-3.5 text-sm leading-relaxed outline-none focus:border-[#991b1b]"
            />
          </div>

          {/* Attachment & Action Buttons */}
          <div className="space-y-3">
            <input
              ref={imgInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleAttachFiles(e.target.files)}
            />
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*"
              multiple
              className="hidden"
              onChange={(e) => handleAttachFiles(e.target.files)}
            />
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => imgInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-3.5 py-2 text-xs font-semibold text-[#374151] transition hover:border-[#991b1b] hover:text-[#991b1b]"
              >
                <ImagePlus className="h-4 w-4" />
                Tải ảnh
              </button>
              <button
                type="button"
                onClick={() => audioInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-3.5 py-2 text-xs font-semibold text-[#374151] transition hover:border-[#991b1b] hover:text-[#991b1b]"
              >
                <Volume2 className="h-4 w-4" />
                Tải âm thanh
              </button>
              <button
                type="button"
                onClick={handleGps}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-3.5 py-2 text-xs font-semibold text-[#374151] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
              >
                <MapPin className="h-4 w-4" />
                Định vị GPS
              </button>
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  recording
                    ? "animate-pulse border-[#dc2626] bg-[#fef2f2] text-[#dc2626]"
                    : "border-[#e5e7eb] bg-[#fafafa] text-[#374151] hover:border-[#991b1b] hover:text-[#991b1b]"
                }`}
              >
                <Mic className="h-4 w-4" />
                {recording ? "Đang ghi âm (Bấm dừng)" : "Ghi âm giọng nói"}
              </button>
              <button
                type="button"
                onClick={() => setUrgent((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  urgent
                    ? "border-[#dc2626] bg-[#dc2626] text-white"
                    : "border-[#fecaca] bg-[#fef2f2] text-[#dc2626]"
                }`}
              >
                <AlertOctagon className="h-4 w-4" />
                {urgent ? "ĐÃ ĐÁNH DẤU KHẨN CẤP" : "Đánh dấu khẩn cấp"}
              </button>
            </div>

            {(attachments.length > 0 || locationLabel) && (
              <div className="flex flex-wrap gap-2 rounded-xl bg-[#f9fafb] p-3 text-xs text-[#374151]">
                {locationLabel && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6ff] px-2.5 py-1 font-semibold text-[#1d4ed8]">
                    <MapPin className="h-3 w-3" />
                    {locationLabel}
                  </span>
                )}
                {attachments.map((name, idx) => (
                  <span
                    key={`${name}-${idx}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#e5e7eb] bg-white px-2.5 py-1"
                  >
                    <Paperclip className="h-3 w-3 text-[#6b7280]" />
                    {name}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end border-t border-[#f3f4f6] pt-4">
            <button
              type="button"
              onClick={goToStepTwo}
              className="inline-flex items-center gap-2 rounded-xl bg-[#991b1b] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="space-y-5 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center gap-2 text-sm font-bold text-[#991b1b]">
            <Sparkles className="h-5 w-5" />
            <span>Kiểm tra &amp; xác nhận phân loại nội dung trước khi gửi</span>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-xl bg-[#fafafa] p-4 text-sm sm:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase text-[#6b7280]">Người gửi:</span>
              <p className="mt-0.5 font-bold text-[#111827]">
                {anonymous ? "Ẩn danh (bảo mật theo Luật Tố cáo)" : `${fullName} — ${phone}`}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-[#6b7280]">Chuyên mục:</span>
              <p className="mt-0.5 font-bold text-[#991b1b]">{selectedCategory.label}</p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-[#6b7280]">Mức độ ưu tiên:</span>
              <p className="mt-0.5 font-bold">
                {urgent ? (
                  <span className="text-[#dc2626]">KHẨN CẤP</span>
                ) : (
                  <span className="text-[#15803d]">Bình thường</span>
                )}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-[#6b7280]">
                Tệp / Vị trí đính kèm:
              </span>
              <p className="mt-0.5 text-[#374151]">
                {attachments.length} tệp {locationLabel ? `• ${locationLabel}` : ""}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="mb-1 text-xs font-bold uppercase text-[#6b7280]">Nội dung gốc:</p>
              <div className="rounded-xl border border-[#e5e7eb] bg-white p-3.5 text-sm italic text-[#4b5563]">
                {content}
              </div>
            </div>
            <div>
              <p className="mb-1 text-xs font-bold uppercase text-[#991b1b]">
                Bản chuẩn hóa gửi trực ban:
              </p>
              <div className="rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3.5 text-sm font-medium leading-relaxed text-[#111827]">
                {normalizedPreview}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f3f4f6] pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] px-5 py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f3f4f6]"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại sửa
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleFinalSubmit()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#991b1b] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d] disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              {submitting ? "Đang gửi..." : "Xác nhận gửi phản ánh"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && submittedReport && (
        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#15803d]">
            GỬI PHẢN ÁNH THÀNH CÔNG!
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4b5563]">
            Biên nhận điện tử đã được lưu trên trình duyệt của bạn. Vui lòng lưu lại mã 6 ký tự
            bên dưới để tra cứu tiến độ xử lý bất cứ lúc nào.
          </p>

          <div className="mx-auto my-6 max-w-sm rounded-2xl border-2 border-dashed border-[#991b1b] bg-[#fef2f2] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
              Mã tra cứu hồ sơ
            </p>
            <div className="mt-1.5 text-4xl font-extrabold tracking-[0.22em] text-[#991b1b]">
              {submittedReport.code}
            </div>
            <button
              type="button"
              onClick={() => copyCode(submittedReport.code)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-[#991b1b] shadow-sm transition hover:bg-[#fee2e2]"
            >
              <Copy className="h-3.5 w-3.5" />
              Sao chép mã
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={`/hop-thu-antt-truc-tuyen/tra-cuu?code=${submittedReport.code}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              <Search className="h-4 w-4" />
              Tra cứu kết quả ngay
            </Link>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setContent("");
                setAttachments([]);
                setLocationLabel("");
                setUrgent(false);
                setSubmittedReport(null);
              }}
              className="rounded-xl border border-[#e5e7eb] px-5 py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f3f4f6]"
            >
              Gửi phản ánh mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
