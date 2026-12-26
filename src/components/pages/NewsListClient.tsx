"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Clock, Eye, Search, User } from "lucide-react";
import {
  NEWS_CATEGORIES,
  NEWS_CATEGORY_MAP,
  type NewsArticle,
  type NewsCategoryKey,
} from "@/data/news";

export function NewsListClient({ articles }: { articles: NewsArticle[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCat = (searchParams.get("category") as NewsCategoryKey | "ALL") || "ALL";
  const [activeCategory, setActiveCategory] = useState<NewsCategoryKey | "ALL">(
    NEWS_CATEGORIES.some((c) => c.key === initialCat) ? initialCat : "ALL"
  );
  const [query, setQuery] = useState("");

  const selectCategory = (cat: NewsCategoryKey | "ALL") => {
    setActiveCategory(cat);
    const url = cat === "ALL" ? "/tin-tuc" : `/tin-tuc?category=${cat}`;
    router.replace(url, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchCat = activeCategory === "ALL" || a.category === activeCategory;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [articles, activeCategory, query]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
      {/* Page Header + Search */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-extrabold uppercase tracking-wide text-[#991b1b]">
            TIN TỨC SỰ KIỆN
          </h1>
          <p className="mt-1 text-sm text-[#4b5563]">
            Cập nhật thông tin hoạt động, an ninh trật tự và tuyên truyền pháp luật mới nhất.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm tin tức..."
            className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] shadow-sm outline-none focus:border-[#991b1b]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => selectCategory("ALL")}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
            activeCategory === "ALL"
              ? "bg-[#991b1b] text-white shadow-sm"
              : "border border-[#e5e7eb] bg-white text-[#374151] hover:border-[#991b1b] hover:text-[#991b1b]"
          }`}
        >
          Tất cả ({articles.length})
        </button>
        {NEWS_CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => selectCategory(cat.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activeCategory === cat.key
                ? "bg-[#991b1b] text-white shadow-sm"
                : "border border-[#e5e7eb] bg-white text-[#374151] hover:border-[#991b1b] hover:text-[#991b1b]"
            }`}
          >
            {cat.shortLabel}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white py-14 text-center text-sm text-[#6b7280]">
          Không tìm thấy bài viết phù hợp với từ khóa &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href={`/tin-tuc/${article.slug}`}
                className="relative block aspect-video w-full overflow-hidden bg-[#f3f4f6]"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#991b1b] px-2.5 py-0.5 text-[11px] font-bold text-white shadow">
                  {NEWS_CATEGORY_MAP[article.category].shortLabel}
                </span>
                {article.imageSource && (
                  <span className="absolute bottom-1.5 right-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white/95">
                    Nguồn: {article.imageSource}
                  </span>
                )}
              </Link>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <Link href={`/tin-tuc/${article.slug}`} className="group block">
                    <h2 className="line-clamp-2 text-[16px] font-bold leading-snug text-[#111827] transition group-hover:text-[#991b1b]">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-[#4b5563]">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f3f4f6] pt-3 text-xs text-[#6b7280]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#dc2626]" />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5 text-[#16a34a]" />
                      {article.views}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
                    <User className="h-3 w-3" />
                    {article.author}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
