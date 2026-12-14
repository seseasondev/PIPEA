import "server-only";
import { exigirRol } from "@/backend/sesion";
import { createClient } from "@/backend/supabase/servidor";
import type { Rol } from "@/compartido/roles";

export type PeriodoAdmin = { id: string; anio: number; trimestre: number; abierto: boolean; fecha_limite: string | null };
export type OrganizacionOpcion = { id: string; clave: string; nombre: string };
export type ReaperturaRegistro = {
  id: string;
  justificacion: string;
  autorizado_por: string;
  nueva_fecha_limite: string;
  creado_en: string;
  periodo: { anio: number; trimestre: number };
  organizacion: { clave: string };
};
export type UsuarioFila = {
  id: string;
  correo: string;
  nombre: string | null;
  rol: Rol | null;
  activo: boolean;
  organizacion_id: string | null;
  organizacion: { clave: string } | null;
};

// Pantalla /admin/periodos: trimestres, organizaciones y reaperturas registradas.
export async function obtenerAdminPeriodos() {
  await exigirRol("admin");
  const supabase = await createClient();
  const [{ data: periodos }, { data: orgs }, { data: reaperturas }] = await Promise.all([
    supabase.from("periodos").select("id, anio, trimestre, abierto, fecha_limite").order("anio").order("trimestre"),
    supabase.from("organizaciones").select("id, clave, nombre").order("clave"),
    supabase
      .from("reaperturas")
      .select("id, justificacion, autorizado_por, nueva_fecha_limite, creado_en, periodo:periodos(anio, trimestre), organizacion:organizaciones(clave)")
      .order("creado_en", { ascending: false }),
  ]);
  return {
    periodos: (periodos ?? []) as PeriodoAdmin[],
    organizaciones: (orgs ?? []) as OrganizacionOpcion[],
    reaperturas: (reaperturas ?? []) as unknown as ReaperturaRegistro[],
  };
}

// Pantalla /admin/usuarios: cuentas y organizaciones.
export async function obtenerAdminUsuarios() {
  const yo = await exigirRol("admin");
  const supabase = await createClient();
  const [{ data: perfiles }, { data: orgs }] = await Promise.all([
    supabase
      .from("perfiles")
      .select("id, correo, nombre, rol, activo, organizacion_id, organizacion:organizaciones(clave)")
      .order("rol")
      .order("correo"),
    supabase.from("organizaciones").select("id, clave, nombre").order("clave"),
  ]);
  return {
    yo,
    usuarios: (perfiles ?? []) as unknown as UsuarioFila[],
    organizaciones: (orgs ?? []) as OrganizacionOpcion[],
  };
}
