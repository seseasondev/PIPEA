import { Antetitulo, Etiqueta, Migas, Tarjeta, TarjetaEnlace, colorEje } from "@/frontend/componentes/ui";
import { PLAZO } from "@/compartido/semaforo";
import type { EjeDetalle } from "@/backend/consultas/ejes";
import type { Perfil } from "@/compartido/roles";

export function PantallaEje({ perfil, eje }: { perfil: Perfil; eje: EjeDetalle }) {
  const esOrg = perfil.rol === "organizacion";
  const prioridades = eje.prioridades;

  return (
    <div>
      <Migas items={[{ href: "/", texto: "Panel" }, { texto: `Eje ${eje.numero}` }]} />
      <Antetitulo color={colorEje(eje.numero).texto}>Eje {eje.numero}</Antetitulo>
      <h1 className="text-[28px] font-extrabold tracking-tight mb-6">{eje.nombre}</h1>

      {prioridades.length === 0 ? (
        <Tarjeta><p className="text-texto-suave">Este eje todavía no tiene prioridades cargadas.</p></Tarjeta>
      ) : (
        <ol className="space-y-3">
          {prioridades.map((p) => {
            const propias = p.actividades.filter((a) => a.organizacion.id === perfil.organizacion_id).length;
            const claves = [...new Set(p.actividades.map((a) => a.organizacion.clave))];
            return (
              <li key={p.id}>
                <TarjetaEnlace
                  href={`/ejes/${eje.numero}/prioridades/${p.numero}`}
                  className={esOrg && !propias ? "opacity-70" : ""}
                >
                    <p className="text-xs text-texto-suave">Prioridad {p.numero} · {PLAZO[p.plazo]}</p>
                    <p className="font-semibold mt-1">{p.nombre}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {esOrg ? (
                        <Etiqueta color={propias ? colorEje(eje.numero) : undefined}>{propias ? `${propias} actividades tuyas` : "Sin actividades tuyas"}</Etiqueta>
                      ) : (
                        <Etiqueta>{p.actividades.length} actividades</Etiqueta>
                      )}
                      {claves.map((c) => <Etiqueta key={c}>{c}</Etiqueta>)}
                    </div>
                </TarjetaEnlace>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
