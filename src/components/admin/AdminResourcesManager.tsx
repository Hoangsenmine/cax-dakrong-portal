"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PROCEDURE_DOMAINS, type ProcedureDomainKey, type ProcedureItem } from "@/data/procedures";
import { LEGAL_DOC_TYPES, type LegalDocType, type LegalDocument } from "@/data/legalDocs";
import type { Officer } from "@/data/officers";
import type { ContestItem } from "@/data/contests";

export function AdminProceduresManager({ onDataChange }: { onDataChange: () => void }) {
  const [items, setItems] = useState<ProcedureItem[]>([]);
  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState<Exclude<ProcedureDomainKey, "ALL">>("CU_TRU");
  const [code, setCode] = useState("");
  const [duration, setDuration] = useState("05 ngày làm việc");
  const [fee, setFee] = useState("Theo quy định hiện hành");

  useEffect(() => {
    void fetch("/api/admin/procedures")
      .then((r) => r.json())
      .then((d: { items?: ProcedureItem[] }) => d.items && setItems(d.items));
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/procedures", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, domain, code, duration, fee }),
    });
    const data = (await res.json()) as { items?: ProcedureItem[] };
    if (res.ok && data.items) {
      setItems(data.items);
      setTitle("");
      setCode("");
      onDataChange();
      toast.success("Đã thêm thủ tục hành chính.");
    }
  };

  const remove = async (slug: string) => {
    if (!window.confirm("Xóa thủ tục này?")) return;
    const res = await fetch(`/api/admin/procedures?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { items?: ProcedureItem[] };
    if (data.items) setItems(data.items);
    onDataChange();
    toast.success("Đã xóa thủ tục.");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-[#111827]">Quản lý Thủ tục hành chính</h2>
      <form
        onSubmit={add}
        className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
      >
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tên thủ tục..."
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm lg:col-span-2"
        />
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value as Exclude<ProcedureDomainKey, "ALL">)}
          className="rounded-xl border border-[#d1d5db] bg-white px-3 py-2 text-sm"
        >
          {PROCEDURE_DOMAINS.filter((d) => d.key !== "ALL").map((d) => (
            <option key={d.key} value={d.key}>
              {d.label}
            </option>
          ))}
        </select>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Mã thủ tục (tùy chọn)"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#991b1b] px-4 py-2 text-sm font-bold text-white hover:bg-[#7f1d1d]"
        >
          <Plus className="h-4 w-4" /> Thêm
        </button>
        <input
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Thời hạn giải quyết"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm sm:col-span-1 lg:col-span-2"
        />
        <input
          value={fee}
          onChange={(e) => setFee(e.target.value)}
          placeholder="Lệ phí"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm sm:col-span-1 lg:col-span-3"
        />
      </form>

      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fafafa] text-xs font-bold uppercase text-[#4b5563]">
            <tr>
              <th className="px-4 py-3">Mã</th>
              <th className="px-4 py-3">Tên thủ tục</th>
              <th className="px-4 py-3">Lĩnh vực</th>
              <th className="w-20 px-4 py-3 text-center">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3f4f6]">
            {items.map((p) => (
              <tr key={p.slug}>
                <td className="px-4 py-3 font-bold text-[#991b1b]">{p.code}</td>
                <td className="px-4 py-3 font-medium">{p.title}</td>
                <td className="px-4 py-3 text-xs text-[#6b7280]">{p.domainLabel}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => void remove(p.slug)}
                    className="rounded-lg bg-[#fef2f2] p-1.5 text-[#dc2626] hover:bg-[#fee2e2]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminLegalDocsManager({ onDataChange }: { onDataChange: () => void }) {
  const [items, setItems] = useState<LegalDocument[]>([]);
  const [number, setNumber] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState<Exclude<LegalDocType, "ALL">>("LUAT");
  const [issuer, setIssuer] = useState("Quốc hội");
  const [issuedDate, setIssuedDate] = useState("25/12/2026");

  useEffect(() => {
    void fetch("/api/admin/legal-docs")
      .then((r) => r.json())
      .then((d: { items?: LegalDocument[] }) => d.items && setItems(d.items));
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/legal-docs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ number, title, type, issuer, issuedDate, effectiveDate: issuedDate }),
    });
    const data = (await res.json()) as { items?: LegalDocument[] };
    if (res.ok && data.items) {
      setItems(data.items);
      setNumber("");
      setTitle("");
      onDataChange();
      toast.success("Đã thêm văn bản pháp luật.");
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Xóa văn bản này?")) return;
    const res = await fetch(`/api/admin/legal-docs?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { items?: LegalDocument[] };
    if (data.items) setItems(data.items);
    onDataChange();
    toast.success("Đã xóa văn bản.");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-[#111827]">Quản lý Văn bản pháp luật</h2>
      <form
        onSubmit={add}
        className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
      >
        <input
          required
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Số hiệu (VD: 12/2026/QH15)"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Trích yếu nội dung..."
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm lg:col-span-2"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as Exclude<LegalDocType, "ALL">)}
          className="rounded-xl border border-[#d1d5db] bg-white px-3 py-2 text-sm"
        >
          {LEGAL_DOC_TYPES.filter((t) => t.key !== "ALL").map((t) => (
            <option key={t.key} value={t.key}>
              {t.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#991b1b] px-4 py-2 text-sm font-bold text-white hover:bg-[#7f1d1d]"
        >
          <Plus className="h-4 w-4" /> Thêm
        </button>
        <input
          value={issuer}
          onChange={(e) => setIssuer(e.target.value)}
          placeholder="Cơ quan ban hành"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm lg:col-span-3"
        />
        <input
          value={issuedDate}
          onChange={(e) => setIssuedDate(e.target.value)}
          placeholder="Ngày ban hành"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm lg:col-span-2"
        />
      </form>

      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fafafa] text-xs font-bold uppercase text-[#4b5563]">
            <tr>
              <th className="px-4 py-3">Số hiệu</th>
              <th className="px-4 py-3">Trích yếu</th>
              <th className="px-4 py-3">Loại</th>
              <th className="w-20 px-4 py-3 text-center">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3f4f6]">
            {items.map((d) => (
              <tr key={d.id}>
                <td className="px-4 py-3 font-bold text-[#991b1b]">{d.number}</td>
                <td className="px-4 py-3 font-medium">{d.title}</td>
                <td className="px-4 py-3 text-xs text-[#6b7280]">{d.typeLabel}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => void remove(d.id)}
                    className="rounded-lg bg-[#fef2f2] p-1.5 text-[#dc2626] hover:bg-[#fee2e2]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminOfficersManager({ onDataChange }: { onDataChange: () => void }) {
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [fullName, setFullName] = useState("");
  const [rank, setRank] = useState("Thượng úy");
  const [position, setPosition] = useState("Cảnh sát khu vực");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("Thôn Vùng Kho");

  useEffect(() => {
    void fetch("/api/admin/officers")
      .then((r) => r.json())
      .then((d: { officers?: Officer[] }) => d.officers && setOfficers(d.officers));
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/officers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, rank, position, phone, area, note: `Phụ trách địa bàn ${area}` }),
    });
    const data = (await res.json()) as { officers?: Officer[] };
    if (res.ok && data.officers) {
      setOfficers(data.officers);
      setFullName("");
      setPhone("");
      onDataChange();
      toast.success("Đã thêm cán bộ vào danh sách.");
    }
  };

  const remove = async (id: number) => {
    if (!window.confirm("Xóa cán bộ này khỏi danh sách?")) return;
    const res = await fetch(`/api/admin/officers?id=${id}`, { method: "DELETE" });
    const data = (await res.json()) as { officers?: Officer[] };
    if (data.officers) setOfficers(data.officers);
    onDataChange();
    toast.success("Đã xóa cán bộ.");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-[#111827]">Quản lý Cán bộ, chiến sĩ</h2>
      <form
        onSubmit={add}
        className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-6"
      >
        <input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Họ và tên"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <input
          value={rank}
          onChange={(e) => setRank(e.target.value)}
          placeholder="Cấp bậc"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <input
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          placeholder="Chức vụ"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Số điện thoại"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <input
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Thôn / Bản phụ trách"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#991b1b] px-4 py-2 text-sm font-bold text-white hover:bg-[#7f1d1d]"
        >
          <Plus className="h-4 w-4" /> Thêm
        </button>
      </form>

      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fafafa] text-xs font-bold uppercase text-[#4b5563]">
            <tr>
              <th className="px-4 py-3">Cán bộ</th>
              <th className="px-4 py-3">Chức vụ</th>
              <th className="px-4 py-3">Địa bàn</th>
              <th className="px-4 py-3">SĐT</th>
              <th className="w-20 px-4 py-3 text-center">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3f4f6]">
            {officers.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-bold">
                  {o.rank} {o.fullName}
                </td>
                <td className="px-4 py-3 text-[#991b1b]">{o.position}</td>
                <td className="px-4 py-3">{o.area}</td>
                <td className="px-4 py-3 text-[#1d4ed8]">{o.phone}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => void remove(o.id)}
                    className="rounded-lg bg-[#fef2f2] p-1.5 text-[#dc2626] hover:bg-[#fee2e2]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminContestsManager({ onDataChange }: { onDataChange: () => void }) {
  const [items, setItems] = useState<ContestItem[]>([]);
  const [title, setTitle] = useState("");
  const [period, setPeriod] = useState("");
  const [joinUrl, setJoinUrl] = useState("https://dichvucong.gov.vn");

  useEffect(() => {
    void fetch("/api/admin/contests")
      .then((r) => r.json())
      .then((d: { items?: ContestItem[] }) => d.items && setItems(d.items));
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/contests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, period, joinUrl }),
    });
    const data = (await res.json()) as { items?: ContestItem[] };
    if (res.ok && data.items) {
      setItems(data.items);
      setTitle("");
      setPeriod("");
      onDataChange();
      toast.success("Đã thêm cuộc thi mới.");
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Xóa cuộc thi này?")) return;
    const res = await fetch(`/api/admin/contests?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { items?: ContestItem[] };
    if (data.items) setItems(data.items);
    onDataChange();
    toast.success("Đã xóa cuộc thi.");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-[#111827]">Quản lý Cuộc thi trực tuyến</h2>
      <form
        onSubmit={add}
        className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:grid-cols-4"
      >
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tên cuộc thi..."
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm sm:col-span-2"
        />
        <input
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          placeholder="Thời gian (VD: 01/01 - 31/01/2027)"
          className="rounded-xl border border-[#d1d5db] px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#991b1b] px-4 py-2 text-sm font-bold text-white hover:bg-[#7f1d1d]"
        >
          <Plus className="h-4 w-4" /> Thêm
        </button>
      </form>

      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fafafa] text-xs font-bold uppercase text-[#4b5563]">
            <tr>
              <th className="px-4 py-3">Tên cuộc thi</th>
              <th className="px-4 py-3">Thời gian</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="w-20 px-4 py-3 text-center">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3f4f6]">
            {items.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-medium">{c.title}</td>
                <td className="px-4 py-3 text-xs text-[#6b7280]">{c.period}</td>
                <td className="px-4 py-3 text-xs font-semibold text-[#15803d]">{c.status}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => void remove(c.id)}
                    className="rounded-lg bg-[#fef2f2] p-1.5 text-[#dc2626] hover:bg-[#fee2e2]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
