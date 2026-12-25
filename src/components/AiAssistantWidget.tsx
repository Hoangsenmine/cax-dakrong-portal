"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, MoreVertical, Send, ShieldCheck, X } from "lucide-react";
import type { SiteSettings } from "@/lib/db";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
}

interface AiAssistantWidgetProps {
  settings: SiteSettings;
  open: boolean;
  onClose: () => void;
}

const QUICK_TOPICS = [
  "Thủ tục đăng ký tạm trú",
  "Cấp lại thẻ Căn cước / VNeID",
  "Cách gửi tố giác ẩn danh",
  "Số điện thoại trực ban",
];

function getBotReply(input: string, settings: SiteSettings): string {
  const q = input.toLowerCase();
  if (q.includes("tạm trú") || q.includes("cư trú") || q.includes("thường trú")) {
    return "Để đăng ký tạm trú/thường trú, bạn chuẩn bị Tờ khai CT01 và giấy tờ chứng minh chỗ ở hợp pháp. Có thể nộp trực tuyến qua ứng dụng VNeID hoặc Cổng DVC Bộ Công an để giảm 50% lệ phí. Xem chi tiết tại mục 'Thủ tục hành chính'.";
  }
  if (q.includes("căn cước") || q.includes("cccd") || q.includes("vneid")) {
    return "Bạn có thể đặt lịch cấp/đổi thẻ Căn cước trên VNeID và đến trụ sở Công an xã để thu nhận sinh trắc học. Lưu ý: Cơ quan Công an KHÔNG BAO GIỜ gửi link lạ yêu cầu cập nhật VNeID.";
  }
  if (q.includes("ẩn danh") || q.includes("tố giác") || q.includes("phản ánh") || q.includes("hộp thư")) {
    return "Bạn có thể truy cập mục 'Hộp thư ANTT trực tuyến' -> chọn chế độ 'Gửi tin ẩn danh'. Hệ thống sẽ cấp mã tra cứu gồm 6 ký tự và bảo mật danh tính theo Điều 25 Luật Tố cáo.";
  }
  if (q.includes("hotline") || q.includes("điện thoại") || q.includes("liên hệ") || q.includes("trực ban")) {
    return `Đường dây nóng trực ban ${settings.unitShortName}: ${settings.hotlineLabel}. Email: ${settings.email}. Đơn vị tiếp nhận tin báo 24/7.`;
  }
  if (q.includes("xe") || q.includes("biển số")) {
    return "Công an xã tiếp nhận đăng ký xe mô tô, xe gắn máy lần đầu và thu hồi biển số định danh. Bạn vui lòng kê khai trực tuyến trước khi mang xe đến đối chiếu số khung, số máy.";
  }
  return `Cảm ơn bạn đã đặt câu hỏi cho Trợ lý số ${settings.unitShortName}. Bạn có thể tra cứu nhanh tại các chuyên mục 'Thủ tục hành chính', 'Văn bản pháp luật' hoặc gửi phản ánh tại 'Hộp thư ANTT trực tuyến'. (Trợ lý đang chạy chế độ demo hướng dẫn cơ bản.)`;
}

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function AiAssistantWidget({ settings, open, onClose }: AiAssistantWidgetProps) {
  const [citizenId, setCitizenId] = useState("000000");
  const [verified, setVerified] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCitizenId(String(100000 + Math.floor(Math.random() * 899999)));
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: `Xin chào! Tôi là Trợ lý số của ${settings.unitShortName}. Để đảm bảo an toàn thông tin cá nhân, vui lòng KHÔNG cung cấp số CCCD, mật khẩu ngân hàng, mã OTP hoặc dữ liệu nhạy cảm trong khung trò chuyện này.`,
        time: nowTime(),
      },
    ]);
  }, [settings.unitShortName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || !verified) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: nowTime(),
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: getBotReply(trimmed, settings),
      time: nowTime(),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={`Trợ lý số ${settings.unitName}`}
      className="fixed bottom-20 right-4 z-50 flex h-[500px] max-h-[76vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl sm:right-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-[#991b1b] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
            <Image
              src={settings.logoPath}
              alt="Logo"
              width={34}
              height={34}
              className="h-[34px] w-[34px] shrink-0 object-contain"
            />
            <div className="leading-tight">
              <div className="text-[13px] font-bold uppercase tracking-wide text-[#fde047]">
                TRỢ LÝ SỐ {settings.unitName}
              </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/90">
              <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
              <span>Công dân #{citizenId}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              setMessages((prev) => [
                prev[0],
              ])
            }
            title="Làm mới hội thoại"
            aria-label="Tùy chọn trò chuyện"
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng trợ lý số"
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Chat Body */}
      <div ref={scrollRef} className="custom-scroll flex-1 space-y-3 overflow-y-auto bg-[#f9fafb] p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.sender === "bot" && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#991b1b] text-[11px] font-bold text-[#fde047]">
                CA
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm ${
                m.sender === "user"
                  ? "rounded-tr-sm bg-[#991b1b] text-white"
                  : "rounded-tl-sm border border-[#e5e7eb] bg-white text-[#1f2937]"
              }`}
            >
              <p>{m.text}</p>
              <div
                className={`mt-1 text-right text-[10px] ${
                  m.sender === "user" ? "text-white/75" : "text-[#9ca3af]"
                }`}
              >
                {m.time}
              </div>
            </div>
          </div>
        ))}

        {verified && (
          <div className="pt-1">
            <p className="mb-1.5 text-[11px] font-medium text-[#6b7280]">Gợi ý câu hỏi nhanh:</p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => sendMessage(topic)}
                  className="rounded-full border border-[#fecaca] bg-[#fef2f2] px-2.5 py-1 text-[11px] font-medium text-[#991b1b] transition hover:bg-[#fee2e2]"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Gate or Input */}
      <div className="border-t border-[#e5e7eb] bg-white p-3">
        {!verified ? (
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#4b5563]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#16a34a]" />
              <span>Phiên trò chuyện được bảo vệ và không lưu thông tin định danh</span>
            </div>
            <button
              type="button"
              onClick={() => setVerified(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7f1d1d]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Xác minh để bắt đầu trò chuyện</span>
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi cần giải đáp..."
              className="flex-1 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#991b1b] focus:bg-white"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Gửi tin nhắn"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#991b1b] text-white transition hover:bg-[#7f1d1d] disabled:bg-[#d1d5db]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
