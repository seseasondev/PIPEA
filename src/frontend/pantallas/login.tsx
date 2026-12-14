import { Aviso } from "@/frontend/componentes/ui";
import { FormLogin } from "@/frontend/pantallas/login-formulario";

function Marca({ clara = false }: { clara?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-titulo font-extrabold text-[22px] tracking-[-0.7px] ${clara ? "text-white" : "text-berenjena"}`}>
      <span
        className={`grid place-items-center size-[37px] rounded-boton ${clara ? "bg-white/15" : "bg-magenta text-white shadow-[0_7px_15px_rgba(150,14,83,0.22)]"}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        </svg>
      </span>
      <span>PIPEA</span>
    </div>
  );
}

export function PantallaLogin({ error }: { error?: string }) {
  return (
    <main className="min-h-screen grid lg:grid-cols-[1.05fr_0.95fr] bg-white">
      <section className="relative hidden lg:flex flex-col overflow-hidden bg-berenjena text-white px-[7vw] pt-[42px] pb-9">
        {/* Círculos decorativos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[190px] -top-[220px] size-[540px] rounded-full border border-white/12 shadow-[0_0_0_70px_rgba(255,255,255,0.03),0_0_0_140px_rgba(255,255,255,0.025)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[160px] -bottom-[170px] size-[380px] rounded-full bg-magenta opacity-60"
        />

        <div className="relative z-10">
          <Marca clara />
        </div>

        <div className="relative z-10 my-auto py-12">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[1.6px] text-[#f2b98d]">Comité Coordinador</p>
          <h1 className="max-w-[640px] text-[clamp(2.25rem,3.9vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-2.5px]">
            Sistema de Seguimiento al Programa de Implementación de la Política Estatal Anticorrupción
          </h1>
          <p className="mt-6 max-w-[520px] text-[17px] leading-[1.7] text-[#f5dde8]">
            Consulta tus ejes, prioridades y actividades, carga tus evidencias trimestrales y revisa tu calificación.
          </p>
          <div className="mt-11 flex max-w-[500px] gap-3.5 rounded-panel border border-white/13 bg-white/7 px-[22px] py-[18px] backdrop-blur-md">
            <span aria-hidden="true" className="h-[30px] font-serif text-4xl font-bold leading-none text-[#f2b98d]">“</span>
            <p className="text-sm leading-[1.55] text-[#f5dde8]">
              Sistema Estatal Anticorrupción de Sonora: seguimiento trimestral de las organizaciones del Comité Coordinador.
            </p>
          </div>
        </div>
      </section>

      <section className="relative flex flex-col justify-center px-6 pt-24 pb-6 lg:px-[clamp(36px,7vw,112px)] lg:py-10">
        <div className="absolute top-[30px] left-6 lg:hidden">
          <Marca />
        </div>
        <div className="mx-auto w-full max-w-[440px] space-y-6">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[1.6px] text-magenta">Bienvenida, bienvenido</p>
            <h2 className="text-[30px] lg:text-[35px] font-extrabold tracking-[-1.5px]">Iniciar sesión</h2>
            <p className="mt-2 text-sm text-texto-tenue">Entra con tu correo institucional.</p>
          </div>
          {error === "enlace" && (
            <Aviso tipo="error">El enlace ya no es válido o expiró. Pide uno nuevo.</Aviso>
          )}
          <FormLogin />
          <p className="text-xs text-center text-texto-tenue">
            Las cuentas las crea la administración. Si no tienes acceso, solicítalo a la persona administradora.
          </p>
        </div>
      </section>
    </main>
  );
}
