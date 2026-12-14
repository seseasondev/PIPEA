import Link from "next/link";
import { Antetitulo, Etiqueta, Migas, Tarjeta, colorEje } from "@/frontend/componentes/ui";
import { formatoFecha, nombrePeriodo } from "@/compartido/periodos";
import type { DatosActividad } from "@/backend/consultas/actividades";
import { ModuloCarga } from "./modulo-carga";

type Props = DatosActividad & { eje: string; prioridad: string };

export function PantallaActividad({
  eje: e,
  prioridad: p,
  actividad,
  fuentes,
  periodos,
  periodo,
  estadoCarga,
  entrega,
  evidencias,
  esPropia,
  esStaff,
}: Props) {
  const base = `/ejes/${e}/prioridades/${p}/actividades/${actividad.id}`;
  const color = colorEje(actividad.prioridad.eje.numero);

  return (
    <div className="space-y-6">
      <div>
        <Migas
          items={[
            { href: "/", texto: "Panel" },
            { href: `/ejes/${e}`, texto: `Eje ${e}` },
            { href: `/ejes/${e}/prioridades/${p}`, texto: `Prioridad ${p}` },
            { texto: "Actividad" },
          ]}
        />
        <Antetitulo color={color.texto}>
          Eje {e} · Prioridad {p} · {actividad.organizacion.clave}
        </Antetitulo>
        <h1 className="text-2xl font-extrabold tracking-tight mt-1">{actividad.descripcion}</h1>
        <dl className="mt-3 grid gap-2 sm:grid-cols-3 text-sm">
          <div><dt className="text-texto-suave">Organización</dt><dd>{actividad.organizacion.nombre}</dd></div>
          <div><dt className="text-texto-suave">Líderes</dt><dd>{actividad.lideres ?? "Por definir"}</dd></div>
          <div><dt className="text-texto-suave">Personas responsables</dt><dd>{actividad.responsables ?? "Por definir"}</dd></div>
        </dl>
      </div>

      <nav aria-label="Trimestre" className="flex flex-wrap gap-2">
        {periodos.map((x) => (
          <Link
            key={x.id}
            href={`${base}?periodo=${x.id}`}
            className={`text-sm rounded-pastilla px-3 py-1.5 border ${
              x.id === periodo.id ? "bg-primario text-primario-texto border-primario" : "bg-superficie border-borde hover:border-primario"
            }`}
          >
            T{x.trimestre} {x.anio}
          </Link>
        ))}
      </nav>

      <Tarjeta className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold">{nombrePeriodo(periodo)}</h2>
          <Etiqueta color={estadoCarga.abierta ? { texto: "var(--verde)", fondo: "#e8f5ee" } : undefined}>
            {estadoCarga.abierta ? "Carga abierta" : "Carga cerrada"}
          </Etiqueta>
          {entrega && (
            <Etiqueta color={entrega.estado === "en_revision" ? { texto: "var(--primario)", fondo: "var(--primario-suave)" } : undefined}>
              {entrega.estado === "en_revision" ? "En revisión" : "Borrador"}
            </Etiqueta>
          )}
        </div>
        {estadoCarga.abierta && estadoCarga.limite && (
          <p className="text-sm text-texto-suave">Fecha límite: {formatoFecha(estadoCarga.limite)}</p>
        )}
        {estadoCarga.reapertura && (
          <p className="text-sm text-texto-suave">Reabierto: {estadoCarga.reapertura.justificacion}</p>
        )}
        {entrega?.enviado_en && (
          <p className="text-sm text-texto-suave">Enviado el {formatoFecha(entrega.enviado_en)}</p>
        )}
      </Tarjeta>

      {esPropia || esStaff ? (
        <ModuloCarga
          editable={esPropia && estadoCarga.abierta}
          actividadId={actividad.id}
          organizacionId={actividad.organizacion.id}
          periodoId={periodo.id}
          entrega={entrega ? { id: entrega.id, narrativa: entrega.narrativa, estado: entrega.estado } : null}
          evidencias={evidencias}
          fuentes={fuentes}
        />
      ) : (
        <Tarjeta>
          <p className="text-sm text-texto-suave">Esta actividad es de otra organización; solo ella puede ver y cargar sus evidencias.</p>
        </Tarjeta>
      )}
    </div>
  );
}
