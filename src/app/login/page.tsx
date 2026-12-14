import { PantallaLogin } from "@/frontend/pantallas/login";

// Ruta: /login (pública)
export default async function Pagina({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <PantallaLogin error={error} />;
}
