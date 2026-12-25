import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAnttReports, saveAnttReports } from "@/lib/db";
import type { AnttReport } from "@/data/antt";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await getAnttReports();
  return NextResponse.json({ items });
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      code?: string;
      status?: AnttReport["status"];
      officerResponse?: string;
    };
    const code = (body.code || "").trim().toUpperCase();
    if (!code) {
      return NextResponse.json({ error: "Thiếu mã hồ sơ." }, { status: 400 });
    }

    const reports = await getAnttReports();
    const idx = reports.findIndex((r) => r.code.toUpperCase() === code);
    if (idx === -1) {
      return NextResponse.json({ error: "Không tìm thấy hồ sơ phản ánh." }, { status: 404 });
    }

    const now = new Date();
    const formatted = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const prev = reports[idx];
    const nextStatus = body.status || prev.status;
    const nextResponse =
      body.officerResponse !== undefined ? body.officerResponse.trim() : prev.officerResponse;

    const timeline = [...prev.timeline];
    if (nextStatus !== prev.status || (nextResponse && nextResponse !== prev.officerResponse)) {
      timeline.push({
        time: formatted,
        title: `Cập nhật trạng thái: ${nextStatus}`,
        detail:
          nextResponse ||
          `Cán bộ quản trị đã chuyển trạng thái hồ sơ sang "${nextStatus}".`,
        done: true,
      });
    }

    const updated: AnttReport = {
      ...prev,
      status: nextStatus,
      officerResponse: nextResponse,
      updatedAt: formatted,
      timeline,
    };

    reports[idx] = updated;
    await saveAnttReports(reports);
    revalidatePath("/hop-thu-antt-truc-tuyen/tra-cuu");
    return NextResponse.json({ item: updated, items: reports });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật hồ sơ." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const code = (request.nextUrl.searchParams.get("code") || "").trim().toUpperCase();
  if (!code) {
    return NextResponse.json({ error: "Thiếu mã hồ sơ cần xóa." }, { status: 400 });
  }
  const reports = await getAnttReports();
  const next = reports.filter((r) => r.code.toUpperCase() !== code);
  await saveAnttReports(next);
  revalidatePath("/hop-thu-antt-truc-tuyen/tra-cuu");
  return NextResponse.json({ ok: true, items: next });
}
