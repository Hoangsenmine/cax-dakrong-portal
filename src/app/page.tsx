import { HeroNews } from "@/components/home/HeroNews";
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

export default async function HomePage() {
  const [allNews, legalDocs, settings] = await Promise.all([
    getNews(),
    getLegalDocs(),
    getSiteSettings(),
  ]);

  // Ensure featured articles bubble to the top of Hero latest list
  const featuredFirst = [
    ...allNews.filter((a) => a.featured),
    ...allNews.filter((a) => !a.featured),
  ];
  const latestNews = featuredFirst.slice(0, 10);

  const byCat = (key: NewsCategoryKey) => allNews.filter((a) => a.category === key);

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 sm:px-6 sm:py-7">
      <HeroNews articles={latestNews} />

      <BannerStripOne />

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

      <LegalSection docs={legalDocs} />

      <AnttMailboxSection settings={settings} />
    </div>
  );
}
