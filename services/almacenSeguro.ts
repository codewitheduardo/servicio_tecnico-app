import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const CLAVE = "sesion";

// expo-secure-store no existe en web, que solo se usa para probar: ahí la sesión dura lo que la página.
let enMemoria: string | null = null;

export const almacenSeguro = {
  leer: async () => (Platform.OS === "web" ? enMemoria : SecureStore.getItemAsync(CLAVE)),

  guardar: async (valor: string) => {
    if (Platform.OS === "web") enMemoria = valor;
    else await SecureStore.setItemAsync(CLAVE, valor);
  },

  borrar: async () => {
    if (Platform.OS === "web") enMemoria = null;
    else await SecureStore.deleteItemAsync(CLAVE);
  },
};
