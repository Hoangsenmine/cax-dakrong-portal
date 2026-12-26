import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getProcedures, saveProcedures, slugifyVietnamese } from "@/lib/db";
import { sanitizeSafeUrl } from "@/lib/security";
import { PROCEDURE_DOMAINS, type ProcedureItem } from "@/data/procedures";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await getProcedures();
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ProcedureItem>;
    const title = (body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Vui lòng nhập tên thủ tục." }, { status: 400 });
    }
    const items = await getProcedures();
    let slug = (body.slug || "").trim() || slugifyVietnamese(title) || `tthc-${Date.now()}`;
    if (items.some((p) => p.slug === slug)) slug = `${slug}-${Date.now().toString().slice(-4)}`;
    const domain = body.domain || "CU_TRU";
    const domainObj = PROCEDURE_DOMAINS.find((d) => d.key === domain);

    const newItem: ProcedureItem = {
      slug,
      code: (body.code || `1.00${Math.floor(1000 + Math.random() * 8999)}`).trim(),
      domain,
      domainLabel: domainObj?.label || "Quản lý cư trú",
      title,
      duration: (body.duration || "05 ngày làm việc").trim(),
      fee: (body.fee || "Theo quy định hiện hành").trim(),
      agency: (body.agency || "Công an xã Đakrông").trim(),
      onlineUrl: sanitizeSafeUrl(body.onlineUrl, "https://dichvucong.bocongan.gov.vn"),
      summary: (body.summary || title).trim(),
      steps:
        Array.isArray(body.steps) && body.steps.length > 0
          ? body.steps
          : [{ title: "Bước 1: Chuẩn bị và nộp hồ sơ", detail: "Liên hệ trực ban hoặc nộp qua VNeID / Cổng DVC." }],
      documents:
        Array.isArray(body.documents) && body.documents.length > 0
          ? body.documents
          : ["Tờ khai theo mẫu quy định và giấy tờ tùy thân."],
      notes: Array.isArray(body.notes) ? body.notes : [],
    };
    const next = [newItem, ...items];
    await saveProcedures(next);
    revalidatePath("/thu-tuc-hanh-chinh");
    return NextResponse.json({ item: newItem, items: next }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể thêm thủ tục." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ProcedureItem>;
    const slug = (body.slug || "").trim();
    const items = await getProcedures();
    const idx = items.findIndex((p) => p.slug === slug);
    if (idx === -1) return NextResponse.json({ error: "Không tìm thấy thủ tục." }, { status: 404 });
    const domain = body.domain ?? items[idx].domain;
    const domainObj = PROCEDURE_DOMAINS.find((d) => d.key === domain);
    items[idx] = {
      ...items[idx],
      ...body,
      domain,
      domainLabel: domainObj?.label ?? items[idx].domainLabel,
      onlineUrl: sanitizeSafeUrl(body.onlineUrl ?? items[idx].onlineUrl, items[idx].onlineUrl),
    };
    await saveProcedures(items);
    revalidatePath("/thu-tuc-hanh-chinh");
    revalidatePath(`/thu-tuc-hanh-chinh/${slug}`);
    return NextResponse.json({ item: items[idx], items });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật thủ tục." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") || "";
  const items = await getProcedures();
  const next = items.filter((p) => p.slug !== slug);
  await saveProcedures(next);
  revalidatePath("/thu-tuc-hanh-chinh");
  return NextResponse.json({ ok: true, items: next });
}
