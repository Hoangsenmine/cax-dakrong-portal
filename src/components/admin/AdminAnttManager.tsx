"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertOctagon, CheckCircle2, Eye, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import type { AnttReport } from "@/data/antt";

interface AdminAnttManagerProps {
  onDataChange: () => void;
}

export function AdminAnttManager({ onDataChange }: AdminAnttManagerProps) {
  const [items, setItems] = useState<AnttReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selected, setSelected] = useState<AnttReport | null>(null);
  const [statusDraft, setStatusDraft] = useState<AnttReport["status"]>("Đã tiếp nhận");
  const [responseDraft, setResponseDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/antt");
      const data = (await res.json()) as { items?: AnttReport[] };
      if (data.items) setItems(data.items);
    } catch {
      toast.error("Không tải được hộp thư ANTT.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    return items.filter((r) => statusFilter === "ALL" || r.status === statusFilter);
  }, [items, statusFilter]);

  const openReport = (report: AnttReport) => {
    setSelected(report);
    setStatusDraft(report.status);
    setResponseDraft(report.officerResponse || "");
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/antt", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: selected.code,
          status: statusDraft,
          officerResponse: responseDraft,
        }),
      });
      const data = (await res.json()) as { items?: AnttReport[]; item?: AnttReport };
      if (!res.ok) {
        toast.error("Không thể cập nhật hồ sơ.");
        return;
      }
      if (data.items) setItems(data.items);
      if (data.item) setSelected(data.item);
      onDataChange();
      toast.success(`Đã cập nhật hồ sơ ${selected.code}! Công dân có thể tra cứu ngay.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (code: string) => {
    if (!window.confirm(`Xóa hồ sơ phản ánh ${code}?`)) return;
    const res = await fetch(`/api/admin/antt?code=${encodeURIComponent(code)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { items?: AnttReport[] };
    if (data.items) setItems(data.items);
    if (selected?.code === code) setSelected(null);
    onDataChange();
    toast.success(`Đã xóa hồ sơ ${code}.`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-[#111827]">Hộp thư ANTT trực tuyến</h2>
          <p className="text-xs text-[#6b7280]">
            Xử lý tin báo, tố giác công dân gửi và phản hồi kết quả trực tiếp theo mã 6 ký tự.
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#991b1b]"
        >
          <option value="ALL">Tất cả trạng thái ({items.length})</option>
          <option value="Đã tiếp nhận">Đã tiếp nhận</option>
          <option value="Đang xác minh">Đang xác minh</option>
          <option value="Đã xử lý">Đã xử lý</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#e5e7eb] bg-[#fafafa] text-xs font-bold uppercase text-[#4b5563]">
              <tr>
                <th className="w-28 px-4 py-3">Mã HS</th>
                <th className="px-4 py-3">Chuyên mục &amp; Nội dung</th>
                <th className="w-36 px-4 py-3">Người gửi</th>
                <th className="w-32 px-4 py-3">Ngày gửi</th>
                <th className="w-32 px-4 py-3">Trạng thái</th>
                <th className="w-28 px-4 py-3 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6b7280]">
                    Đang tải hộp thư...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6b7280]">
                    Không có hồ sơ phản ánh nào.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.code} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-3 font-extrabold text-[#991b1b]">
                      {r.code}
                      {r.urgent && (
                        <span className="mt-1 inline-flex items-center gap-0.5 rounded bg-[#fee2e2] px-1.5 py-0.5 text-[10px] font-bold text-[#dc2626]">
                          <AlertOctagon className="h-3 w-3" /> KHẨN
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs font-bold text-[#991b1b]">{r.categoryLabel}</div>
                      <div className="line-clamp-2 text-[13px] text-[#374151]">
                        {r.rawContent}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4b5563]">
                      {r.anonymous ? (
                        <span className="rounded-full bg-[#f0fdf4] px-2 py-0.5 font-semibold text-[#15803d]">
                          Ẩn danh
                        </span>
                      ) : (
                        <>
                          <div className="font-semibold text-[#111827]">{r.fullName}</div>
                          <div>{r.phone}</div>
                        </>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4b5563]">{r.createdAt}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          r.status === "Đã xử lý"
                            ? "bg-[#dcfce7] text-[#15803d]"
                            : r.status === "Đang xác minh"
                            ? "bg-[#fef3c7] text-[#b45309]"
                            : "bg-[#eff6ff] text-[#1d4ed8]"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openReport(r)}
                          className="rounded-lg bg-[#991b1b] p-2 text-white hover:bg-[#7f1d1d]"
                          title="Xem & xử lý"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(r.code)}
                          className="rounded-lg bg-[#fef2f2] p-2 text-[#dc2626] hover:bg-[#fee2e2]"
                          title="Xóa"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Handling Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#991b1b] px-5 py-3.5 text-white">
              <h3 className="text-sm font-extrabold uppercase text-[#fde047]">
                Xử lý hồ sơ phản ánh: {selected.code}
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-sm">
              <div className="grid grid-cols-1 gap-3 rounded-xl bg-[#fafafa] p-3.5 sm:grid-cols-2">
                <div>
                  <span className="text-xs font-semibold text-[#6b7280]">Người gửi:</span>
                  <p className="font-bold">
                    {selected.anonymous
                      ? "Ẩn danh"
                      : `${selected.fullName || ""} (${selected.phone || ""})`}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#6b7280]">Vị trí / Địa bàn:</span>
                  <p className="font-medium">{selected.locationLabel || selected.address || "—"}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs font-semibold text-[#6b7280]">Nội dung gốc:</span>
                  <p className="mt-1 italic text-[#374151]">{selected.rawContent}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs font-semibold text-[#991b1b]">Nội dung chuẩn hóa:</span>
                  <p className="mt-1 font-medium text-[#111827]">{selected.normalizedContent}</p>
                </div>
                {selected.attachments.length > 0 && (
                  <div className="sm:col-span-2">
                    <span className="text-xs font-semibold text-[#6b7280]">Tệp đính kèm:</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {selected.attachments.map((f, i) => (
                        <span
                          key={i}
                          className="rounded-full border border-[#e5e7eb] bg-white px-2.5 py-0.5 text-xs"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#374151]">
                  Cập nhật trạng thái xử lý
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value as AnttReport["status"])}
                  className="w-full rounded-xl border border-[#d1d5db] bg-white px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#991b1b]"
                >
                  <option value="Đã tiếp nhận">Đã tiếp nhận</option>
                  <option value="Đang xác minh">Đang xác minh</option>
                  <option value="Đã xử lý">Đã xử lý</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#374151]">
                  Nội dung phản hồi cho công dân (hiển thị khi tra cứu mã {selected.code})
                </label>
                <textarea
                  rows={4}
                  value={responseDraft}
                  onChange={(e) => setResponseDraft(e.target.value)}
                  placeholder="Nhập kết quả xác minh hoặc hướng dẫn trả lời công dân..."
                  className="w-full rounded-xl border border-[#d1d5db] p-3 text-sm outline-none focus:border-[#991b1b]"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-[#f3f4f6] pt-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-[#e5e7eb] px-4 py-2 text-sm font-semibold"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSave()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#991b1b] px-5 py-2 text-sm font-bold text-white hover:bg-[#7f1d1d]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {saving ? "Đang lưu..." : "Lưu kết quả xử lý"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
