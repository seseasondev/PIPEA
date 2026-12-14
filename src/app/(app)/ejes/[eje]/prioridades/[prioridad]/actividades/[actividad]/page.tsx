import { notFound } from "next/navigation";
import { obtenerActividad } from "@/backend/consultas/actividades";
import { PantallaActividad } from "@/frontend/pantallas/ejes/actividad";

// Ruta: /ejes/1/prioridades/3/actividades/<id>?periodo=<id>
export default async function Pagina({
  params,
  searchParams,
}: {
  params: Promise<{ eje: string; prioridad: string; actividad: string }>;
  searchParams: Promise<{ periodo?: string }>;
}) {
  const { eje, prioridad, actividad } = await params;
  const { periodo } = await searchParams;
  if (!/^[0-9a-f-]{36}$/.test(actividad)) notFound();

  const datos = await obtenerActividad(eje, prioridad, actividad, periodo);
  if (!datos) notFound();
  return <PantallaActividad eje={eje} prioridad={prioridad} {...datos} />;
}
