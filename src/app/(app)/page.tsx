import { obtenerPanel } from "@/backend/consultas/panel";
import { PantallaPanel } from "@/frontend/pantallas/panel";

// Ruta: /
export default async function Pagina() {
  const datos = await obtenerPanel();
  return <PantallaPanel {...datos} />;
}
