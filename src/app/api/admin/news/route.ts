import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getNews, saveNews, slugifyVietnamese } from "@/lib/db";
import { sanitizeSafeUrl } from "@/lib/security";
import type { NewsArticle } from "@/data/news";

export const dynamic = "force-dynamic";

function revalidateNews(slug?: string) {
  revalidatePath("/");
  revalidatePath("/tin-tuc");
  if (slug) revalidatePath(`/tin-tuc/${slug}`);
}

export async function GET() {
  const news = await getNews();
  return NextResponse.json({ items: news });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<NewsArticle>;
    const title = (body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Vui lòng nhập tiêu đề bài viết." }, { status: 400 });
    }

    const news = await getNews();
    let slug = (body.slug || "").trim() || slugifyVietnamese(title) || `bai-viet-${Date.now()}`;
    if (news.some((a) => a.slug === slug)) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const now = new Date();
    const defaultDate = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const contentArr = Array.isArray(body.content)
      ? body.content.map((p) => String(p).trim()).filter(Boolean)
      : String(body.content || "")
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean);

    const newItem: NewsArticle = {
      slug,
      title,
      excerpt: (body.excerpt || contentArr[0] || title).trim(),
      content: contentArr.length > 0 ? contentArr : [title],
      category: body.category || "ACTIVITIES",
      date: (body.date || defaultDate).trim(),
      views: typeof body.views === "number" ? body.views : 1,
      author: (body.author || "Ban Biên tập").trim(),
      image: sanitizeSafeUrl(body.image, "/images/real/vneid-1.jpg", true),
      imageSource: (body.imageSource || "").trim() || undefined,
      sourceUrl: body.sourceUrl ? sanitizeSafeUrl(body.sourceUrl, "") || undefined : undefined,
      featured: Boolean(body.featured),
    };

    const updated = newItem.featured
      ? [newItem, ...news.map((a) => ({ ...a, featured: false }))]
      : [newItem, ...news];

    await saveNews(updated);
    revalidateNews(newItem.slug);
    return NextResponse.json({ item: newItem, items: updated }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể tạo bài viết." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<NewsArticle> & { originalSlug?: string };
    const targetSlug = (body.originalSlug || body.slug || "").trim();
    if (!targetSlug) {
      return NextResponse.json({ error: "Thiếu mã bài viết cần sửa." }, { status: 400 });
    }

    const news = await getNews();
    const idx = news.findIndex((a) => a.slug === targetSlug);
    if (idx === -1) {
      return NextResponse.json({ error: "Không tìm thấy bài viết." }, { status: 404 });
    }

    const rawContent: unknown = body.content;
    const contentArr = Array.isArray(rawContent)
      ? rawContent.map((p) => String(p).trim()).filter(Boolean)
      : typeof rawContent === "string"
      ? rawContent
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean)
      : news[idx].content;

    const updatedItem: NewsArticle = {
      ...news[idx],
      title: (body.title ?? news[idx].title).trim(),
      excerpt: (body.excerpt ?? news[idx].excerpt).trim(),
      content: contentArr.length > 0 ? contentArr : news[idx].content,
      category: body.category ?? news[idx].category,
      date: (body.date ?? news[idx].date).trim(),
      author: (body.author ?? news[idx].author).trim(),
      image: sanitizeSafeUrl(body.image ?? news[idx].image, news[idx].image, true),
      imageSource:
        body.imageSource !== undefined
          ? body.imageSource.trim() || undefined
          : news[idx].imageSource,
      sourceUrl:
        body.sourceUrl !== undefined
          ? body.sourceUrl.trim()
            ? sanitizeSafeUrl(body.sourceUrl, "") || undefined
            : undefined
          : news[idx].sourceUrl,
      featured: body.featured ?? news[idx].featured,
      views: typeof body.views === "number" ? body.views : news[idx].views,
    };

    const nextList = news.map((a, i) => {
      if (i === idx) return updatedItem;
      if (updatedItem.featured) return { ...a, featured: false };
      return a;
    });

    // If marked featured, move to top so Hero picks it up immediately
    if (updatedItem.featured && idx > 0) {
      nextList.splice(idx, 1);
      nextList.unshift(updatedItem);
    }

    await saveNews(nextList);
    revalidateNews(updatedItem.slug);
    return NextResponse.json({ item: updatedItem, items: nextList });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật bài viết." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug") || "";
    if (!slug) {
      return NextResponse.json({ error: "Thiếu mã bài viết cần xóa." }, { status: 400 });
    }
    const news = await getNews();
    const nextList = news.filter((a) => a.slug !== slug);
    await saveNews(nextList);
    revalidateNews(slug);
    return NextResponse.json({ ok: true, items: nextList });
  } catch {
    return NextResponse.json({ error: "Không thể xóa bài viết." }, { status: 500 });
  }
}
