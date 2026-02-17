import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/colors";
import { Typography } from "../../constants/typography";

interface HeaderProps {
  title: string;
  onBack?: (event: GestureResponderEvent) => void;
  rightIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
  onRightPress?: (event: GestureResponderEvent) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onBack,
  rightIcon,
  onRightPress,
}) => {
  return (
    <View style={styles.container}>
      {onBack ? (
        <TouchableOpacity onPress={onBack}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={28}
            color={Colors.primary}
          />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 28 }} />
      )}
      <Text style={styles.title}>{title}</Text>
      {rightIcon && onRightPress ? (
        <TouchableOpacity onPress={onRightPress}>
          <MaterialCommunityIcons
            name={rightIcon}
            size={28}
            color={Colors.primary}
          />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 28 }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  title: {
    ...Typography.title,
    fontSize: 20,
  },
});
