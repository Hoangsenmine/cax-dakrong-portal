"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import { toast } from "sonner";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Đăng nhập thất bại.");
        return;
      }
      toast.success("Đăng nhập quản trị thành công!");
      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#450a0a] px-4 py-12">
      <div className="dongson-overlay pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#fde047]/40 bg-white shadow-2xl">
        <div className="bg-gradient-to-r from-[#7f1d1d] to-[#991b1b] px-6 py-6 text-center text-white">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 ring-2 ring-[#fde047]/70">
            <Image
              src="/images/real/logo-cand.png"
              alt="Công an hiệu"
              width={58}
              height={50}
              className="h-12 w-14 object-contain drop-shadow"
            />
          </div>
          <h1 className="text-lg font-extrabold uppercase tracking-wide text-[#fde047]">
            ĐĂNG NHẬP QUẢN TRỊ VIÊN
          </h1>
          <p className="mt-1 text-xs text-white/90">
            Cổng Thông Tin Điện Tử Công An Xã
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-xl border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-xs font-semibold text-[#b91c1c]">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#374151]">
              Tài khoản
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tên đăng nhập"
                autoComplete="username"
                className="w-full rounded-xl border border-[#d1d5db] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#374151]">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#d1d5db] py-2.5 pl-10 pr-11 text-sm outline-none focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label="Hiện/ẩn mật khẩu"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#111827]"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d] disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{loading ? "Đang xác thực..." : "Đăng nhập hệ thống"}</span>
          </button>

          <div className="border-t border-[#f3f4f6] pt-3 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4b5563] transition hover:text-[#991b1b]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay về trang người dân
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#7f1d1d] text-sm text-white">
          Đang tải trang đăng nhập...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
