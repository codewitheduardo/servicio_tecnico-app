// Lo único simulado es lo que en un teléfono da el sistema: el almacén seguro, la barra de
// navegación, la galería y el selector de fecha. La red se simula en el adaptador de axios.
jest.mock("expo-secure-store", () => {
  const datos = new Map<string, string>();
  return {
    getItemAsync: jest.fn(async (k: string) => datos.get(k) ?? null),
    setItemAsync: jest.fn(async (k: string, v: string) => void datos.set(k, v)),
    deleteItemAsync: jest.fn(async (k: string) => void datos.delete(k)),
  };
});
jest.mock("expo-navigation-bar", () => ({
  setBackgroundColorAsync: jest.fn(),
  setButtonStyleAsync: jest.fn(),
}));
jest.mock("expo-media-library", () => ({}));
jest.mock("react-native-view-shot", () => {
  const { View } = jest.requireActual("react-native");
  return { __esModule: true, default: View, captureRef: jest.fn() };
});
jest.mock("@react-native-community/datetimepicker", () => "DateTimePicker");
jest.mock("react-native-safe-area-context", () =>
  jest.requireActual("react-native-safe-area-context/jest/mock").default,
);
