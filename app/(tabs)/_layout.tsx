import { Tabs } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconSymbol } from "../../components/ui/icon-symbol";
import { Colors } from "../../constants/colors";
import { useColorScheme } from "../../hooks/use-color-scheme";

export default function TabLayout() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const insets = useSafeAreaInsets();

  const themeColors = {
    primary: Colors.primary,
    secondary: Colors.secondary,
    accent: Colors.accent,
    background: isDark ? "#121212" : Colors.background,
    card: isDark ? "#1E1E1E" : Colors.card,
    textPrimary: isDark ? "#E0E0E0" : Colors.textPrimary,
    textSecondary: isDark ? "#B0B0B0" : Colors.textSecondary,
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,

        tabBarActiveTintColor: themeColors.primary,
        tabBarInactiveTintColor: themeColors.textSecondary,

        tabBarStyle: {
          backgroundColor: themeColors.card,
          borderTopWidth: 0,
          borderTopColor: "transparent",

          paddingTop: 6,
          paddingBottom: 8 + insets.bottom,
          height: 70 + insets.bottom,

          elevation: 8,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowOffset: { width: 0, height: -2 },
          shadowRadius: 6,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="house.fill" color={color} size={26} />
          ),
        }}
      />

      <Tabs.Screen
        name="productos/index"
        options={{
          title: "Productos",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="camera.fill" color={color} size={26} />
          ),
        }}
      />

      <Tabs.Screen
        name="presupuestos/index"
        options={{
          title: "Presupuestos",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="doc.text.fill" color={color} size={26} />
          ),
        }}
      />
    </Tabs>
  );
}
