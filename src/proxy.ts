import type { NextRequest } from "next/server";
import { refrescarSesion } from "@/backend/supabase/proxy";

// Next.js exige este archivo aquí. La lógica vive en el backend.
export async function proxy(request: NextRequest) {
  return refrescarSesion(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
