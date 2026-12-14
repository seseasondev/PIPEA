// Evidencia tal como se muestra en pantalla (con enlace temporal al PDF).
export type EvidenciaVista = {
  id: string;
  fuente_id: string;
  ruta_archivo: string;
  nombre_archivo: string;
  tamano_bytes: number | null;
  url: string | null;
};
