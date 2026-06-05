import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {

  const ruta = req.nextUrl.pathname;

  if (
    ruta.startsWith("/_next") ||
    ruta.startsWith("/favicon.ico")
  ) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/pedidos/:path*",
    "/trabajadores/:path*",
    "/vendedores/:path*",
    "/inventario/:path*",
    "/login",
  ],
};