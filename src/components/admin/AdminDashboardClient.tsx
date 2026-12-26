"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Database,
  Download,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  QrCode,
  Scale,
  Settings,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from "lucide-react";
import QRCode from "qrcode";
import { toast } from "sonner";
import { AdminNewsManager } from "./AdminNewsManager";
import { AdminAnttManager } from "./AdminAnttManager";
import {
  AdminContestsManager,
  AdminLegalDocsManager,
  AdminOfficersManager,
  AdminProceduresManager,
} from "./AdminResourcesManager";
import { AdminSettingsManager } from "./AdminSettingsManager";

type TabKey =
  | "overview"
  | "news"
  | "antt"
  | "procedures"
  | "legal"
  | "officers"
  | "contests"
  | "settings";

interface OverviewData {
  storageMode: "postgresql" | "local-file";
  unitName: string;
  gallery: string[];
  counts: {
    news: number;
    anttTotal: number;
    anttPending: number;
    anttUrgent: number;
    procedures: number;
    legalDocs: number;
    officers: number;
    contests: number;
  };
}

const MENU: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "overview", label: "Tổng quan", icon: LayoutDashboard },
  { key: "news", label: "Tin tức & Bài đăng", icon: Newspaper },
  { key: "antt", label: "Hộp thư ANTT", icon: Mail },
  { key: "procedures", label: "Thủ tục hành chính", icon: FileText },
  { key: "legal", label: "Văn bản pháp luật", icon: Scale },
  { key: "officers", label: "Cán bộ chiến sĩ", icon: Users },
  { key: "contests", label: "Cuộc thi", icon: Trophy },
  { key: "settings", label: "Cấu hình đơn vị", icon: Settings },
];

