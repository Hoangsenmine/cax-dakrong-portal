"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ImagePlus,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  NEWS_CATEGORIES,
  NEWS_CATEGORY_MAP,
  type NewsArticle,
  type NewsCategoryKey,
} from "@/data/news";

interface AdminNewsManagerProps {
  gallery: string[];
  onDataChange: () => void;
}

const EMPTY_FORM = {
  originalSlug: "",
  title: "",
  category: "ACTIVITIES" as NewsCategoryKey,
  author: "Ban Biên tập",
  date: "",
  image: "/images/real/vneid-1.jpg",
  imageSource: "Fanpage Công an xã Đakrông",
  sourceUrl: "",
  excerpt: "",
  contentText: "",
  featured: false,
};

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không thể đọc file ảnh."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Định dạng ảnh không hợp lệ."));
      img.onload = () => {
        const maxWidth = 1200;
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Lỗi xử lý ảnh."));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminNewsManager({ gallery, onDataChange }: AdminNewsManagerProps) {
  const [items, setItems] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<NewsCategoryKey | "ALL">("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/news");
      const data = (await res.json()) as { items?: NewsArticle[] };
      if (data.items) setItems(data.items);
    } catch {
      toast.error("Không tải được danh sách tin tức.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((a) => {
      const okCat = catFilter === "ALL" || a.category === catFilter;
      const okQ =
        !q || a.title.toLowerCase().includes(q) || a.author.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [items, search, catFilter]);

  const openCreate = () => {
    const now = new Date();
    const today = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;
    setForm({
      ...EMPTY_FORM,
      date: today,
      image: gallery[0] || "/images/real/vneid-1.jpg",
    });
    setModalOpen(true);
  };

  const openEdit = (article: NewsArticle) => {
    setForm({
      originalSlug: article.slug,
      title: article.title,
      category: article.category,
      author: article.author,
      date: article.date,
      image: article.image,
      imageSource: article.imageSource || "",
      sourceUrl: article.sourceUrl || "",
      excerpt: article.excerpt,
      contentText: article.content.join("\n\n"),
      featured: Boolean(article.featured),
    });
    setModalOpen(true);
  };

  const handleUpload = async (file: File | null) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
      toast.success("Đã tải và tối ưu ảnh bìa (tương thích lưu trữ bền vững).");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi tải ảnh.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Vui lòng nhập tiêu đề bài viết.");
      return;
    }
    setSaving(true);
    try {
      const isEdit = Boolean(form.originalSlug);
      const res = await fetch("/api/admin/news", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalSlug: form.originalSlug || undefined,
          slug: form.originalSlug || undefined,
          title: form.title,
          category: form.category,
          author: form.author,
          date: form.date,
          image: form.image,
          imageSource: form.imageSource,
          sourceUrl: form.sourceUrl,
          excerpt: form.excerpt,
          content: form.contentText
            .split(/\n+/)
            .map((p) => p.trim())
            .filter(Boolean),
          featured: form.featured,
        }),
      });
      const data = (await res.json()) as { items?: NewsArticle[]; error?: string };
      if (!res.ok) {
        toast.error(data.error || "Lưu bài viết thất bại.");
        return;
      }
      if (data.items) setItems(data.items);
      setModalOpen(false);
      onDataChange();
      toast.success(
        isEdit
          ? "Đã cập nhật bài viết! Trang người dân đã được đồng bộ."
          : "Đã đăng bài viết mới thành công!"
      );
    } catch {
      toast.error("Lỗi kết nối khi lưu bài viết.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (article: NewsArticle) => {
    if (!window.confirm(`Bạn chắc chắn muốn xóa bài "${article.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/news?slug=${encodeURIComponent(article.slug)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { items?: NewsArticle[] };
      if (data.items) setItems(data.items);
      onDataChange();
      toast.success("Đã xóa bài viết.");
    } catch {
      toast.error("Không thể xóa bài viết.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-[#111827]">Quản lý Tin tức</h2>
          <p className="text-xs text-[#6b7280]">
            Bài đăng mới sẽ hiển thị ngay lập tức trên Trang chủ và mục Tin tức của người dân.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#991b1b] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
        >
          <Plus className="h-4 w-4" />
          Đăng bài viết mới
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#e5e7eb] bg-white p-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm bài viết theo tiêu đề, tác giả..."
            className="w-full rounded-lg border border-[#e5e7eb] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#991b1b]"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value as NewsCategoryKey | "ALL")}
          className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-2 text-sm outline-none focus:border-[#991b1b]"
        >
          <option value="ALL">Tất cả chuyên mục ({items.length})</option>
          {NEWS_CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>
              {c.shortLabel}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#e5e7eb] bg-[#fafafa] text-xs font-bold uppercase text-[#4b5563]">
              <tr>
                <th className="w-20 px-4 py-3">Ảnh</th>
                <th className="px-4 py-3">Tiêu đề</th>
                <th className="w-36 px-4 py-3">Chuyên mục</th>
                <th className="w-28 px-4 py-3">Ngày đăng</th>
                <th className="w-28 px-4 py-3">Tác giả</th>
                <th className="w-28 px-4 py-3 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6b7280]">
                    Đang tải danh sách...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6b7280]">
                    Chưa có bài viết phù hợp.
                  </td>
                </tr>
              ) : (
                filtered.map((a) => (
                  <tr key={a.slug} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-3">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="h-11 w-16 rounded-lg border border-[#e5e7eb] object-cover"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-1.5">
                        {a.featured && (
                          <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#eab308] text-[#eab308]" />
                        )}
                        <span className="line-clamp-2 font-semibold text-[#111827]">{a.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#fef2f2] px-2.5 py-0.5 text-[11px] font-bold text-[#991b1b]">
                        {NEWS_CATEGORY_MAP[a.category]?.shortLabel || a.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#4b5563]">{a.date}</td>
                    <td className="px-4 py-3 text-[#4b5563]">{a.author}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(a)}
                          title="Chỉnh sửa"
                          className="rounded-lg bg-[#eff6ff] p-2 text-[#1d4ed8] hover:bg-[#dbeafe]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(a)}
                          title="Xóa"
                          className="rounded-lg bg-[#fef2f2] p-2 text-[#dc2626] hover:bg-[#fee2e2]"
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

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#991b1b] px-5 py-3.5 text-white">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#fde047]">
                {form.originalSlug ? "Chỉnh sửa bài viết" : "Đăng bài viết mới"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-5">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#374151]">
                  Tiêu đề bài viết <span className="text-[#dc2626]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Nhập tiêu đề bài viết..."
                  className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#374151]">Chuyên mục</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, category: e.target.value as NewsCategoryKey }))
                    }
                    className="w-full rounded-xl border border-[#d1d5db] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                  >
                    {NEWS_CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#374151]">Tác giả</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#374151]">Ngày đăng</label>
                  <input
                    type="text"
                    value={form.date}
                    onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                    placeholder="25/12/2026"
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#991b1b]"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div className="rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-3.5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-[#374151]">Ảnh bìa bài viết</label>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUpload(e.target.files?.[0] ?? null)}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#991b1b] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#7f1d1d]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    Tải ảnh từ máy tính
                  </button>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <img
                    src={form.image}
                    alt="Preview"
                    className="h-24 w-40 shrink-0 rounded-lg border border-[#e5e7eb] bg-white object-cover"
                  />
                  <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                    placeholder="Hoặc dán URL ảnh..."
                    className="w-full rounded-lg border border-[#d1d5db] bg-white px-3 py-2 text-xs outline-none focus:border-[#991b1b]"
                  />
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={form.imageSource}
                      onChange={(e) => setForm((p) => ({ ...p, imageSource: e.target.value }))}
                      placeholder="Nguồn ảnh (VD: Công an xã Đakrông)"
                      className="w-full rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#991b1b]"
                    />
                    <input
                      type="text"
                      value={form.sourceUrl}
                      onChange={(e) => setForm((p) => ({ ...p, sourceUrl: e.target.value }))}
                      placeholder="Link bài gốc (tùy chọn)"
                      className="w-full rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#991b1b]"
                    />
                  </div>
                    {gallery.length > 0 && (
                      <div className="flex gap-1.5 overflow-x-auto pb-1">
                        {gallery.slice(0, 8).map((src) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setForm((p) => ({ ...p, image: src }))}
                            className={`h-10 w-14 shrink-0 overflow-hidden rounded border-2 ${
                              form.image === src ? "border-[#991b1b]" : "border-transparent"
                            }`}
                          >
                            <img src={src} alt={src} className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#374151]">
                  Mô tả ngắn (hiển thị ngoài thẻ tin)
                </label>
                <textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
                  placeholder="Tóm tắt 1-2 câu về nội dung chính..."
                  className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm outline-none focus:border-[#991b1b]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#374151]">
                  Nội dung chi tiết (mỗi dòng cách nhau bằng Enter sẽ thành 1 đoạn văn)
                </label>
                <textarea
                  rows={6}
                  required
                  value={form.contentText}
                  onChange={(e) => setForm((p) => ({ ...p, contentText: e.target.value }))}
                  placeholder="Nhập nội dung đầy đủ của bài viết..."
                  className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm leading-relaxed outline-none focus:border-[#991b1b]"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#fde68a] bg-[#fefce8] px-3.5 py-2.5">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                  className="h-4 w-4 accent-[#991b1b]"
                />
                <Star className="h-4 w-4 fill-[#eab308] text-[#eab308]" />
                <span className="text-sm font-semibold text-[#78350f]">
                  Ghim làm Tin nổi bật trên đầu Trang chủ
                </span>
              </label>

              <div className="flex justify-end gap-2 border-t border-[#f3f4f6] pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#e5e7eb] px-4 py-2 text-sm font-semibold text-[#374151] hover:bg-[#f3f4f6]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#991b1b] px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#7f1d1d] disabled:opacity-60"
                >
                  {saving ? "Đang lưu..." : form.originalSlug ? "Lưu thay đổi" : "Đăng bài ngay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
