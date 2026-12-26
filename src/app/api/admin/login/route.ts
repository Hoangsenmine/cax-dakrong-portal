import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getAdminCredentials,
  getSessionCookieOptions,
} from "@/lib/auth";
import {
  checkRateLimit,
  clearRateLimit,
  constantTimeEqual,
  getClientIp,
} from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rateKey = `admin_login:${ip}`;
    const limit = checkRateLimit(rateKey, 5, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Quá nhiều lần đăng nhập thất bại. Vui lòng thử lại sau ${limit.retryAfterSec} giây.`,
        },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
      );
    }

    const body = (await request.json()) as { username?: string; password?: string };
    const username = (body.username || "").trim();
    const password = body.password || "";

    const expected = getAdminCredentials();
    const okUser = constantTimeEqual(username, expected.username);
    const okPass = constantTimeEqual(password, expected.password);

    if (!okUser || !okPass) {
      return NextResponse.json(
        { error: "Tên đăng nhập hoặc mật khẩu không chính xác." },
        { status: 401 }
      );
    }

    clearRateLimit(rateKey);
    const token = await createSessionToken(username);
    const response = NextResponse.json({ ok: true, username });
    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json({ error: "Dữ liệu đăng nhập không hợp lệ." }, { status: 400 });
  }
}
