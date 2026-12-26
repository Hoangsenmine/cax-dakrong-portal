import { HeroNews } from "@/components/home/HeroNews";
import { CitizenQuickAccess } from "@/components/home/CitizenQuickAccess";
import {
  BannerStripFour,
  BannerStripOne,
  BannerStripThree,
  BannerStripTwo,
} from "@/components/home/BannerStrip";
import { CategorySectionPair } from "@/components/home/CategorySection";
import { LegalSection } from "@/components/home/LegalSection";
import { AnttMailboxSection } from "@/components/home/AnttMailboxSection";
import { getLegalDocs, getNews, getSiteSettings } from "@/lib/db";
import type { NewsCategoryKey } from "@/data/news";

export const dynamic = "force-dynamic";

function SectionHeading({ roman, title, subtitle }: { roman: string; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-[#e5e7eb] pb-2.5">
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#991b1b] text-xs font-extrabold text-[#fde047]">
        {roman}
      </span>
      <div>
        <h2 className="text-[15px] font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-base">
          {title}
        </h2>
        <p className="text-xs text-[#6b7280]">{subtitle}</p>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const [allNews, legalDocs, settings] = await Promise.all([
    getNews(),
    getLegalDocs(),
    getSiteSettings(),
  ]);

  const featuredFirst = [
    ...allNews.filter((a) => a.featured),
    ...allNews.filter((a) => !a.featured),
  ];
  const latestNews = featuredFirst.slice(0, 10);
  const byCat = (key: NewsCategoryKey) => allNews.filter((a) => a.category === key);

  return (
    <div className="mx-auto max-w-[1400px] space-y-7 px-4 py-6 sm:px-6 sm:py-7">
      {/* Hero Featured News + Latest News Scroll List */}
      <HeroNews articles={latestNews} />

      {/* Section I: Citizen Quick Access Hub */}
      <CitizenQuickAccess />

      <BannerStripOne />

      {/* Section II: News & Local Events */}
      <div className="space-y-5">
        <SectionHeading
          roman="II"
          title="TIN TỨC & SỰ KIỆN ĐỊA BÀN"
          subtitle="Hoạt động của Công an xã, công tác bảo đảm ANTT, tuyên truyền pháp luật và tin trong tỉnh/trong nước."
        />

        <CategorySectionPair
          leftKey="ACTIVITIES"
          rightKey="SECURITY"
          leftArticles={byCat("ACTIVITIES")}
          rightArticles={byCat("SECURITY")}
        />

        <BannerStripTwo />

        <CategorySectionPair
          leftKey="GOOD_DEEDS"
          rightKey="LEGAL"
          leftArticles={byCat("GOOD_DEEDS")}
          rightArticles={byCat("LEGAL")}
        />

        <BannerStripThree />

        <CategorySectionPair
          leftKey="GENERAL"
          rightKey="LOCAL"
          leftArticles={byCat("GENERAL")}
          rightArticles={byCat("LOCAL")}
        />

        <BannerStripFour settings={settings} />

        <CategorySectionPair
          leftKey="PROVINCIAL"
          rightKey="DOMESTIC"
          leftArticles={byCat("PROVINCIAL")}
          rightArticles={byCat("DOMESTIC")}
        />
      </div>

      {/* Section III: Legal Education */}
      <div className="space-y-3">
        <SectionHeading
          roman="III"
          title="PHỔ BIẾN, GIÁO DỤC PHÁP LUẬT"
          subtitle="Văn bản Luật, Nghị định, Thông tư mới nhất liên quan trực tiếp đến người dân."
        />
        <LegalSection docs={legalDocs} />
      </div>

      {/* Section IV: Online ANTT Mailbox */}
      <div className="space-y-3">
        <SectionHeading
          roman="IV"
          title="HỘP THƯ AN NINH TRẬT TỰ TRỰC TUYẾN"
          subtitle="Tiếp nhận ý kiến, phản ánh, tố giác tội phạm 24/7 — bảo mật danh tính và hỗ trợ tra cứu theo mã 6 ký tự."
        />
        <AnttMailboxSection settings={settings} />
      </div>
    </div>
  );
}
