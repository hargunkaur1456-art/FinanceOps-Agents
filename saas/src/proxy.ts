import { NextResponse, type NextRequest } from "next/server";
import { DEMO_MESSAGE, isDemo } from "./lib/demo";

// View-only demo guard (lib/demo.ts). Off outside demo mode. In demo mode: sign-in, sign-up and onboarding go
// straight to the dashboard (every visitor is the demo owner), and any request that would change something (not GET
// or HEAD) on the API or the Money proxy is refused, so the public showcase never changes and never spends money.
export function proxy(req: NextRequest) {
  if (!isDemo()) return NextResponse.next();
  const { pathname } = req.nextUrl;
  if (/^\/(login|signup|onboarding)(\/|$)/.test(pathname)) return NextResponse.redirect(new URL("/dashboard", req.url));
  if (req.method !== "GET" && req.method !== "HEAD") return NextResponse.json({ error: DEMO_MESSAGE, detail: DEMO_MESSAGE }, { status: 403 });
  return NextResponse.next();
}

export const config = { matcher: ["/api/:path*", "/finance/:path*", "/login", "/signup", "/onboarding/:path*"] };
