import { obtenerAdminPeriodos } from "@/backend/consultas/admin";
import { PantallaAdminPeriodos } from "@/frontend/pantallas/admin/periodos";

// Ruta: /admin/periodos (solo administración)
export default async function Pagina() {
  const datos = await obtenerAdminPeriodos();
  return <PantallaAdminPeriodos {...datos} />;
}
