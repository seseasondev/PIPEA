import { obtenerAdminUsuarios } from "@/backend/consultas/admin";
import { PantallaAdminUsuarios } from "@/frontend/pantallas/admin/usuarios";

// Ruta: /admin/usuarios (solo administración)
export default async function Pagina() {
  const datos = await obtenerAdminUsuarios();
  return <PantallaAdminUsuarios {...datos} />;
}
