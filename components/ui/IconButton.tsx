import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
    GestureResponderEvent,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import { Colors } from "../../constants/colors";    

interface IconButtonProps {
  icon: string;
  size?: number;
  color?: string;
  onPress: (event: GestureResponderEvent) => void;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  size = 24,
  color = Colors.primary,
  onPress,
}) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <MaterialCommunityIcons name={icon as any} size={size} color={color} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    padding: 8,
    borderRadius: 8,
  },
});
