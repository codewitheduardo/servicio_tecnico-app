import * as SecureStore from "expo-secure-store";
import { api } from "../services/api";
import { sesion } from "../services/sesion";
import { simularRed } from "./red";

const enDias = (d: number) => new Date(Date.now() + d * 86_400_000).toISOString();
const datos = (token = "t1", dias = 90) => ({ token, usuario: "tecnico", venceEl: enDias(dias) });

beforeEach(async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  await sesion.cerrar();
});

test("iniciar guarda la sesión en el almacén seguro y la usa en los pedidos", async () => {
  const pedidos = simularRed((_, ruta) => ({ status: 200, data: ruta === "/Sesion/Iniciar" ? datos() : [] }));

  await sesion.iniciar("tecnico", "clave inventada");
  await api.get("/Presupuesto/All");

  expect(sesion.actual()).toMatchObject({ estado: "activa", usuario: "tecnico" });
  expect(await SecureStore.getItemAsync("sesion")).toContain("t1");
  expect(pedidos[0]).toMatchObject({ cuerpo: { usuario: "tecnico", clave: "clave inventada" }, autorizacion: undefined });
  expect(pedidos[1].autorizacion).toBe("Bearer t1");
});

test("con la contraseña equivocada muestra el motivo y no abre sesión", async () => {
  simularRed(() => ({ status: 401, data: "Usuario o contraseña incorrectos." }));

  await expect(sesion.iniciar("tecnico", "mala")).rejects.toThrow("Usuario o contraseña incorrectos.");
  expect(sesion.actual().estado).toBe("sin");
});

test("al abrir la app recupera la sesión guardada aunque no haya señal", async () => {
  await SecureStore.setItemAsync("sesion", JSON.stringify(datos("guardado", 10)));
  simularRed(() => "sin-red");

  await sesion.recuperar();

  expect(sesion.actual()).toMatchObject({ estado: "activa", usuario: "tecnico" });
});

test("si lo guardado está dañado pide entrar de nuevo", async () => {
  await SecureStore.setItemAsync("sesion", "{roto");

  await sesion.recuperar();

  expect(sesion.actual().estado).toBe("sin");
});

test("renueva sola una sesión con más de un mes de uso", async () => {
  await SecureStore.setItemAsync("sesion", JSON.stringify(datos("viejo", 50)));
  const pedidos = simularRed(() => ({ status: 200, data: datos("nuevo", 90) }));

  await sesion.recuperar();

  expect(pedidos).toMatchObject([{ ruta: "/Sesion/Renovar", autorizacion: "Bearer viejo" }]);
  expect(await SecureStore.getItemAsync("sesion")).toContain("nuevo");
});

test("no renueva una sesión reciente", async () => {
  await SecureStore.setItemAsync("sesion", JSON.stringify(datos("reciente", 85)));
  const pedidos = simularRed(() => ({ status: 200, data: datos("otro") }));

  await sesion.recuperar();

  expect(pedidos).toHaveLength(0);
});

test("un 401 marca la sesión como vencida", async () => {
  simularRed((_, ruta) => (ruta === "/Sesion/Iniciar" ? { status: 200, data: datos() } : { status: 401 }));
  await sesion.iniciar("tecnico", "clave");

  await expect(api.get("/Presupuesto/All")).rejects.toThrow();

  expect(sesion.actual().estado).toBe("vencida");
  expect(await SecureStore.getItemAsync("sesion")).toBeNull();
});

test("un 401 atrasado de la sesión anterior no cierra la nueva", async () => {
  let responder: (r: { status: number }) => void = () => {};
  let n = 0;
  simularRed((_, ruta) =>
    ruta === "/Sesion/Iniciar"
      ? { status: 200, data: datos(`t${++n}`) }
      : new Promise((ok) => (responder = ok)),
  );
  await sesion.iniciar("tecnico", "clave");
  const atrasado = api.get("/Presupuesto/All").catch(() => {});
  await new Promise((ok) => setTimeout(ok, 0));
  await sesion.iniciar("tecnico", "clave");
  responder({ status: 401 });
  await atrasado;

  expect(sesion.actual().estado).toBe("activa");
});

test("los pedidos tienen un tiempo máximo que alcanza para que el servidor despierte", () => {
  expect(api.defaults.timeout).toBe(60_000);
});
