import React from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { Typography } from "../../constants/typography";

interface SectionProps {
  children?: React.ReactNode;
  title?: string;
  style?: ViewStyle;
  flat?: boolean;
}

const Section: React.FC<SectionProps> = ({
  children,
  title,
  style,
  flat = false,
}) => {
  return (
    <View
      style={[
        styles.container,
        flat && styles.flat,
        !flat && styles.card,
        style,
      ]}
    >
      {title && <Text style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
};

export default Section;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: Layout.spacing.md,
  },

  card: {
    backgroundColor: Colors.card,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },

  flat: {
    backgroundColor: "transparent",
    paddingHorizontal: 0,
    paddingVertical: 0,
    marginBottom: Layout.spacing.sm,
    elevation: 0,
    shadowOpacity: 0,
  },

  title: {
    ...Typography.subtitle,
    color: Colors.textPrimary,
    marginBottom: Layout.spacing.sm,
    flexShrink: 1,
  },
});
