import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getContests, saveContests, slugifyVietnamese } from "@/lib/db";
import { sanitizeSafeUrl } from "@/lib/security";
import type { ContestItem } from "@/data/contests";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await getContests();
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContestItem>;
    const title = (body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Vui lòng nhập tên cuộc thi." }, { status: 400 });
    }
    const items = await getContests();
    const newItem: ContestItem = {
      id: slugifyVietnamese(title) || `cuoc-thi-${Date.now()}`,
      title,
      image: sanitizeSafeUrl(body.image, "/images/banners/cuoc-thi-phap-luat.jpg", true),
      imageSource: (body.imageSource || "").trim() || undefined,
      period: (body.period || "Đang cập nhật").trim(),
      status: body.status || "Đang diễn ra",
      organizer: (body.organizer || "Công an xã Đakrông").trim(),
      description: (body.description || title).trim(),
      rules:
        Array.isArray(body.rules) && body.rules.length > 0
          ? body.rules
          : ["Đối tượng dự thi: Toàn thể công dân trên địa bàn."],
      joinUrl: sanitizeSafeUrl(body.joinUrl, "https://dichvucong.gov.vn"),
    };
    const next = [newItem, ...items];
    await saveContests(next);
    revalidatePath("/cuoc-thi");
    return NextResponse.json({ item: newItem, items: next }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể thêm cuộc thi." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContestItem>;
    const items = await getContests();
    const idx = items.findIndex((c) => c.id === body.id);
    if (idx === -1) return NextResponse.json({ error: "Không tìm thấy cuộc thi." }, { status: 404 });
    items[idx] = { ...items[idx], ...body };
    await saveContests(items);
    revalidatePath("/cuoc-thi");
    return NextResponse.json({ item: items[idx], items });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật cuộc thi." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") || "";
  const items = await getContests();
  const next = items.filter((c) => c.id !== id);
  await saveContests(next);
  revalidatePath("/cuoc-thi");
  return NextResponse.json({ ok: true, items: next });
}
