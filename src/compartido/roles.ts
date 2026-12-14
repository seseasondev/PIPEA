export type Rol = "admin" | "evaluador" | "organizacion";

export type Perfil = {
  id: string;
  correo: string;
  nombre: string | null;
  rol: Rol | null;
  organizacion_id: string | null;
  activo: boolean;
  organizacion: { clave: string; nombre: string } | null;
};

export const NOMBRE_ROL: Record<Rol, string> = {
  admin: "Administración",
  evaluador: "Evaluación",
  organizacion: "Organización",
};
