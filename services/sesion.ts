import { almacenSeguro } from "./almacenSeguro";
import { api } from "./api";
import { mensajeDeError } from "./errores";

type DatosSesion = { token: string; usuario: string; venceEl: string };

export type EstadoSesion =
  | { estado: "cargando" }
  | { estado: "sin" }
  | { estado: "vencida"; usuario: string }
  | { estado: "activa"; usuario: string };

const UN_DIA = 86_400_000;
// La API da sesiones de 90 días. Con más de un mes de uso se renueva, para no pedir la contraseña en medio de un trabajo.
const RENOVAR_SI_QUEDAN_MENOS_DE = 60 * UN_DIA;

let datos: DatosSesion | null = null;
let estado: EstadoSesion = { estado: "cargando" };
const oyentes = new Set<() => void>();

function cambiar(nuevo: EstadoSesion) {
  estado = nuevo;
  oyentes.forEach((avisar) => avisar());
}

async function abrir(nuevos: DatosSesion) {
  datos = nuevos;
  cambiar({ estado: "activa", usuario: nuevos.usuario });
  try {
    await almacenSeguro.guardar(JSON.stringify(nuevos));
  } catch (e) {
    // La sesión sirve igual; en el peor caso habrá que entrar otra vez al reabrir la app.
    console.warn("No se pudo guardar la sesión en el teléfono", e);
  }
}

async function olvidar(nuevo: EstadoSesion) {
  datos = null;
  cambiar(nuevo);
  await almacenSeguro.borrar().catch(() => {});
}

async function renovar(token: string) {
  try {
    const res = await api.post<DatosSesion>("/Sesion/Renovar");
    if (datos?.token === token) await abrir(res.data);
  } catch {
    // Sin señal se sigue con la sesión actual; si ya no vale, el 401 la marca como vencida.
  }
}

export const sesion = {
  actual: () => estado,

  suscribir: (oyente: () => void) => {
    oyentes.add(oyente);
    return () => {
      oyentes.delete(oyente);
    };
  },

  recuperar: async () => {
    try {
      const guardado = JSON.parse((await almacenSeguro.leer()) ?? "null") as DatosSesion | null;
      if (!guardado?.token) return cambiar({ estado: "sin" });

      datos = guardado;
      cambiar({ estado: "activa", usuario: guardado.usuario });
    } catch {
      return olvidar({ estado: "sin" });
    }

    if (Date.parse(datos.venceEl) - Date.now() < RENOVAR_SI_QUEDAN_MENOS_DE) await renovar(datos.token);
  },

  iniciar: async (usuario: string, clave: string) => {
    let nuevos: DatosSesion;
    try {
      nuevos = (await api.post<DatosSesion>("/Sesion/Iniciar", { usuario, clave })).data;
    } catch (err) {
      throw new Error(mensajeDeError(err));
    }
    await abrir(nuevos);
  },

  cerrar: () => olvidar({ estado: "sin" }),
};

api.interceptors.request.use((config) => {
  if (datos && config.url !== "/Sesion/Iniciar") {
    config.headers.set("Authorization", `Bearer ${datos.token}`);
  }
  return config;
});

api.interceptors.response.use(undefined, async (error) => {
  // Se compara el token para que una respuesta atrasada no cierre una sesión nueva.
  const enviado = error.config?.headers?.get?.("Authorization");
  if (error.response?.status === 401 && datos && enviado === `Bearer ${datos.token}`) {
    await olvidar({ estado: "vencida", usuario: datos.usuario });
  }
  return Promise.reject(error);
});
