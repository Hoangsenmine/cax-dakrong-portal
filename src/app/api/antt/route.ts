import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAnttReports, saveAnttReports } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/security";
import {
  ANTT_CATEGORIES,
  generateTrackingCode,
  normalizeCitizenText,
  type AnttReport,
} from "@/data/antt";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const code = (request.nextUrl.searchParams.get("code") || "").trim().toUpperCase();
  if (!code || code.length !== 6 || !/^[A-Z0-9]{6}$/.test(code)) {
    return NextResponse.json({ error: "Mã tra cứu phải gồm đúng 6 ký tự chữ/số." }, { status: 400 });
  }
  const reports = await getAnttReports();
  const found = reports.find((r) => r.code.toUpperCase() === code);
  if (!found) {
    return NextResponse.json({ error: "Không tìm thấy hồ sơ." }, { status: 404 });
  }
  // Mask sensitive contact info on public lookup
  const publicView: AnttReport = {
    ...found,
    fullName: found.anonymous ? undefined : "Công dân (đã bảo mật)",
    phone: undefined,
  };
  return NextResponse.json({ report: publicView });
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`antt_submit:${ip}`, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Bạn đã gửi phản ánh quá nhanh. Vui lòng thử lại sau ${limit.retryAfterSec} giây.`,
        },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
      );
    }

    const body = (await request.json()) as {
      website?: string; // invisible honeypot field
      anonymous?: boolean;
      fullName?: string;
      phone?: string;
      address?: string;
      categoryKey?: string;
      rawContent?: string;
      urgent?: boolean;
      attachments?: string[];
      locationLabel?: string;
    };

    // Silently reject bots filling hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ error: "Yêu cầu không hợp lệ." }, { status: 400 });
    }

    const rawContent = (body.rawContent || "").trim();
    if (rawContent.length < 10) {
      return NextResponse.json(
        { error: "Nội dung phản ánh phải tối thiểu 10 ký tự." },
        { status: 400 }
      );
    }
    if (rawContent.length > 2000) {
      return NextResponse.json(
        { error: "Nội dung phản ánh tối đa 2000 ký tự." },
        { status: 400 }
      );
    }

    const cat =
      ANTT_CATEGORIES.find((c) => c.key === body.categoryKey) ?? ANTT_CATEGORIES[0];

    const reports = await getAnttReports();
    let code = generateTrackingCode();
    while (reports.some((r) => r.code === code)) {
      code = generateTrackingCode();
    }

    const now = new Date();
    const formatted = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const anonymous = Boolean(body.anonymous);
    const newReport: AnttReport = {
      code,
      createdAt: formatted,
      updatedAt: formatted,
      anonymous,
      fullName: anonymous ? undefined : (body.fullName || "").trim().slice(0, 100),
      phone: anonymous ? undefined : (body.phone || "").trim().slice(0, 30),
      address: anonymous ? undefined : (body.address || "").trim().slice(0, 200),
      categoryKey: cat.key,
      categoryLabel: cat.label,
      rawContent,
      normalizedContent: normalizeCitizenText(rawContent, cat.label),
      urgent: Boolean(body.urgent),
      attachments: Array.isArray(body.attachments)
        ? body.attachments.map((f) => String(f).slice(0, 120)).slice(0, 10)
        : [],
      locationLabel:
        (body.locationLabel || "").trim().slice(0, 180) ||
        (anonymous ? "Gửi ẩn danh" : (body.address || "").trim().slice(0, 180) || "Xã Đakrông"),
      status: "Đã tiếp nhận",
      timeline: [
        {
          time: formatted,
          title: body.urgent
            ? "Đã tiếp nhận tin báo KHẨN CẤP"
            : anonymous
            ? "Đã tiếp nhận phản ánh ẩn danh"
            : "Đã tiếp nhận phản ánh điện tử",
          detail: `Hệ thống cấp mã biên nhận ${code} và chuyển Tổ trực ban Công an xã.`,
          done: true,
        },
        {
          time: "Đang chờ phân công",
          title: "Cán bộ phụ trách xác minh",
          detail: "Đơn vị sẽ kiểm tra và cập nhật kết quả tại trang Tra cứu.",
          done: false,
        },
      ],
    };

    await saveAnttReports([newReport, ...reports]);
    revalidatePath("/hop-thu-antt-truc-tuyen/tra-cuu");
    return NextResponse.json({ report: newReport }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Không thể gửi phản ánh." }, { status: 500 });
  }
}
