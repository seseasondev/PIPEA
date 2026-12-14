import "server-only";
import { obtenerPerfil } from "@/backend/sesion";
import { createClient } from "@/backend/supabase/servidor";
import type { EvidenciaVista } from "@/compartido/evidencias";
import { cargaAbierta, trimestreDeFecha, type Periodo, type Reapertura } from "@/compartido/periodos";

type Entrega = {
  id: string;
  periodo_id: string;
  narrativa: string | null;
  estado: "borrador" | "en_revision";
  enviado_en: string | null;
  evidencias: { id: string; fuente_id: string; ruta_archivo: string; nombre_archivo: string; tamano_bytes: number | null; creado_en: string }[];
};

export type ActividadDetalle = {
  id: string;
  descripcion: string;
  lideres: string | null;
  responsables: string | null;
  organizacion: { id: string; clave: string; nombre: string };
  prioridad: { id: string; numero: number; nombre: string; eje: { numero: number }; fuentes: { id: string; orden: number; nombre: string }[] };
};

// Todo lo que necesita la pantalla de una actividad para un trimestre:
// datos de la actividad, trimestres, estado de la carga, entrega y evidencias
// (con enlaces temporales a los PDF). Null si la actividad no existe o no
// pertenece al eje/prioridad de la URL.
export async function obtenerActividad(eje: string, prioridad: string, actividadId: string, periodoElegido?: string) {
  const perfil = await obtenerPerfil();
  const supabase = await createClient();

  const [{ data: act }, { data: periodosData }, { data: reaperturasData }, { data: entregasData }] = await Promise.all([
    supabase
      .from("actividades")
      .select(
        "id, descripcion, lideres, responsables, organizacion:organizaciones(id, clave, nombre), " +
          "prioridad:prioridades!inner(id, numero, nombre, eje:ejes!inner(numero), fuentes(id, orden, nombre))",
      )
      .eq("id", actividadId)
      .maybeSingle(),
    supabase.from("periodos").select("id, anio, trimestre, fecha_limite, abierto").order("anio").order("trimestre"),
    supabase.from("reaperturas").select("periodo_id, organizacion_id, nueva_fecha_limite, justificacion"),
    supabase
      .from("entregas")
      .select("id, periodo_id, narrativa, estado, enviado_en, evidencias(id, fuente_id, ruta_archivo, nombre_archivo, tamano_bytes, creado_en)")
      .eq("actividad_id", actividadId),
  ]);
  if (!act) return null;

  const actividad = act as unknown as ActividadDetalle;
  if (String(actividad.prioridad.eje.numero) !== eje || String(actividad.prioridad.numero) !== prioridad) return null;

  const periodos = (periodosData ?? []) as Periodo[];
  const reaperturas = (reaperturasData ?? []) as Reapertura[];
  const entregas = (entregasData ?? []) as unknown as Entrega[];
  const fuentes = [...actividad.prioridad.fuentes].sort((a, b) => a.orden - b.orden);

  // Periodo a mostrar: el elegido; si no, el último con carga abierta; si no, el trimestre actual.
  const hoy = trimestreDeFecha();
  const abiertos = periodos.filter((x) => cargaAbierta(x, reaperturas, actividad.organizacion.id).abierta);
  const periodo =
    periodos.find((x) => x.id === periodoElegido) ??
    abiertos.at(-1) ??
    periodos.find((x) => x.anio === hoy.anio && x.trimestre === hoy.trimestre) ??
    periodos.at(-1);
  if (!periodo) return null;

  const estadoCarga = cargaAbierta(periodo, reaperturas, actividad.organizacion.id);
  const entrega = entregas.find((x) => x.periodo_id === periodo.id) ?? null;

  // Enlaces firmados (10 min) para ver los PDF; el bucket es privado.
  let evidencias: EvidenciaVista[] = [];
  if (entrega?.evidencias.length) {
    const { data: firmadas } = await supabase.storage
      .from("evidencias")
      .createSignedUrls(entrega.evidencias.map((x) => x.ruta_archivo), 600);
    evidencias = entrega.evidencias.map((x) => ({
      ...x,
      url: firmadas?.find((f) => f.path === x.ruta_archivo)?.signedUrl ?? null,
    }));
  }

  return {
    actividad,
    fuentes,
    periodos,
    periodo,
    estadoCarga,
    entrega,
    evidencias,
    esPropia: perfil.rol === "organizacion" && actividad.organizacion.id === perfil.organizacion_id,
    esStaff: perfil.rol === "admin" || perfil.rol === "evaluador",
  };
}

export type DatosActividad = NonNullable<Awaited<ReturnType<typeof obtenerActividad>>>;
