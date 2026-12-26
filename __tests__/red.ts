import { AxiosError, AxiosHeaders, InternalAxiosRequestConfig } from "axios";
import { api } from "../services/api";

type Respuesta = { status: number; data?: unknown } | "sin-red" | "tardanza";

/** Reemplaza la red: cada pedido pasa por `responder`. Devuelve la lista de pedidos hechos. */
export function simularRed(
  responder: (metodo: string, ruta: string, cuerpo: any) => Respuesta | Promise<Respuesta>,
) {
  const pedidos: { metodo: string; ruta: string; cuerpo: any; autorizacion?: string }[] = [];

  api.defaults.adapter = async (config: InternalAxiosRequestConfig) => {
    const metodo = (config.method ?? "get").toUpperCase();
    const ruta = config.url ?? "";
    const cuerpo = config.data ? JSON.parse(config.data) : undefined;
    pedidos.push({
      metodo,
      ruta,
      cuerpo,
      autorizacion: config.headers.get("Authorization")?.toString(),
    });

    const r = await responder(metodo, ruta, cuerpo);
    if (r === "sin-red") throw new AxiosError("Network Error", "ERR_NETWORK", config);
    if (r === "tardanza") throw new AxiosError("timeout exceeded", "ECONNABORTED", config);

    const response = { status: r.status, statusText: "", data: r.data, headers: new AxiosHeaders(), config };
    if (r.status >= 400) {
      throw new AxiosError(`Request failed with status code ${r.status}`, "ERR", config, null, response);
    }
    return response;
  };

  return pedidos;
}
