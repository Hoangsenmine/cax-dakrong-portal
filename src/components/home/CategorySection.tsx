import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Eye, User } from "lucide-react";
import { NEWS_CATEGORY_MAP, type NewsArticle, type NewsCategoryKey } from "@/data/news";

interface CategoryCardProps {
  categoryKey: NewsCategoryKey;
  articles: NewsArticle[];
}

function CategoryCard({ categoryKey, articles }: CategoryCardProps) {
  const category = NEWS_CATEGORY_MAP[categoryKey];
  const [featured, ...rest] = articles;
  if (!featured) return null;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#e5e7eb] px-5 py-3.5">
        <div className="relative">
          <h2 className="text-[15px] font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-base">
            {category.label}
          </h2>
          <span className="absolute -bottom-[15px] left-0 h-[3px] w-16 rounded-full bg-[#991b1b]" />
        </div>
        <Link
          href={`/tin-tuc?category=${categoryKey}`}
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#991b1b] transition hover:text-[#7f1d1d] hover:underline sm:text-[13px]"
        >
          <span>Xem tất cả</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Featured top item */}
        <article
          className={
            rest.length > 0 ? "mb-4 border-b border-[#f3f4f6] pb-4" : ""
          }
        >
          <Link
            href={`/tin-tuc/${featured.slug}`}
            className="relative block aspect-video w-full overflow-hidden rounded-xl bg-[#f3f4f6]"
          >
            <Image
              src={featured.image}
              alt={featured.title}
              width={800}
              height={450}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
            {featured.imageSource && (
              <span className="absolute bottom-1.5 right-2 rounded bg-black/60 px-2 py-0.5 text-[10.5px] font-medium text-white/95">
                Nguồn: {featured.imageSource}
              </span>
            )}
          </Link>
          <Link href={`/tin-tuc/${featured.slug}`} className="group mt-3 block">
            <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-[#111827] transition group-hover:text-[#991b1b]">
              {featured.title}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-[#4b5563]">
            {featured.excerpt}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b7280]">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#dc2626]" />
                {featured.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5 text-[#16a34a]" />
                {featured.views}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
              <User className="h-3 w-3" />
              {featured.author}
            </span>
          </div>
        </article>

        {/* Compact horizontal-row items (only rendered when there are extra articles) */}
        {rest.length > 0 && (
          <ul className="divide-y divide-[#f3f4f6]">
            {rest.slice(0, 3).map((item) => (
              <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                <Link href={`/tin-tuc/${item.slug}`} className="group flex items-start gap-3">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f3f4f6]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={192}
                      height={128}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#1f2937] transition group-hover:text-[#991b1b]">
                      {item.title}
                    </h4>
                    <div className="mt-1.5 flex items-center gap-3 text-[11.5px] text-[#6b7280]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#dc2626]" />
                        {item.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3 text-[#16a34a]" />
                        {item.views}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

interface CategoryPairProps {
  leftKey: NewsCategoryKey;
  rightKey: NewsCategoryKey;
  leftArticles: NewsArticle[];
  rightArticles: NewsArticle[];
}

export function CategorySectionPair({
  leftKey,
  rightKey,
  leftArticles,
  rightArticles,
}: CategoryPairProps) {
  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <CategoryCard categoryKey={leftKey} articles={leftArticles} />
      <CategoryCard categoryKey={rightKey} articles={rightArticles} />
    </section>
  );
}
