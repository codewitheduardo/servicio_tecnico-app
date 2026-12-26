import React, { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Layout } from "../../constants/layout";

const ESPERA_MS = 5000;

/** Explica la espera cuando el servidor está arrancando. Aparece solo si algo demora. */
export function AvisoDemora() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reloj = setTimeout(() => setVisible(true), ESPERA_MS);
    return () => clearTimeout(reloj);
  }, []);

  if (!visible) return null;

  return (
    <Text style={styles.texto} accessibilityLiveRegion="polite">
      El servidor está arrancando. Puede tardar hasta un minuto.
    </Text>
  );
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 16,
    lineHeight: 22,
    color: "#bbb",
    textAlign: "center",
    marginTop: Layout.spacing.md,
  },
});
