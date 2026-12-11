import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { slugExists, type SlugSection } from "@/lib/data/slug-exists";

const COOKIE_NAME = "tranhaus_session";
const LOGIN_PATH = "/dashboard/login";
const PUBLIC_PATHS = [LOGIN_PATH, "/dashboard/recuperar"];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

const SLUG_ROUTE = /^\/(propiedades|noticias|zonas|equipo)\/([^/]+)$/;

export async function proxy(request: NextRequest) {
  const slugMatch = SLUG_ROUTE.exec(request.nextUrl.pathname);
  if (slugMatch) {
    let slug: string | null = null;
    try {
      slug = decodeURIComponent(slugMatch[2]);
    } catch {
      // malformed escape sequence: treated as unknown
    }
    if (slug === null || !(await slugExists(slugMatch[1] as SlugSection, slug))) {
      // Unknown route => Next renders app/not-found.tsx with a real 404 status.
      return NextResponse.rewrite(new URL("/__not-found__", request.url));
    }
    return NextResponse.next();
  }

  const hasSessionCookie = request.cookies.has(COOKIE_NAME);
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  if (!hasSessionCookie) {
    const loginUrl = new URL(LOGIN_PATH, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/propiedades/:slug",
    "/noticias/:slug",
    "/zonas/:slug",
    "/equipo/:slug",
  ],
};
