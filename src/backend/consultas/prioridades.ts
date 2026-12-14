import "server-only";
import { obtenerPerfil } from "@/backend/sesion";
import { createClient } from "@/backend/supabase/servidor";

export type ActividadResumen = {
  id: string;
  orden: number;
  descripcion: string;
  lideres: string | null;
  responsables: string | null;
  organizacion: { id: string; clave: string; nombre: string };
};

export type PrioridadDetalle = {
  numero: number;
  nombre: string;
  plazo: string;
  eje: { numero: number; nombre: string };
  fuentes: { id: string; orden: number; nombre: string }[];
  actividades: ActividadResumen[];
};

// Una prioridad con sus fuentes de información y actividades.
// La organización ve primero sus propias actividades. Null si no existe.
export async function obtenerPrioridad(numEje: number, numPrioridad: number) {
  const perfil = await obtenerPerfil();
  const supabase = await createClient();

  const { data } = await supabase
    .from("prioridades")
    .select(
      "id, numero, nombre, plazo, eje:ejes!inner(numero, nombre), " +
        "fuentes(id, orden, nombre), " +
        "actividades(id, orden, descripcion, lideres, responsables, organizacion:organizaciones(id, clave, nombre))",
    )
    .eq("eje.numero", numEje)
    .eq("numero", numPrioridad)
    .order("orden", { referencedTable: "fuentes" })
    .order("orden", { referencedTable: "actividades" })
    .maybeSingle();
  if (!data) return null;

  const prioridad = data as unknown as PrioridadDetalle;
  const actividades = [...prioridad.actividades].sort((a, b) => {
    const pa = a.organizacion.id === perfil.organizacion_id ? 0 : 1;
    const pb = b.organizacion.id === perfil.organizacion_id ? 0 : 1;
    return pa - pb || a.orden - b.orden;
  });

  return { perfil, prioridad: { ...prioridad, actividades } };
}
