import "server-only";
import { obtenerPerfil } from "@/backend/sesion";
import { createClient } from "@/backend/supabase/servidor";
import { trimestreDeFecha, type Periodo } from "@/compartido/periodos";

export type EjeConConteo = {
  id: string;
  numero: number;
  nombre: string;
  prioridades: { id: string; actividades: { id: string; organizacion_id: string }[] }[];
};

export type Calificacion = { organizacion_id: string; periodo_id: string; nota: number };
export type Organizacion = { id: string; clave: string; nombre: string };

// Datos del panel general: ejes con conteos, trimestres del año y calificaciones.
export async function obtenerPanel() {
  const perfil = await obtenerPerfil();
  const supabase = await createClient();
  const hoy = trimestreDeFecha();

  const [{ data: ejes }, { data: periodos }, { data: califs }, { data: orgs }] = await Promise.all([
    supabase
      .from("ejes")
      .select("id, numero, nombre, prioridades(id, actividades(id, organizacion_id))")
      .order("numero"),
    supabase.from("periodos").select("id, anio, trimestre, fecha_limite, abierto").eq("anio", hoy.anio).order("trimestre"),
    supabase.from("calificaciones").select("organizacion_id, periodo_id, nota"),
    supabase.from("organizaciones").select("id, clave, nombre").order("clave"),
  ]);

  return {
    perfil,
    hoy,
    ejes: (ejes ?? []) as EjeConConteo[],
    periodos: (periodos ?? []) as Periodo[],
    calificaciones: (califs ?? []) as Calificacion[],
    organizaciones: (orgs ?? []) as Organizacion[],
  };
}
