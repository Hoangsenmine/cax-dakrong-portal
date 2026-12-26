import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ExternalLink, Eye, User } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NEWS_CATEGORY_MAP } from "@/data/news";
import { getNews } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allNews = await getNews();
  const article = allNews.find((a) => a.slug === slug);
  if (!article) notFound();

  const category = NEWS_CATEGORY_MAP[article.category];
  const related = allNews
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 4);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Tin tức", href: "/tin-tuc" },
          { label: category.shortLabel, href: `/tin-tuc?category=${article.category}` },
          { label: article.title },
        ]}
      />

      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm sm:p-8 lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#fef2f2] px-3 py-1 text-xs font-bold text-[#991b1b]">
                {category.shortLabel}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold leading-tight text-[#111827] sm:text-3xl">
              {article.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-[#f3f4f6] py-3 text-xs text-[#6b7280] sm:text-sm">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#dc2626]" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4 text-[#16a34a]" />
                  {article.views} lượt xem
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                <User className="h-3.5 w-3.5" />
                {article.author}
              </span>
            </div>

            <p className="mt-5 rounded-xl border-l-4 border-[#991b1b] bg-[#fef2f2] px-4 py-3 text-[15px] font-semibold leading-relaxed text-[#1f2937]">
              {article.excerpt}
            </p>

            <figure className="my-6">
              <div className="overflow-hidden rounded-2xl border border-[#e5e7eb]">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={800}
                  height={450}
                  className="w-full object-cover"
                />
              </div>
              {(article.imageSource || article.sourceUrl) && (
                <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs italic text-[#6b7280]">
                  <span>
                    Nguồn ảnh: <strong className="not-italic text-[#374151]">{article.imageSource || "Chính thống"}</strong>
                  </span>
                  {article.sourceUrl && (
                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="not-italic inline-flex items-center gap-1 font-semibold text-[#991b1b] hover:underline"
                    >
                      <span>Xem bài gốc</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </figcaption>
              )}
            </figure>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-[#1f2937]">
              {article.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#e5e7eb] pt-5">
              <Link
                href="/tin-tuc"
                className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-4 py-2 text-sm font-semibold text-[#374151] transition hover:border-[#991b1b] hover:bg-[#fef2f2] hover:text-[#991b1b]"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại trang tin tức
              </Link>
            </div>
          </article>

          <aside className="space-y-5 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
              <div className="bg-[#991b1b] px-4 py-3 text-sm font-extrabold uppercase tracking-wide text-white">
                Tin cùng chuyên mục
              </div>
              <ul className="divide-y divide-[#f3f4f6] p-3">
                {related.map((item) => (
                  <li key={item.slug} className="py-3 first:pt-1 last:pb-1">
                    <Link href={`/tin-tuc/${item.slug}`} className="group flex items-start gap-3">
                      <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#e5e7eb]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={160}
                          height={112}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#1f2937] transition group-hover:text-[#991b1b]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[11px] text-[#6b7280]">{item.date}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#fecaca] bg-[#fef2f2] p-5 shadow-sm">
              <h3 className="text-sm font-extrabold uppercase text-[#991b1b]">
                Phản ánh về an ninh trật tự?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4b5563]">
                Gửi ý kiến đóng góp hoặc tin báo tố giác tội phạm trực tuyến (hỗ trợ ẩn danh) để
                được tiếp nhận 24/7.
              </p>
              <Link
                href="/hop-thu-antt-truc-tuyen/gui"
                className="mt-3 block rounded-xl bg-[#991b1b] px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#7f1d1d]"
              >
                Gửi tin báo ngay
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
