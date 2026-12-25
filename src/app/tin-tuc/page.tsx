import { Suspense } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewsListClient } from "@/components/pages/NewsListClient";
import { getNews } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await getNews();
  return (
    <>
      <Breadcrumb items={[{ label: "Tin tức" }]} />
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1400px] px-4 py-12 text-center text-sm text-[#6b7280]">
            Đang tải danh sách tin tức...
          </div>
        }
      >
        <NewsListClient articles={articles} />
      </Suspense>
    </>
  );
}
