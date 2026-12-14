import { PantallaConfirmarEnlace, type ParametrosEnlace } from "@/frontend/pantallas/confirmar-enlace";

// Ruta: /auth/confirm (destino de los enlaces de correo; pública)
export default async function Pagina({ searchParams }: { searchParams: Promise<ParametrosEnlace> }) {
  return <PantallaConfirmarEnlace {...await searchParams} />;
}
