import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getLegalDocs, saveLegalDocs } from "@/lib/db";
import { LEGAL_DOC_TYPES, type LegalDocument } from "@/data/legalDocs";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await getLegalDocs();
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<LegalDocument>;
    const number = (body.number || "").trim();
    const title = (body.title || "").trim();
    if (!number || !title) {
      return NextResponse.json({ error: "Vui lòng nhập số hiệu và trích yếu." }, { status: 400 });
    }
    const items = await getLegalDocs();
    const type = body.type || "LUAT";
    const typeObj = LEGAL_DOC_TYPES.find((t) => t.key === type);
    const newItem: LegalDocument = {
      id: `${Date.now()}`,
      number,
      type,
      typeLabel: typeObj?.label || "Luật",
      title,
      summary: (body.summary || title).trim(),
      issuer: (body.issuer || "Quốc hội").trim(),
      issuedDate: (body.issuedDate || "").trim(),
      effectiveDate: (body.effectiveDate || "").trim(),
      status: body.status || "Đang có hiệu lực",
      contentPreview:
        Array.isArray(body.contentPreview) && body.contentPreview.length > 0
          ? body.contentPreview
          : [(body.summary || title).trim()],
    };
    const next = [newItem, ...items];
    await saveLegalDocs(next);
    revalidatePath("/");
    revalidatePath("/van-ban-phap-luat");
    return NextResponse.json({ item: newItem, items: next }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể thêm văn bản." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<LegalDocument>;
    const items = await getLegalDocs();
    const idx = items.findIndex((d) => d.id === body.id);
    if (idx === -1) return NextResponse.json({ error: "Không tìm thấy văn bản." }, { status: 404 });
    const type = body.type ?? items[idx].type;
    const typeObj = LEGAL_DOC_TYPES.find((t) => t.key === type);
    items[idx] = {
      ...items[idx],
      ...body,
      type,
      typeLabel: typeObj?.label ?? items[idx].typeLabel,
    };
    await saveLegalDocs(items);
    revalidatePath("/");
    revalidatePath("/van-ban-phap-luat");
    return NextResponse.json({ item: items[idx], items });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật văn bản." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") || "";
  const items = await getLegalDocs();
  const next = items.filter((d) => d.id !== id);
  await saveLegalDocs(next);
  revalidatePath("/");
  revalidatePath("/van-ban-phap-luat");
  return NextResponse.json({ ok: true, items: next });
}