export function AdminDashboardClient() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [adminQrDataUrl, setAdminQrDataUrl] = useState<string>("");
  const [adminLoginUrl, setAdminLoginUrl] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/admin/login`;
    setAdminLoginUrl(url);
    void QRCode.toDataURL(url, {
      errorCorrectionLevel: "H",
      width: 480,
      margin: 2,
      color: { dark: "#1e293b", light: "#ffffff" },
    }).then(setAdminQrDataUrl);
  }, []);

  const fetchOverview = async () => {
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = (await res.json()) as OverviewData;
      setOverview(data);
    } catch {
      toast.error("Không thể tải dữ liệu tổng quan.");
    }
  };

  useEffect(() => {
    void fetchOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    toast.success("Đã đăng xuất quản trị.");
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-[#f3f4f6]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gradient-to-b from-[#7f1d1d] to-[#450a0a] text-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-4">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/real/logo-cand.png"
              alt="Công an hiệu"
              width={42}
              height={36}
              className="h-9 w-10 object-contain drop-shadow"
            />
            <div className="leading-tight">
              <div className="text-xs font-extrabold uppercase text-[#fde047]">
                QUẢN TRỊ HỆ THỐNG
              </div>
              <div className="text-[11px] text-white/80">
                {overview?.unitName || "Công an xã"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-white/80 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {MENU.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setTab(item.key);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  active
                    ? "bg-[#fde047] text-[#7f1d1d] shadow-sm"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                {item.key === "antt" && overview && overview.counts.anttPending > 0 && (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active ? "bg-[#991b1b] text-white" : "bg-[#dc2626] text-white"
                    }`}
                  >
                    {overview.counts.anttPending}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/15 p-3">
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <LogOut className="h-4 w-4" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#e5e7eb] bg-white px-4 py-3 shadow-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#e5e7eb] p-2 text-[#374151] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f4f6] px-3 py-1 text-xs font-semibold text-[#374151]">
              <Database
                className={`h-3.5 w-3.5 ${
                  overview?.storageMode === "postgresql" ? "text-[#16a34a]" : "text-[#d97706]"
                }`}
              />
              <span>
                {overview?.storageMode === "postgresql"
                  ? "PostgreSQL (Bền vững)"
                  : "Lưu trữ cục bộ (.data/portal-db.json)"}
              </span>
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#fef2f2] px-3.5 py-2 text-xs font-bold text-[#991b1b] transition hover:bg-[#fee2e2] sm:text-sm"
          >
            <span>Xem trang người dân</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </header>

        {/* Tab body */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
          {tab === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-[#111827]">
                  Bảng điều khiển quản trị
                </h1>
                <p className="mt-1 text-sm text-[#4b5563]">
                  Đăng bài mới, xử lý phản ánh ANTT và cập nhật thông tin toàn cổng trong vài giây.
                </p>
              </div>

              {overview && (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {[
                    {
                      label: "Tổng bài viết",
                      value: overview.counts.news,
                      accent: "border-l-[#991b1b]",
                      action: () => setTab("news"),
                    },
                    {
                      label: "Phản ánh chờ xử lý",
                      value: overview.counts.anttPending,
                      accent: "border-l-[#dc2626]",
                      action: () => setTab("antt"),
                    },
                    {
                      label: "Thủ tục hành chính",
                      value: overview.counts.procedures,
                      accent: "border-l-[#1d4ed8]",
                      action: () => setTab("procedures"),
                    },
                    {
                      label: "Văn bản pháp luật",
                      value: overview.counts.legalDocs,
                      accent: "border-l-[#16a34a]",
                      action: () => setTab("legal"),
                    },
                  ].map((stat) => (
                    <button
                      key={stat.label}
                      type="button"
                      onClick={stat.action}
                      className={`rounded-2xl border border-l-4 border-[#e5e7eb] ${stat.accent} bg-white p-4 text-left shadow-sm transition hover:shadow-md`}
                    >
                      <div className="text-xs font-semibold text-[#6b7280]">{stat.label}</div>
                      <div className="mt-1 text-3xl font-extrabold text-[#111827]">
                        {stat.value}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {overview?.storageMode === "local-file" && (
                <div className="rounded-2xl border border-[#fde68a] bg-[#fefce8] p-4 text-sm text-[#78350f]">
                  <strong>Lưu ý khi deploy lên Render.com Free:</strong> Hiện ứng dụng đang chạy ở
                  chế độ lưu file cục bộ (<code>.data/portal-db.json</code>). Để không bị mất bài
                  viết khi Render khởi động lại, hãy gắn biến môi trường{" "}
                  <code>DATABASE_URL</code> trỏ tới PostgreSQL miễn phí (Supabase / Neon) trong
                  bảng điều khiển Render.
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setTab("news")}
                  className="rounded-2xl bg-[#991b1b] p-5 text-left text-white shadow-sm transition hover:bg-[#7f1d1d]"
                >
                  <div className="text-base font-extrabold uppercase text-[#fde047]">
                    + Đăng bài viết mới ngay
                  </div>
                  <p className="mt-1 text-xs text-white/90">
                    Tải ảnh từ máy tính, chọn chuyên mục, ghim Tin nổi bật lên đầu trang chủ.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setTab("antt")}
                  className="rounded-2xl bg-[#1d4ed8] p-5 text-left text-white shadow-sm transition hover:bg-[#1e40af]"
                >
                  <div className="text-base font-extrabold uppercase text-white">
                    Xử lý Hộp thư ANTT
                  </div>
                  <p className="mt-1 text-xs text-white/90">
                    Xem tin báo ẩn danh/khẩn cấp và phản hồi kết quả theo mã 6 ký tự.
                  </p>
                </button>
              </div>

              <div className="rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 shadow-sm sm:p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase text-[#15803d]">
                  <ShieldCheck className="h-5 w-5" />
                  <span>Bảo mật hệ thống đang hoạt động</span>
                </div>
                <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-[#166534] sm:grid-cols-2 sm:text-[13px]">
                  <li>• Cookie HttpOnly ký HMAC-SHA256 &amp; Cache-Control: no-store</li>
                  <li>• Chống dò mật khẩu: giới hạn 5 lần thử sai / 15 phút</li>
                  <li>• Chống giả mạo CSRF &amp; lọc URL độc hại (XSS)</li>
                  <li>• Security Headers chuẩn: HSTS, CSP, X-Frame-Options: DENY</li>
                  <li>• Chống spam Hộp thư ANTT (5 tin / 10 phút / IP)</li>
                  <li>• Tắt header X-Powered-By ẩn công nghệ máy chủ</li>
                </ul>
              </div>

              {/* Private Admin Login QR Card (only visible after authentication) */}
              {adminQrDataUrl && (
                <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                  <div className="shrink-0 rounded-2xl border-2 border-[#1e293b] bg-white p-2 shadow-sm">
                    <img
                      src={adminQrDataUrl}
                      alt="Mã QR đăng nhập quản trị nội bộ"
                      className="h-36 w-36 object-contain"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-bold uppercase text-[#1e293b]">
                      <QrCode className="h-3.5 w-3.5" />
                      Mã QR đăng nhập quản trị (Nội bộ)
                    </div>
                    <h3 className="text-base font-extrabold text-[#111827]">
                      Quét nhanh bằng điện thoại để đăng bài mọi lúc
                    </h3>
                    <p className="text-xs leading-relaxed text-[#4b5563]">
                      Đường dẫn: <code className="rounded bg-[#f3f4f6] px-1.5 py-0.5 text-[#1e293b]">{adminLoginUrl}</code>
                      <br />
                      <strong>Lưu ý bảo mật:</strong> Không lưu mật khẩu trong mã QR và{" "}
                      <strong>không chia sẻ công khai</strong> mã này cho người dân.
                    </p>
                    <a
                      href={adminQrDataUrl}
                      download="QR-Dang-Nhap-Quan-Tri-Noi-Bo.png"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e293b] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0f172a]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Tải mã QR quản trị (.png)
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === "news" && (
            <AdminNewsManager
              gallery={overview?.gallery || []}
              onDataChange={() => void fetchOverview()}
            />
          )}
          {tab === "antt" && <AdminAnttManager onDataChange={() => void fetchOverview()} />}
          {tab === "procedures" && (
            <AdminProceduresManager onDataChange={() => void fetchOverview()} />
          )}
          {tab === "legal" && <AdminLegalDocsManager onDataChange={() => void fetchOverview()} />}
          {tab === "officers" && <AdminOfficersManager onDataChange={() => void fetchOverview()} />}
          {tab === "contests" && <AdminContestsManager onDataChange={() => void fetchOverview()} />}
          {tab === "settings" && <AdminSettingsManager onDataChange={() => void fetchOverview()} />}
        </main>
      </div>
    </div>
  );
}
