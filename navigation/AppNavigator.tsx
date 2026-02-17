// navigation/AppNavigator.tsx
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Colors } from "../constants/colors";
import { useColorScheme } from "../hooks/use-color-scheme";

// Screens
import HomeScreen from "../app/(tabs)/index";
import BudgetCreateScreen from "../app/presupuestos/create";
import BudgetDetailScreen from "../app/presupuestos/detail/[id]";
import BudgetListScreen from "../app/(tabs)/presupuestos/index";
import ProductCreateScreen from "../app/productos/create";
import ProductDetailScreen from "../app/productos/detail/[id]";
import ProductListScreen from "../app/(tabs)/productos/index";

export type RootStackParamList = {
  Home: undefined;
  ProductList: undefined;
  ProductCreate: undefined;
  ProductDetail: { id: number };
  BudgetList: undefined;
  BudgetCreate: undefined;
  BudgetDetail: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const theme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: Colors.primary,
      background: isDark ? "#121212" : Colors.background,
      card: isDark ? "#1E1E1E" : Colors.card,
      text: isDark ? "#E0E0E0" : Colors.textPrimary,
      border: isDark ? "#333" : "#E0E0E0",
      notification: Colors.accent,
    },
  };

  return (
    <ThemeProvider value={theme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: isDark ? "#121212" : Colors.primary,
          },
          headerTintColor: Colors.card,
          headerTitleAlign: "center",
          headerTitleStyle: { fontWeight: "600", fontSize: 18 },
          animation: "fade_from_bottom",
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        {/* Productos */}
        <Stack.Screen
          name="ProductList"
          component={ProductListScreen}
          options={{ title: "Productos" }}
        />
        <Stack.Screen
          name="ProductCreate"
          component={ProductCreateScreen}
          options={{ title: "Crear Producto" }}
        />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: "Detalle del Producto" }}
        />

        {/* Presupuestos */}
        <Stack.Screen
          name="BudgetList"
          component={BudgetListScreen}
          options={{ title: "Presupuestos" }}
        />
        <Stack.Screen
          name="BudgetCreate"
          component={BudgetCreateScreen}
          options={{ title: "Crear Presupuesto" }}
        />
        <Stack.Screen
          name="BudgetDetail"
          component={BudgetDetailScreen}
          options={{ title: "Detalle del Presupuesto" }}
        />
      </Stack.Navigator>
    </ThemeProvider>
  );
};
