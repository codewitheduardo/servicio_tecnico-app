import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { Typography } from "../../constants/typography";

type EmptyStateProps = {
  title?: string;
  description?: string;
};

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "Sin resultados",
  description,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Layout.spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    gap: Layout.spacing.sm,
  },

  title: {
    ...Typography.subtitle,
    color: Colors.textPrimary,
    textAlign: "center",
  },

  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: "center",
  },
});
