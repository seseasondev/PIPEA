import { Migas, Tarjeta } from "@/frontend/componentes/ui";
import { formatoFecha } from "@/compartido/periodos";
import type { OrganizacionOpcion, PeriodoAdmin, ReaperturaRegistro } from "@/backend/consultas/admin";
import { FilaPeriodo, FormReapertura } from "./periodos-formularios";

type Props = { periodos: PeriodoAdmin[]; organizaciones: OrganizacionOpcion[]; reaperturas: ReaperturaRegistro[] };

export function PantallaAdminPeriodos({ periodos, organizaciones: orgs, reaperturas }: Props) {

  return (
    <div className="space-y-6">
      <Migas items={[{ href: "/", texto: "Panel" }, { texto: "Trimestres" }]} />
      <h1 className="text-2xl font-extrabold tracking-tight">Trimestres y fechas límite</h1>

      <Tarjeta>
        <h2 className="font-semibold">Carga por trimestre</h2>
        <p className="text-sm text-texto-suave">
          Con la carga abierta, las organizaciones pueden subir evidencias hasta la fecha límite. Después se cierra sola.
        </p>
        <div className="divide-y divide-divisor">
          {periodos.map((p) => <FilaPeriodo key={p.id} periodo={p} />)}
        </div>
      </Tarjeta>

      <Tarjeta className="space-y-4">
        <div>
          <h2 className="font-semibold">Reabrir carga a una organización</h2>
          <p className="text-sm text-texto-suave">
            Después de la fecha límite, la reapertura la autorizan los evaluadores. Aquí se registra quién autorizó y por qué.
          </p>
        </div>
        <FormReapertura periodos={periodos} organizaciones={orgs} />
      </Tarjeta>

      {reaperturas.length > 0 && (
        <Tarjeta className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-borde">
                <th className="p-3">Trimestre</th>
                <th className="p-3">Organización</th>
                <th className="p-3">Hasta</th>
                <th className="p-3">Autorizó</th>
                <th className="p-3">Justificación</th>
              </tr>
            </thead>
            <tbody>
              {reaperturas.map((r) => {
                const per = r.periodo;
                const org = r.organizacion;
                return (
                  <tr key={r.id} className="border-b border-borde last:border-0 align-top">
                    <td className="p-3">T{per.trimestre} · {per.anio}</td>
                    <td className="p-3">{org.clave}</td>
                    <td className="p-3">{formatoFecha(r.nueva_fecha_limite)}</td>
                    <td className="p-3">{r.autorizado_por}</td>
                    <td className="p-3">{r.justificacion}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Tarjeta>
      )}
    </div>
  );
}
