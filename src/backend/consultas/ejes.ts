import "server-only";
import { obtenerPerfil } from "@/backend/sesion";
import { createClient } from "@/backend/supabase/servidor";

export type PrioridadResumen = {
  id: string;
  numero: number;
  nombre: string;
  plazo: string;
  actividades: { id: string; organizacion: { id: string; clave: string } }[];
};

export type EjeDetalle = { id: string; numero: number; nombre: string; prioridades: PrioridadResumen[] };

// Un eje con sus prioridades y qué organizaciones tienen actividades en cada una.
// Devuelve null si el eje no existe.
export async function obtenerEje(numero: number) {
  const perfil = await obtenerPerfil();
  const supabase = await createClient();
  const { data: eje } = await supabase
    .from("ejes")
    .select("id, numero, nombre, prioridades(id, numero, nombre, plazo, actividades(id, organizacion:organizaciones(id, clave)))")
    .eq("numero", numero)
    .order("numero", { referencedTable: "prioridades" })
    .maybeSingle();
  if (!eje) return null;
  return { perfil, eje: eje as unknown as EjeDetalle };
}
