import { AxiosError, AxiosHeaders } from "axios";
import { mensajeDeError } from "../services/errores";

const config = { headers: new AxiosHeaders() };
const conRespuesta = (status: number, data: unknown) =>
  new AxiosError("Request failed", "ERR", config, null, { status, data, statusText: "", headers: {}, config });

test("sin conexión lo dice en español", () => {
  expect(mensajeDeError(new AxiosError("Network Error", "ERR_NETWORK", config))).toBe(
    "No hay conexión con el servidor. Revisá la señal y probá de nuevo.",
  );
});

test("si el servidor tarda demasiado lo distingue de no tener señal", () => {
  expect(mensajeDeError(new AxiosError("timeout", "ECONNABORTED", config))).toBe(
    "El servidor tardó demasiado en responder. Probá de nuevo en un momento.",
  );
});

test("en un alta sin respuesta avisa que revise la lista, para no duplicar", () => {
  expect(mensajeDeError(new AxiosError("Network Error", "ERR_NETWORK", config), { esAlta: true })).toBe(
    "No hay conexión con el servidor. Lo que escribiste sigue acá. Antes de reintentar, fijate en la lista si llegó a guardarse.",
  );
});

test("muestra el motivo que da la API cuando rechaza un dato", () => {
  expect(mensajeDeError(conRespuesta(400, "El monto debe ser mayor a cero"), { esAlta: true })).toBe(
    "El monto debe ser mayor a cero",
  );
});

test("no muestra detalles internos de un error del servidor", () => {
  expect(mensajeDeError(conRespuesta(500, "Invalid object name 'Presupuestos'."))).toBe(
    "El servidor tuvo un problema. Probá de nuevo en un momento.",
  );
});

test("un rechazo sin texto legible tiene un mensaje general", () => {
  expect(mensajeDeError(conRespuesta(400, { title: "One or more validation errors occurred." }))).toBe(
    "El servidor rechazó los datos. Revisalos y probá de nuevo.",
  );
});

test("la sesión vencida se explica", () => {
  expect(mensajeDeError(conRespuesta(401, ""))).toBe("Tu sesión venció. Volvé a entrar.");
});
