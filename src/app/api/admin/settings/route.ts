import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getSiteSettings, saveSiteSettings, type SiteSettings } from "@/lib/db";
import { sanitizeSafeUrl } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const current = await getSiteSettings();
    const rawAddresses = Array.isArray(body.addresses) ? body.addresses : current.addresses;
    const updated: SiteSettings = {
      ...current,
      ...body,
      facebookUrl: sanitizeSafeUrl(body.facebookUrl ?? current.facebookUrl, current.facebookUrl),
      zaloUrl: sanitizeSafeUrl(body.zaloUrl ?? current.zaloUrl, current.zaloUrl),
      dvcQuocGiaUrl: sanitizeSafeUrl(body.dvcQuocGiaUrl ?? current.dvcQuocGiaUrl, current.dvcQuocGiaUrl),
      dvcBoCongAnUrl: sanitizeSafeUrl(body.dvcBoCongAnUrl ?? current.dvcBoCongAnUrl, current.dvcBoCongAnUrl),
      logoPath: sanitizeSafeUrl(body.logoPath ?? current.logoPath, current.logoPath, true),
      addresses: rawAddresses.map((a) => ({
        ...a,
        mapUrl: sanitizeSafeUrl(a.mapUrl, "https://maps.google.com"),
      })),
    };
    await saveSiteSettings(updated);
    revalidatePath("/", "layout");
    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json({ error: "Không thể lưu cấu hình đơn vị." }, { status: 500 });
  }
}
