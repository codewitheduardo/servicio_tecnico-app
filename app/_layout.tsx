import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Platform, View } from "react-native";

import { ControlDeSesion } from "../components/sesion/ControlDeSesion";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const theme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: "#ffffff",
      background: "#000000",
      card: "#111111",
      text: "#ffffff",
      border: "#222222",
      notification: "#ffffff",
    },
  };

  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setBackgroundColorAsync("#000000");
      NavigationBar.setButtonStyleAsync("light");
    }
  }, []);

  return (
    <ThemeProvider value={theme}>
      <View style={{ flex: 1, backgroundColor: "#000" }}>
        <ControlDeSesion>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: "#000" },
              headerTintColor: "#fff",
              headerTitleAlign: "center",
              headerTitleStyle: {
                fontWeight: "600",
                fontSize: 18,
              },
              contentStyle: {
                backgroundColor: "#000",
              },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

            <Stack.Screen
              name="productos/create"
              options={{ title: "Crear Producto" }}
            />
            <Stack.Screen
              name="productos/detail/[id]"
              options={{ title: "Detalle del Producto" }}
            />

            <Stack.Screen
              name="presupuestos/create"
              options={{ title: "Crear Presupuesto" }}
            />
            <Stack.Screen
              name="presupuestos/detail/[id]"
              options={{ title: "Detalle del Presupuesto" }}
            />
          </Stack>
        </ControlDeSesion>

        <StatusBar style="light" backgroundColor="#000" />
      </View>
    </ThemeProvider>
  );
}
