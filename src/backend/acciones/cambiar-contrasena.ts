"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/backend/supabase/servidor";
import type { EstadoForm } from "@/compartido/formularios";

export async function cambiarContrasena(_: EstadoForm, formData: FormData): Promise<EstadoForm> {
  const nueva = String(formData.get("nueva") ?? "");
  const confirmar = String(formData.get("confirmar") ?? "");
  if (nueva.length < 10) return { error: "La contraseña debe tener al menos 10 caracteres." };
  if (nueva !== confirmar) return { error: "Las contraseñas no coinciden." };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: nueva });
  if (error) return { error: mensajeDeError(error) };
  redirect("/");
}

// Traduce los códigos de error de Supabase Auth a mensajes en español.
function mensajeDeError(error: { code?: string; name?: string; status?: number }): string {
  switch (error.code) {
    case "same_password":
      return "La contraseña nueva debe ser distinta a la anterior.";
    case "weak_password":
      return "La contraseña es demasiado débil. Usa una más larga o combina letras, números y símbolos.";
    case "session_expired":
    case "session_not_found":
    case "refresh_token_not_found":
    case "refresh_token_already_used":
    case "bad_jwt":
      return "Tu enlace o sesión expiró. Pide un enlace nuevo e inténtalo otra vez.";
    case "reauthentication_needed":
      return "Por seguridad, vuelve a iniciar sesión o pide un enlace nuevo antes de cambiar la contraseña.";
    case "over_request_rate_limit":
      return "Demasiados intentos. Espera unos minutos e inténtalo otra vez.";
  }
  if (error.name === "AuthSessionMissingError" || error.status === 401) {
    return "Tu enlace o sesión expiró. Pide un enlace nuevo e inténtalo otra vez.";
  }
  return "No se pudo cambiar la contraseña. Inténtalo otra vez; si sigue fallando, pide un enlace nuevo.";
}
