import { notFound } from "next/navigation";
import { obtenerPrioridad } from "@/backend/consultas/prioridades";
import { PantallaPrioridad } from "@/frontend/pantallas/ejes/prioridad";

// Ruta: /ejes/1/prioridades/3
export default async function Pagina({ params }: { params: Promise<{ eje: string; prioridad: string }> }) {
  const { eje, prioridad } = await params;
  const numEje = Number(eje);
  const numPrioridad = Number(prioridad);
  if (!Number.isInteger(numEje) || !Number.isInteger(numPrioridad)) notFound();

  const datos = await obtenerPrioridad(numEje, numPrioridad);
  if (!datos) notFound();
  return <PantallaPrioridad {...datos} />;
}
