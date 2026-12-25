"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import type { SiteSettings } from "@/lib/db";

export function AdminSettingsManager({ onDataChange }: { onDataChange: () => void }) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d: { settings?: SiteSettings }) => d.settings && setSettings(d.settings));
  }, []);

  if (!settings) {
    return <div className="py-10 text-center text-sm text-[#6b7280]">Đang tải cấu hình...</div>;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) {
        toast.error("Không thể lưu cấu hình.");
        return;
      }
      onDataChange();
      toast.success("Đã cập nhật thông tin đơn vị trên toàn bộ website!");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#111827]">Cấu hình thông tin đơn vị</h2>
          <p className="text-xs text-[#6b7280]">
            Mọi thay đổi được đồng bộ ngay tới Header, Footer, nút gọi nhanh và Trợ lý số.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#991b1b] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#7f1d1d]"
        >
          <Save className="h-4 w-4" />
          {saving ? "Đang lưu..." : "Lưu cấu hình"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Tên đơn vị (in hoa)</label>
          <input
            value={settings.unitName}
            onChange={(e) => setSettings({ ...settings, unitName: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Đơn vị cấp trên</label>
          <input
            value={settings.provinceName}
            onChange={(e) => setSettings({ ...settings, provinceName: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Hotline hiển thị ngắn</label>
          <input
            value={settings.hotline}
            onChange={(e) => setSettings({ ...settings, hotline: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Số gọi trực tiếp (chỉ số)</label>
          <input
            value={settings.hotlineTel}
            onChange={(e) => setSettings({ ...settings, hotlineTel: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Email liên hệ</label>
          <input
            value={settings.email}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Link Facebook Fanpage</label>
          <input
            value={settings.facebookUrl}
            onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Link nhóm Zalo ANTT</label>
          <input
            value={settings.zaloUrl}
            onChange={(e) => setSettings({ ...settings, zaloUrl: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#374151]">Nhãn Hotline Footer</label>
          <input
            value={settings.hotlineLabel}
            onChange={(e) => setSettings({ ...settings, hotlineLabel: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-bold text-[#374151]">Dòng khẩu hiệu Footer</label>
          <input
            value={settings.slogan}
            onChange={(e) => setSettings({ ...settings, slogan: e.target.value })}
            className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
        <h3 className="text-sm font-extrabold uppercase text-[#991b1b]">Địa chỉ trụ sở</h3>
        {settings.addresses.map((addr, idx) => (
          <div key={idx} className="grid grid-cols-1 gap-3 border-t border-[#f3f4f6] pt-3 first:border-0 first:pt-0 sm:grid-cols-3">
            <input
              value={addr.label}
              onChange={(e) => {
                const next = [...settings.addresses];
                next[idx] = { ...next[idx], label: e.target.value };
                setSettings({ ...settings, addresses: next });
              }}
              placeholder="Nhãn cơ sở"
              className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
            />
            <input
              value={addr.detail}
              onChange={(e) => {
                const next = [...settings.addresses];
                next[idx] = { ...next[idx], detail: e.target.value };
                setSettings({ ...settings, addresses: next });
              }}
              placeholder="Địa chỉ chi tiết"
              className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
            />
            <input
              value={addr.mapUrl}
              onChange={(e) => {
                const next = [...settings.addresses];
                next[idx] = { ...next[idx], mapUrl: e.target.value };
                setSettings({ ...settings, addresses: next });
              }}
              placeholder="Link Google Maps"
              className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>
    </form>
  );
}
