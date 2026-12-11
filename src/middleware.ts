import { NextResponse, type NextRequest } from "next/server";

// Garde légère : la vraie vérification (JWT + base) est faite côté serveur dans chaque page.
export function middleware(req: NextRequest) {
  if (!req.cookies.get("kf_session")) {
    const url = req.nextUrl.clone();
    url.pathname = "/connexion";
    url.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
}
export const config = { matcher: ["/tableau-de-bord/:path*", "/parcours/:slug/lecon/:path*"] };
