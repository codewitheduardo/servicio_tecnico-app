// components/ui/IconSymbol.tsx
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, StyleProp, TextStyle } from "react-native";

/**
 * Mapeo SF Symbols → Material Icons
 * Incluye todos los iconos usados en la app.
 */
const MAPPING = {
  // Tabs
  "house.fill": "home",
  "camera.fill": "photo-camera",
  "doc.text.fill": "description",

  // Botones y acciones
  plus: "add",
  trash: "delete",
  pencil: "edit",
  checkmark: "check",
  xmark: "close",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  gear: "settings",
} as const;

export type IconSymbolName = keyof typeof MAPPING;
type IconMapping = Record<
  IconSymbolName,
  ComponentProps<typeof MaterialIcons>["name"]
>;

/**
 * IconSymbol: Usa SF Symbols en iOS y MaterialIcons en Android/Web
 * Garantiza consistencia cross-platform.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return (
    <MaterialIcons
      name={MAPPING[name]}
      size={size}
      color={color}
      style={style}
    />
  );
}
