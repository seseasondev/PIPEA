import { notFound } from "next/navigation";
import { obtenerEje } from "@/backend/consultas/ejes";
import { PantallaEje } from "@/frontend/pantallas/ejes/eje";

// Ruta: /ejes/1
export default async function Pagina({ params }: { params: Promise<{ eje: string }> }) {
  const numero = Number((await params).eje);
  if (!Number.isInteger(numero)) notFound();

  const datos = await obtenerEje(numero);
  if (!datos) notFound();
  return <PantallaEje {...datos} />;
}
