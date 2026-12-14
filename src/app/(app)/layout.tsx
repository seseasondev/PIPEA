import { exigirRol } from "@/backend/sesion";
import { MarcoApp } from "@/frontend/componentes/marco-app";

// Todas las rutas dentro de (app) exigen sesión con rol.
export default async function LayoutApp({ children }: { children: React.ReactNode }) {
  const perfil = await exigirRol("admin", "evaluador", "organizacion");
  return <MarcoApp perfil={perfil}>{children}</MarcoApp>;
}
