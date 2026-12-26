import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
  useColorScheme,
} from "react-native";

import { Typography } from "../../constants/typography";

interface AnimatedButtonProps {
  title?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: (event: GestureResponderEvent) => void;
  type?: "primary" | "secondary";
  style?: ViewStyle;
  loading?: boolean;
  textColor?: string;
  iconSize?: number;
  iconColor?: string;
  accessibilityLabel?: string;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  title,
  icon,
  onPress,
  type = "primary",
  style,
  loading = false,
  textColor,
  iconSize,
  iconColor,
  accessibilityLabel,
}) => {
  const scale = useRef(new Animated.Value(1)).current;
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const handlePressIn = () => {
    if (loading) return;
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    if (loading) return;
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const backgroundColor = "#fff";
  const contentColor = iconColor || "#000";

  return (
    <TouchableWithoutFeedback
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={loading ? undefined : onPress}
    >
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor,
            transform: [{ scale }],
            opacity: loading ? 0.7 : 1,
          },
          style,
        ]}
      >
        <View style={styles.content}>
          {loading ? (
            <ActivityIndicator color={contentColor} />
          ) : (
            <>
              {icon && (
                <Ionicons
                  name={icon}
                  size={iconSize || 28}
                  color={contentColor}
                />
              )}
              {title && (
                <Text style={[Typography.button, { color: contentColor }]}>
                  {title}
                </Text>
              )}
            </>
          )}
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default AnimatedButton;

const styles = StyleSheet.create({
  button: {
    width: 58,
    height: 56,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
