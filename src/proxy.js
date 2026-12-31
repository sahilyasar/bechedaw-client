import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { dashboardFor } from "@/lib/dashboard";

export async function proxy(request) {
  const path = request.nextUrl.pathname;
  const session = await auth.api.getSession({ headers: request.headers, query: { disableCookieCache: true } });
  const go = (url) => NextResponse.redirect(new URL(url, request.url));

  if (!session) return go("/login");
  const user = session.user;
  if (user.isBanned) return go("/unauthorized");
  const dashboard = dashboardFor(user);
  if (path === "/dashboard") return go(dashboard);

  if (path.startsWith("/dashboard/admin") && user.role !== "admin") return go("/unauthorized");
  if (path.startsWith("/dashboard/seller") && dashboard !== "/dashboard/seller") {
    if (dashboard !== "/dashboard/seller/application" && dashboard !== "/dashboard/user/rejected") return go("/unauthorized");
    if (path !== dashboard) return go(dashboard);
  }
  return NextResponse.next();
}

export const config = { matcher: "/dashboard/:path*" };
