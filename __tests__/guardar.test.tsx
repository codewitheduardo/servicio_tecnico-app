import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { Alert } from "react-native";
import PresupuestoCreateScreen from "../app/presupuestos/create";
import PresupuestoDetailScreen from "../app/presupuestos/detail/[id]";
import ProductoCreateScreen from "../app/productos/create";
import { simularRed } from "./red";

const mockVolver = jest.fn();
jest.mock("expo-router", () => ({
  useRouter: () => ({ back: mockVolver }),
  useLocalSearchParams: () => ({ id: "1" }),
}));

let avisos: [string, string | undefined][];
beforeEach(() => {
  avisos = [];
  mockVolver.mockClear();
  jest.spyOn(console, "error").mockImplementation(() => {});
  // Registra cada aviso y, si pide confirmación, toca el botón que no es "Cancelar".
  jest.spyOn(Alert, "alert").mockImplementation((titulo, mensaje, botones) => {
    avisos.push([titulo, mensaje]);
    botones?.find((b) => b.style !== "cancel")?.onPress?.();
  });
});

const presupuesto = {
  id: 1, fecha: "2026-01-15T00:30:00Z", cliente: "Cliente Inventado", direccion: "Calle Falsa 123",
  descripcion: "2 cámaras", monto: 1500, estado: "En proceso",
};

function cargarPresupuesto() {
  render(<PresupuestoCreateScreen />);
  fireEvent.changeText(screen.getByPlaceholderText("Nombre del cliente"), "Cliente Inventado");
  fireEvent.changeText(screen.getByPlaceholderText("Dirección del cliente"), "Calle Falsa 123");
  fireEvent.changeText(screen.getByPlaceholderText("Detalles del presupuesto"), "2 cámaras");
  fireEvent.changeText(screen.getByPlaceholderText("Monto"), "1500");
  fireEvent.press(screen.getByRole("button", { name: "Guardar presupuesto" }));
}

test("presupuesto: si falla no dice que guardó, no cierra y conserva lo escrito", async () => {
  simularRed(() => "sin-red");
  cargarPresupuesto();

  await waitFor(() => expect(avisos.at(-1)?.[0]).toBe("No se guardó"));
  expect(avisos.at(-1)?.[1]).toContain("fijate en la lista");
  expect(avisos.map(([t]) => t)).not.toContain("Éxito");
  expect(mockVolver).not.toHaveBeenCalled();
  expect(screen.getByPlaceholderText("Nombre del cliente").props.value).toBe("Cliente Inventado");
  expect(screen.getByPlaceholderText("Monto").props.value).toBe("1500");
});

test("presupuesto: se puede reintentar y ahí sí confirma y cierra", async () => {
  let intentos = 0;
  const pedidos = simularRed(() => (++intentos === 1 ? "sin-red" : { status: 200 }));
  cargarPresupuesto();
  await waitFor(() => expect(avisos.at(-1)?.[0]).toBe("No se guardó"));

  fireEvent.press(await screen.findByRole("button", { name: "Guardar presupuesto" }));

  await waitFor(() => expect(avisos.at(-1)).toEqual(["Éxito", "Presupuesto creado correctamente"]));
  expect(mockVolver).toHaveBeenCalledTimes(1);
  expect(pedidos.map((p) => p.cuerpo.cliente)).toEqual(["Cliente Inventado", "Cliente Inventado"]);
});

test("producto: si falla no dice que guardó, no cierra y conserva lo escrito", async () => {
  simularRed(() => ({ status: 400, data: "El precio debe ser mayor a cero" }));
  render(<ProductoCreateScreen />);
  fireEvent.changeText(screen.getByPlaceholderText("Descripción del producto"), "Cámara inventada");
  fireEvent.changeText(screen.getByPlaceholderText("Precio"), "0");
  fireEvent.press(screen.getByRole("button", { name: "Guardar producto" }));

  await waitFor(() => expect(avisos).toEqual([["No se guardó", "El precio debe ser mayor a cero"]]));
  expect(mockVolver).not.toHaveBeenCalled();
  expect(screen.getByPlaceholderText("Descripción del producto").props.value).toBe("Cámara inventada");
});

test("estado: si falla no dice que lo actualizó", async () => {
  simularRed((m) => (m === "GET" ? { status: 200, data: presupuesto } : "sin-red"));
  render(<PresupuestoDetailScreen />);

  fireEvent.press(await screen.findByRole("button", { name: "Pasar a Finalizado" }));

  await waitFor(() =>
    expect(avisos.at(-1)).toEqual(["No se cambió el estado", "No hay conexión con el servidor. Revisá la señal y probá de nuevo."]),
  );
  expect(avisos.map(([t]) => t)).not.toContain("Listo");
});

test("monto: si falla el editor queda abierto con lo escrito y explica el motivo", async () => {
  simularRed((m) => (m === "GET" ? { status: 200, data: presupuesto } : "sin-red"));
  render(<PresupuestoDetailScreen />);
  fireEvent.press(await screen.findByRole("button", { name: "Editar monto" }));
  fireEvent.changeText(screen.getByPlaceholderText("Ej: 1500"), "9999");
  fireEvent.press(screen.getByRole("button", { name: "Guardar monto" }));

  expect(await screen.findByText("No hay conexión con el servidor. Revisá la señal y probá de nuevo.")).toBeTruthy();
  expect(screen.getByPlaceholderText("Ej: 1500").props.value).toBe("9999");
});

test("detalle: sin señal no dice que el presupuesto no existe y deja reintentar", async () => {
  let hayRed = false;
  simularRed(() => (hayRed ? { status: 200, data: presupuesto } : "sin-red"));
  render(<PresupuestoDetailScreen />);

  const reintentar = await screen.findByRole("button", { name: "Reintentar" });
  expect(screen.queryByText("Presupuesto no encontrado")).toBeNull();
  hayRed = true;
  fireEvent.press(reintentar);

  expect((await screen.findAllByText("Cliente Inventado")).length).toBeGreaterThan(0);
});
