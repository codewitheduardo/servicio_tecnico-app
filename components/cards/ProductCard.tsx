import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/colors";
import { Typography } from "../../constants/typography";

export type ProductType = "camera" | "dvr" | "kit" | "cable";

interface ProductCardProps {
  name: string;
  price: number;
  type: ProductType;
}

const iconMap: Record<ProductType, string> = {
  camera: "camera-outline",
  dvr: "video-vintage",
  kit: "cube-outline",
  cable: "ethernet-cable",
};

export const ProductCard: React.FC<ProductCardProps> = ({
  name,
  price,
  type,
}) => {
  const iconName = iconMap[type] || "cube-outline";

  <MaterialCommunityIcons
    name={iconName as any}
    size={36}
    color={Colors.primary}
  />;

  return (
    <View style={styles.card}>
      <MaterialCommunityIcons
        name={iconName as any}
        size={36}
        color={Colors.primary}
      />
      <View style={styles.info}>
        <Text style={Typography.title}>{name}</Text>
        <Text style={Typography.subtitle}>${price}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 10,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  info: {
    marginLeft: 12,
  },
});
