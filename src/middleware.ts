import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { verifySameOrigin } from "@/lib/security";

function withNoStore(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "no-store, private, max-age=0");
  response.headers.set("Pragma", "no-cache");
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // CSRF check for mutating admin API calls
  if (pathname.startsWith("/api/admin") && !verifySameOrigin(request)) {
    return withNoStore(
      NextResponse.json(
        { error: "Yêu cầu không hợp lệ (CSRF check)." },
        { status: 403 }
      )
    );
  }

  // Allow login page and auth endpoints without cookie
  if (
    pathname === "/admin/login" ||
    pathname === "/api/admin/login" ||
    pathname === "/api/admin/logout"
  ) {
    return withNoStore(NextResponse.next());
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    if (pathname.startsWith("/api/admin")) {
      return withNoStore(
        NextResponse.json(
          { error: "Chưa đăng nhập hoặc phiên đã hết hạn." },
          { status: 401 }
        )
      );
    }
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return withNoStore(NextResponse.redirect(loginUrl));
  }

  return withNoStore(NextResponse.next());
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
