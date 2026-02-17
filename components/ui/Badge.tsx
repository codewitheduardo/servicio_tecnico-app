import React from "react";
import { StyleSheet, Text } from "react-native";
import { Colors } from "../../constants/colors";

interface BadgeProps {
  label: string;
}

export const Badge: React.FC<BadgeProps> = ({ label }) => {
  return <Text style={styles.badge}>{label}</Text>;
};

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.textPrimary,
    backgroundColor: Colors.accent,
    alignSelf: "flex-start",
  },
});
