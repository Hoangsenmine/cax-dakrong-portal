import Link from "next/link";
import {
  CheckCircle2,
  Lock,
  Search,
  Send,
  ShieldAlert,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AnttHubPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <Breadcrumb items={[{ label: "Hộp thư ANTT trực tuyến" }]} />

      <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Banner */}
        <section className="relative overflow-hidden rounded-2xl border border-[#fde047] bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#b91c1c] p-6 text-white shadow-md sm:p-10">
          <div className="dongson-overlay pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fde047] px-3 py-1 text-xs font-extrabold uppercase text-[#7f1d1d]">
              <ShieldAlert className="h-3.5 w-3.5" />
              Tiếp nhận trực tuyến 24/7
            </span>
            <h1 className="mt-3 text-2xl font-extrabold uppercase tracking-wide text-[#fde047] sm:text-4xl">
              HỘP THƯ AN NINH TRẬT TỰ TRỰC TUYẾN
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-white/95 sm:text-base">
              Kênh tiếp nhận chính thức ý kiến đóng góp, phản ánh tình hình an ninh trật tự và tố
              giác tội phạm của {settings.unitShortName}. Mọi thông tin của công dân đều được
              bảo mật nghiêm ngặt theo quy định pháp luật.
            </p>
          </div>
        </section>

        {/* 2-Column Split Cards */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Submit */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#fecaca] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fef2f2] text-[#991b1b]">
                <Send className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-extrabold uppercase text-[#991b1b]">
                GỬI Ý KIẾN / TỐ GIÁC NGAY
              </h2>
              <p className="mt-2 text-sm text-[#4b5563]">
                Soạn thảo phản ánh nhanh chóng với sự hỗ trợ chuẩn hóa nội dung và phân loại tự
                động.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#374151]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                  <span>Hỗ trợ gửi có danh tính hoặc gửi tin ẩn danh hoàn toàn</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                  <span>Đính kèm ảnh, âm thanh, định vị GPS và đánh dấu khẩn cấp</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                  <span>Cấp biên nhận điện tử kèm mã tra cứu 6 ký tự ngay sau khi gửi</span>
                </li>
              </ul>
            </div>

            <Link
              href="/hop-thu-antt-truc-tuyen/gui"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#7f1d1d]"
            >
              <Send className="h-4 w-4" />
              Bắt đầu gửi phản ánh
            </Link>
          </div>

          {/* Card 2: Lookup */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8]">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-extrabold uppercase text-[#1d4ed8]">
                TRA CỨU KẾT QUẢ (MÃ 6 KÝ TỰ)
              </h2>
              <p className="mt-2 text-sm text-[#4b5563]">
                Nhập mã biên nhận gồm 6 ký tự được cấp khi gửi phản ánh để kiểm tra tiến độ xác
                minh.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#374151]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" />
                  <span>Theo dõi minh bạch từng bước: Tiếp nhận → Xác minh → Đã xử lý</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" />
                  <span>Xem trực tiếp nội dung phản hồi từ cán bộ phụ trách</span>
                </li>
                <li className="flex items-start gap-2">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" />
                  <span>
                    Mã tra cứu thử nghiệm:{" "}
                    <strong className="rounded bg-[#eff6ff] px-1.5 py-0.5 text-[#1d4ed8]">
                      DK2026
                    </strong>{" "}
                    hoặc{" "}
                    <strong className="rounded bg-[#eff6ff] px-1.5 py-0.5 text-[#1d4ed8]">
                      QS2026
                    </strong>
                  </span>
                </li>
              </ul>
            </div>

            <Link
              href="/hop-thu-antt-truc-tuyen/tra-cuu"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              <Search className="h-4 w-4" />
              Tra cứu hồ sơ ngay
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
