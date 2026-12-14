import Link from "next/link";
import { Antetitulo, Etiqueta, Migas, Tarjeta, colorEje } from "@/frontend/componentes/ui";
import { PLAZO } from "@/compartido/semaforo";
import type { PrioridadDetalle } from "@/backend/consultas/prioridades";
import type { Perfil } from "@/compartido/roles";

export function PantallaPrioridad({ perfil, prioridad: datos }: { perfil: Perfil; prioridad: PrioridadDetalle }) {
  const esOrg = perfil.rol === "organizacion";
  const actividades = datos.actividades;

  return (
    <div className="space-y-6">
      <div>
        <Migas
          items={[
            { href: "/", texto: "Panel" },
            { href: `/ejes/${datos.eje.numero}`, texto: `Eje ${datos.eje.numero}` },
            { texto: `Prioridad ${datos.numero}` },
          ]}
        />
        <Antetitulo color={colorEje(datos.eje.numero).texto}>
          Eje {datos.eje.numero} · Prioridad {datos.numero}
        </Antetitulo>
        <h1 className="text-2xl font-extrabold tracking-tight mt-1">{datos.nombre}</h1>
        <div className="mt-3"><Etiqueta>{PLAZO[datos.plazo]}</Etiqueta></div>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Actividades y líneas de acción</h2>
        {actividades.map((a) => {
          const propia = a.organizacion.id === perfil.organizacion_id;
          return (
            <Tarjeta key={a.id} className={propia ? "border-primario/40 ring-1 ring-primario-suave" : ""}>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Etiqueta>{a.organizacion.clave}</Etiqueta>
                {propia && <Etiqueta color={{ texto: "var(--primario)", fondo: "var(--primario-suave)" }}>Tu actividad</Etiqueta>}
              </div>
              <p>{a.descripcion}</p>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-texto-suave">Responsable</dt>
                  <dd>{a.organizacion.nombre}</dd>
                </div>
                <div>
                  <dt className="text-texto-suave">Líderes</dt>
                  <dd>{a.lideres ?? "Por definir"}</dd>
                </div>
                {a.responsables && (
                  <div className="sm:col-span-2">
                    <dt className="text-texto-suave">Personas responsables</dt>
                    <dd>{a.responsables}</dd>
                  </div>
                )}
              </dl>
              {(propia || !esOrg) && (
                <Link
                  href={`/ejes/${datos.eje.numero}/prioridades/${datos.numero}/actividades/${a.id}`}
                  className="mt-4 inline-flex h-10 items-center rounded-boton px-4 text-sm font-semibold bg-primario text-primario-texto hover:bg-primario-hover"
                >
                  {propia ? "Cargar evidencias" : "Ver entregas"}
                </Link>
              )}
            </Tarjeta>
          );
        })}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Fuentes de información aceptadas</h2>
        <p className="text-sm text-texto-suave">
          Cada entrega necesita evidencias de al menos 3 fuentes distintas de esta lista. Se recomienda PDF.
        </p>
        <Tarjeta>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {datos.fuentes.map((f) => <li key={f.id}>{f.nombre}</li>)}
          </ul>
        </Tarjeta>
      </section>
    </div>
  );
}
