"use client";

import { useMemo, useState } from "react";
import { Download, Eye, Scale, Search, X } from "lucide-react";
import { toast } from "sonner";
import {
  LEGAL_DOC_TYPES,
  type LegalDocType,
  type LegalDocument,
} from "@/data/legalDocs";

export function LegalDocsClient({ docs }: { docs: LegalDocument[] }) {
  const [activeType, setActiveType] = useState<LegalDocType>("ALL");
  const [query, setQuery] = useState("");
  const [previewDoc, setPreviewDoc] = useState<LegalDocument | null>(null);

  const getCount = (t: LegalDocType) =>
    t === "ALL" ? docs.length : docs.filter((d) => d.type === t).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((d) => {
      const matchType = activeType === "ALL" || d.type === activeType;
      const matchQ =
        !q ||
        d.number.toLowerCase().includes(q) ||
        d.title.toLowerCase().includes(q) ||
        d.issuer.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q);
      return matchType && matchQ;
    });
  }, [docs, activeType, query]);

  const handleDownload = (doc: LegalDocument) => {
    const content = [
      `SỐ HIỆU: ${doc.number}`,
      `LOẠI VĂN BẢN: ${doc.typeLabel}`,
      `TRÍCH YẾU: ${doc.title}`,
      `CƠ QUAN BAN HÀNH: ${doc.issuer}`,
      `NGÀY BAN HÀNH: ${doc.issuedDate}`,
      `NGÀY HIỆU LỰC: ${doc.effectiveDate}`,
      `TÌNH TRẠNG: ${doc.status}`,
      "",
      "TÓM TẮT:",
      doc.summary,
      "",
      "NỘI DUNG CHÍNH:",
      ...doc.contentPreview,
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${doc.number.replace(/[/\\?%*:|"<>]/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Đã tải bản tóm tắt văn bản ${doc.number}`);
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
      {/* Heading + Search */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold uppercase tracking-wide text-[#991b1b]">
            <Scale className="h-6 w-6" />
            VĂN BẢN PHÁP LUẬT
          </h1>
          <p className="mt-1 text-sm text-[#4b5563]">
            Hệ thống Luật, Bộ luật, Nghị định và Thông tư phục vụ công tác phổ biến giáo dục pháp
            luật.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm văn bản pháp luật..."
            className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] shadow-sm outline-none focus:border-[#991b1b]"
          />
        </div>
      </div>

      {/* 5 Type Filter Cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {LEGAL_DOC_TYPES.map((t) => {
          const count = getCount(t.key);
          const active = activeType === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveType(t.key)}
              className={`rounded-xl border p-4 text-left transition ${
                active
                  ? "border-[#991b1b] bg-[#991b1b] text-white shadow-sm"
                  : "border-[#e5e7eb] bg-white text-[#1f2937] hover:border-[#991b1b] hover:bg-[#fef2f2]"
              }`}
            >
              <div className="text-sm font-bold">{t.label}</div>
              <div
                className={`mt-1 text-xs font-semibold ${
                  active ? "text-[#fde047]" : "text-[#6b7280]"
                }`}
              >
                {count} văn bản
              </div>
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#fecaca] bg-[#fef2f2] text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                <th className="w-12 px-4 py-3.5 text-center">STT</th>
                <th className="w-36 px-4 py-3.5">Số hiệu</th>
                <th className="px-4 py-3.5">Trích yếu nội dung</th>
                <th className="w-32 px-4 py-3.5">Cơ quan ban hành</th>
                <th className="w-28 px-4 py-3.5">Ban hành</th>
                <th className="w-28 px-4 py-3.5">Hiệu lực</th>
                <th className="w-36 px-4 py-3.5">Tình trạng</th>
                <th className="w-28 px-4 py-3.5 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-[#6b7280]">
                    Không tìm thấy văn bản pháp luật phù hợp.
                  </td>
                </tr>
              ) : (
                filtered.map((doc, idx) => (
                  <tr key={doc.id} className="transition hover:bg-[#fafafa]">
                    <td className="px-4 py-3.5 text-center font-medium text-[#6b7280]">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#991b1b]">{doc.number}</td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#111827]">{doc.title}</div>
                      <div className="mt-0.5 line-clamp-1 text-xs text-[#6b7280]">
                        {doc.summary}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#374151]">{doc.issuer}</td>
                    <td className="px-4 py-3.5 text-[#4b5563]">{doc.issuedDate}</td>
                    <td className="px-4 py-3.5 text-[#4b5563]">{doc.effectiveDate}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          doc.status === "Đang có hiệu lực"
                            ? "bg-[#dcfce7] text-[#15803d]"
                            : "bg-[#fef3c7] text-[#b45309]"
                        }`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(doc)}
                          title="Xem trước"
                          aria-label={`Xem trước ${doc.number}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#991b1b] text-white transition hover:bg-[#7f1d1d]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownload(doc)}
                          title="Tải xuống"
                          aria-label={`Tải xuống ${doc.number}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#374151] transition hover:border-[#991b1b] hover:text-[#991b1b]"
                        >
                          <Download className="h-4 w-4" />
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

      {/* Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#991b1b] px-5 py-3.5 text-white">
              <h2 className="text-sm font-bold uppercase tracking-wide text-[#fde047]">
                Xem nhanh văn bản: {previewDoc.number}
              </h2>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <h3 className="text-lg font-bold text-[#111827]">{previewDoc.title}</h3>
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#fafafa] p-3.5 text-xs text-[#374151]">
                <div>
                  <span className="font-semibold">Cơ quan:</span> {previewDoc.issuer}
                </div>
                <div>
                  <span className="font-semibold">Loại:</span> {previewDoc.typeLabel}
                </div>
                <div>
                  <span className="font-semibold">Ban hành:</span> {previewDoc.issuedDate}
                </div>
                <div>
                  <span className="font-semibold">Hiệu lực:</span> {previewDoc.effectiveDate}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#4b5563]">{previewDoc.summary}</p>
              <div className="space-y-2 border-t border-[#f3f4f6] pt-3">
                <h4 className="text-xs font-bold uppercase text-[#991b1b]">Nội dung trọng tâm</h4>
                {previewDoc.contentPreview.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-[#1f2937]">
                    • {p}
                  </p>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleDownload(previewDoc)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#991b1b] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7f1d1d]"
                >
                  <Download className="h-4 w-4" />
                  Tải tóm tắt (.txt)
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="rounded-xl border border-[#e5e7eb] px-4 py-2 text-sm font-semibold text-[#374151] hover:bg-[#f3f4f6]"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
