import React from "react";
import {
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { Colors } from "../../constants/colors";
import { Typography } from "../../constants/typography";

interface AppButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  type?: "primary" | "secondary";
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  type = "primary",
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, type === "secondary" && styles.secondary]}
      onPress={onPress}
    >
      <Text style={Typography.button}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  secondary: {
    backgroundColor: Colors.secondary,
  },
});
