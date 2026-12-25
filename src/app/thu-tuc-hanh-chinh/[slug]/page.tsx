import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Info,
  Landmark,
  Wallet,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getProcedures } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ProcedureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = await getProcedures();
  const proc = all.find((p) => p.slug === slug);
  if (!proc) notFound();

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Thủ tục hành chính", href: "/thu-tuc-hanh-chinh" },
          { label: proc.title },
        ]}
      />

      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
          {/* Header block */}
          <div className="border-b border-[#e5e7eb] bg-gradient-to-r from-[#fef2f2] to-white p-5 sm:p-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#991b1b] px-3 py-1 text-xs font-bold text-white">
                {proc.domainLabel}
              </span>
              <span className="rounded-full border border-[#e5e7eb] bg-white px-3 py-1 text-xs font-semibold text-[#4b5563]">
                Mã thủ tục: {proc.code}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold leading-tight text-[#111827] sm:text-3xl">
              {proc.title}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#4b5563] sm:text-[15px]">
              {proc.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={proc.onlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#991b1b] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
              >
                <span>Nộp hồ sơ trực tuyến</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href="/thu-tuc-hanh-chinh"
                className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151] transition hover:border-[#991b1b] hover:text-[#991b1b]"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại danh sách
              </Link>
            </div>
          </div>

          {/* Info stats */}
          <div className="grid grid-cols-1 gap-4 border-b border-[#e5e7eb] bg-[#fafafa] p-5 sm:grid-cols-3 sm:px-7">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#991b1b]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[#6b7280]">Thời hạn giải quyết</p>
                <p className="mt-0.5 text-sm font-bold text-[#111827]">{proc.duration}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#16a34a]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[#6b7280]">Lệ phí</p>
                <p className="mt-0.5 text-sm font-bold text-[#111827]">{proc.fee}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[#6b7280]">Cơ quan thực hiện</p>
                <p className="mt-0.5 text-sm font-bold text-[#111827]">{proc.agency}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-12">
            {/* Steps */}
            <div className="lg:col-span-7">
              <h2 className="mb-4 text-lg font-extrabold uppercase tracking-wide text-[#991b1b]">
                Trình tự thực hiện
              </h2>
              <ol className="space-y-4">
                {proc.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-3.5 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#991b1b] text-xs font-extrabold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4b5563]">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Required documents & notes */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#e5e7eb] bg-white p-5">
                <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold uppercase text-[#991b1b]">
                  <FileText className="h-5 w-5" />
                  Thành phần hồ sơ
                </h2>
                <ul className="space-y-2.5 text-sm text-[#374151]">
                  {proc.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#fde68a] bg-[#fefce8] p-5">
                <h2 className="mb-2.5 flex items-center gap-2 text-sm font-extrabold uppercase text-[#92400e]">
                  <Info className="h-4 w-4" />
                  Lưu ý quan trọng
                </h2>
                <ul className="space-y-2 text-sm text-[#78350f]">
                  {proc.notes.map((n) => (
                    <li key={n}>• {n}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
