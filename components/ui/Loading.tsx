import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { AvisoDemora } from "./AvisoDemora";

type LoadingProps = {
  text?: string;
};

export const Loading: React.FC<LoadingProps> = ({ text }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary} />

      {text && <Text style={styles.text}>{text}</Text>}
      <AvisoDemora />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Layout.spacing.md,
    gap: Layout.spacing.sm,
  },

  text: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
