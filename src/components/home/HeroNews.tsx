"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Clock, Eye, User } from "lucide-react";
import type { NewsArticle } from "@/data/news";

interface HeroNewsProps {
  articles: NewsArticle[];
}

export function HeroNews({ articles }: HeroNewsProps) {
  const [selectedSlug, setSelectedSlug] = useState(articles[0]?.slug ?? "");
  const activeArticle =
    articles.find((a) => a.slug === selectedSlug) ?? articles[0];

  if (!activeArticle) return null;

  return (
    <section aria-label="Tin nổi bật và tin mới nhất">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Featured Article Card (~8 columns) */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm transition hover:shadow-md lg:col-span-8 lg:h-[490px]">
          <Link
            href={`/tin-tuc/${activeArticle.slug}`}
            className="relative block aspect-video w-full overflow-hidden bg-[#1f2937] lg:h-[365px] lg:aspect-auto"
          >
            <Image
              src={activeArticle.image}
              alt={activeArticle.title}
              width={800}
              height={450}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              priority
            />
            {activeArticle.imageSource && (
              <span className="absolute bottom-2 right-2.5 rounded-md bg-black/60 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-[1px]">
                Nguồn ảnh: {activeArticle.imageSource}
              </span>
            )}
          </Link>

          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <Link href={`/tin-tuc/${activeArticle.slug}`} className="group block">
              <h2 className="line-clamp-2 text-lg font-bold leading-snug text-[#111827] transition group-hover:text-[#991b1b] sm:text-xl md:text-[22px]">
                {activeArticle.title}
              </h2>
            </Link>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b7280] sm:text-[13px]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#dc2626]" />
                  <span>{activeArticle.date}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4 text-[#16a34a]" />
                  <span>{activeArticle.views}</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                <User className="h-3.5 w-3.5" />
                <span>{activeArticle.author}</span>
              </span>
            </div>
          </div>
        </article>

        {/* Right: Latest News Panel (~4 columns) */}
        <aside className="flex h-[460px] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm lg:col-span-4 lg:h-[490px]">
          <div className="bg-[#991b1b] px-4 py-3 text-white">
            <h2 className="text-[15px] font-extrabold uppercase tracking-wide">
              TIN MỚI NHẤT
            </h2>
          </div>

          <div className="custom-scroll flex-1 divide-y divide-[#f3f4f6] overflow-y-auto">
            {articles.map((item) => {
              const isSelected = item.slug === activeArticle.slug;
              return (
                <div
                  key={item.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedSlug(item.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedSlug(item.slug);
                    }
                  }}
                  className={`flex cursor-pointer items-start gap-3 p-3 transition ${
                    isSelected
                      ? "border-l-4 border-l-[#991b1b] bg-[#fef2f2]"
                      : "hover:bg-[#fafafa]"
                  }`}
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f3f4f6]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={160}
                      height={112}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`line-clamp-2 text-[13px] font-semibold leading-snug ${
                        isSelected ? "text-[#991b1b]" : "text-[#1f2937]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-[#6b7280]">
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
