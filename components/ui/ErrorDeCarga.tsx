import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { EmptyState } from "./EmptyState";

type Props = { titulo: string; detalle: string; onReintentar: () => void };

export function ErrorDeCarga({ titulo, detalle, onReintentar }: Props) {
  return (
    <View style={styles.contenedor}>
      <EmptyState title={titulo} description={detalle} />
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onReintentar}
        style={styles.boton}
      >
        <Text style={styles.texto}>Reintentar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, justifyContent: "center", padding: Layout.spacing.md },
  boton: {
    minHeight: 56,
    borderRadius: Layout.borderRadius.lg,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  texto: { fontSize: 18, fontWeight: "700", color: Colors.background },
});
