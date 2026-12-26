import { isAxiosError } from "axios";

type Opciones = {
  /** El pedido crea algo nuevo: repetirlo a ciegas podría duplicarlo. */
  esAlta?: boolean;
};

/** Traduce un error de red o de la API a algo que el técnico pueda entender y resolver. */
export function mensajeDeError(err: unknown, { esAlta = false }: Opciones = {}): string {
  if (!isAxiosError(err)) return "Algo salió mal. Probá de nuevo.";

  if (!err.response) {
    const tardo = err.code === "ECONNABORTED" || err.code === "ETIMEDOUT";
    const motivo = tardo
      ? "El servidor tardó demasiado en responder."
      : "No hay conexión con el servidor.";

    // Sin respuesta no se puede saber si el servidor llegó a guardar antes del corte.
    if (esAlta) {
      return `${motivo} Lo que escribiste sigue acá. Antes de reintentar, fijate en la lista si llegó a guardarse.`;
    }
    return `${motivo} ${tardo ? "Probá de nuevo en un momento." : "Revisá la señal y probá de nuevo."}`;
  }

  const { status, data } = err.response;
  if (status >= 500 && status !== 503) return "El servidor tuvo un problema. Probá de nuevo en un momento.";
  if (typeof data === "string" && data.trim() !== "" && !data.trimStart().startsWith("<")) return data;
  if (status === 401) return "Tu sesión venció. Volvé a entrar.";
  if (status === 503) return "El servidor no está disponible. Probá de nuevo en un momento.";
  return "El servidor rechazó los datos. Revisalos y probá de nuevo.";
}
