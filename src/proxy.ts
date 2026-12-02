import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// blog.mdk0.tech serves the blog at its root: / is the post list and /<slug> a post.
// Those are the /blog and /blog/<slug> routes underneath, so the proxy rewrites to them.
// /keystatic (the editor and its GitHub login) and /api are left alone by the matcher.
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  if (!host.startsWith("blog.")) return NextResponse.next();

  const url = request.nextUrl.clone();
  const { pathname } = url;

  // Easy-to-guess entry points for the editor.
  if (pathname === "/login" || pathname === "/admin") {
    url.pathname = "/keystatic";
    return NextResponse.redirect(url);
  }

  // One address per page: /blog/<slug> is the same post as /<slug>.
  if (pathname === "/blog" || pathname.startsWith("/blog/")) {
    url.pathname = pathname.slice("/blog".length) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = pathname === "/" ? "/blog" : `/blog${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip the editor, its API, Next internals and anything that is a file (images, icons).
  matcher: ["/((?!api|keystatic|_next|.*\\..*).*)"],
};
