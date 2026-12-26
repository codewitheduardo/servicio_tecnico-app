import { act, fireEvent, render, screen, waitForElementToBeRemoved } from "@testing-library/react-native";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import { TextInput } from "react-native";
import { ControlDeSesion } from "../components/sesion/ControlDeSesion";
import { api } from "../services/api";
import { sesion } from "../services/sesion";
import { simularRed } from "./red";

const datos = { token: "t1", usuario: "tecnico", venceEl: new Date(Date.now() + 89 * 86_400_000).toISOString() };

function Formulario() {
  const [v, setV] = useState("");
  return <TextInput placeholder="formulario" value={v} onChangeText={setV} />;
}
const abrirApp = () => render(<ControlDeSesion><Formulario /></ControlDeSesion>);

async function entrar() {
  fireEvent.changeText(await screen.findByLabelText("Usuario"), "tecnico");
  fireEvent.changeText(screen.getByLabelText("Contraseña"), "clave inventada");
  fireEvent.press(screen.getByRole("button", { name: "Entrar" }));
}

beforeEach(async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  await sesion.cerrar();
});

test("sin sesión solo se ve la pantalla para entrar", async () => {
  abrirApp();

  expect(await screen.findByRole("button", { name: "Entrar" })).toBeTruthy();
  expect(screen.queryByPlaceholderText("formulario")).toBeNull();
});

test("con usuario y contraseña correctos se abre la app", async () => {
  simularRed(() => ({ status: 200, data: datos }));
  abrirApp();
  await entrar();

  expect(await screen.findByPlaceholderText("formulario")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Entrar" })).toBeNull();
});

test("si falla explica el motivo y no borra lo escrito", async () => {
  simularRed(() => ({ status: 401, data: "Usuario o contraseña incorrectos." }));
  abrirApp();
  await entrar();

  expect(await screen.findByText("Usuario o contraseña incorrectos.")).toBeTruthy();
  expect(screen.getByLabelText("Contraseña").props.value).toBe("clave inventada");
});

test("con campos vacíos avisa sin llamar al servidor", async () => {
  const pedidos = simularRed(() => ({ status: 200, data: datos }));
  abrirApp();
  fireEvent.press(await screen.findByRole("button", { name: "Entrar" }));

  expect(await screen.findByText("Escribí tu usuario y tu contraseña.")).toBeTruthy();
  expect(pedidos).toHaveLength(0);
});

test("si la sesión vence, pide entrar sin perder lo que se estaba escribiendo", async () => {
  await SecureStore.setItemAsync("sesion", JSON.stringify(datos));
  simularRed((_, ruta) => (ruta === "/Sesion/Iniciar" ? { status: 200, data: { ...datos, token: "t2" } } : { status: 401 }));
  await sesion.recuperar();
  abrirApp();
  fireEvent.changeText(await screen.findByPlaceholderText("formulario"), "a medio escribir");

  await act(async () => { await api.get("/Presupuesto/All").catch(() => {}); });
  expect(await screen.findByText(/Tu sesión venció/)).toBeTruthy();
  await entrar();

  await waitForElementToBeRemoved(() => screen.queryByRole("button", { name: "Entrar" }));
  expect(screen.getByPlaceholderText("formulario").props.value).toBe("a medio escribir");
});
