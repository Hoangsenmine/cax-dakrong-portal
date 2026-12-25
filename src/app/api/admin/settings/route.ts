import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getSiteSettings, saveSiteSettings, type SiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const current = await getSiteSettings();
    const updated: SiteSettings = {
      ...current,
      ...body,
      addresses: Array.isArray(body.addresses) ? body.addresses : current.addresses,
    };
    await saveSiteSettings(updated);
    revalidatePath("/", "layout");
    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json({ error: "Không thể lưu cấu hình đơn vị." }, { status: 500 });
  }
}
