import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getOfficersData, saveOfficersData } from "@/lib/db";
import type { Officer } from "@/data/officers";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getOfficersData();
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<Officer>;
    const fullName = (body.fullName || "").trim();
    if (!fullName) {
      return NextResponse.json({ error: "Vui lòng nhập họ tên cán bộ." }, { status: 400 });
    }
    const data = await getOfficersData();
    const maxId = data.officers.reduce((m, o) => Math.max(m, o.id), 0);
    const area = (body.area || data.hamlets[0] || "Ban Chỉ huy").trim();
    const newOfficer: Officer = {
      id: maxId + 1,
      fullName,
      rank: (body.rank || "Thượng úy").trim(),
      position: (body.position || "Cảnh sát khu vực").trim(),
      division: (body.division || "Tổ Cảnh sát khu vực").trim(),
      phone: (body.phone || "").trim(),
      area,
      note: (body.note || "").trim(),
    };
    const hamlets = data.hamlets.includes(area) ? data.hamlets : [...data.hamlets, area];
    const next = { hamlets, officers: [...data.officers, newOfficer] };
    await saveOfficersData(next);
    revalidatePath("/danh-sach-can-bo");
    return NextResponse.json({ item: newOfficer, ...next }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể thêm cán bộ." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<Officer> & { hamlets?: string[] };
    const data = await getOfficersData();

    if (Array.isArray(body.hamlets)) {
      const cleanHamlets = body.hamlets.map((h) => h.trim()).filter(Boolean);
      const next = { ...data, hamlets: cleanHamlets };
      await saveOfficersData(next);
      revalidatePath("/danh-sach-can-bo");
      return NextResponse.json(next);
    }

    const idx = data.officers.findIndex((o) => o.id === body.id);
    if (idx === -1) return NextResponse.json({ error: "Không tìm thấy cán bộ." }, { status: 404 });
    const updated = { ...data.officers[idx], ...body } as Officer;
    data.officers[idx] = updated;
    if (updated.area && !data.hamlets.includes(updated.area)) {
      data.hamlets = [...data.hamlets, updated.area];
    }
    await saveOfficersData(data);
    revalidatePath("/danh-sach-can-bo");
    return NextResponse.json({ item: updated, ...data });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật danh sách cán bộ." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const id = Number(request.nextUrl.searchParams.get("id") || "0");
  const data = await getOfficersData();
  const next = { ...data, officers: data.officers.filter((o) => o.id !== id) };
  await saveOfficersData(next);
  revalidatePath("/danh-sach-can-bo");
  return NextResponse.json({ ok: true, ...next });
}
