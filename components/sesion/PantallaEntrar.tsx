import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { sesion } from "../../services/sesion";
import ScreenContainer from "../layout/ScreenContainer";
import { AvisoDemora } from "../ui/AvisoDemora";

type Props = { usuarioInicial?: string; aviso?: string };

export function PantallaEntrar({ usuarioInicial = "", aviso }: Props) {
  const [usuario, setUsuario] = useState(usuarioInicial);
  const [clave, setClave] = useState("");
  const [verClave, setVerClave] = useState(false);
  const [entrando, setEntrando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const campoClave = useRef<TextInput>(null);

  const entrar = async () => {
    if (entrando) return;
    if (!usuario.trim() || !clave) {
      setError("Escribí tu usuario y tu contraseña.");
      return;
    }

    setError(null);
    setEntrando(true);
    try {
      await sesion.iniciar(usuario.trim(), clave);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setEntrando(false);
    }
  };

  return (
    <ScreenContainer maxWidth={420} style={styles.contenido}>
      <Text style={styles.titulo} accessibilityRole="header">
        Servicio Técnico
      </Text>
      <Text style={styles.bajada}>{aviso ?? "Entrá para ver tus presupuestos."}</Text>

      <Text style={styles.etiqueta}>Usuario</Text>
      <TextInput
        accessibilityLabel="Usuario"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        returnKeyType="next"
        onSubmitEditing={() => campoClave.current?.focus()}
        submitBehavior="submit"
        style={styles.campo}
      />

      <View style={styles.filaEtiqueta}>
        <Text style={styles.etiqueta}>Contraseña</Text>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => setVerClave(!verClave)}
          style={styles.ver}
        >
          <Text style={styles.verTexto}>{verClave ? "Ocultar" : "Mostrar"}</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        ref={campoClave}
        accessibilityLabel="Contraseña"
        value={clave}
        onChangeText={setClave}
        secureTextEntry={!verClave}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={entrar}
        style={styles.campo}
      />

      {error && (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}

      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="Entrar"
        accessibilityState={{ busy: entrando, disabled: entrando }}
        disabled={entrando}
        onPress={entrar}
        style={styles.boton}
      >
        {entrando ? (
          <ActivityIndicator color={Colors.background} />
        ) : (
          <Text style={styles.botonTexto}>Entrar</Text>
        )}
      </TouchableOpacity>

      {entrando && <AvisoDemora />}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  contenido: {
    justifyContent: "center",
    padding: Layout.spacing.lg,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  bajada: {
    fontSize: 16,
    lineHeight: 22,
    color: "#bbb",
    marginTop: Layout.spacing.sm,
    marginBottom: Layout.spacing.lg,
  },
  filaEtiqueta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: Layout.spacing.sm,
  },
  ver: {
    minHeight: 48,
    minWidth: 48,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  verTexto: {
    fontSize: 16,
    color: Colors.textPrimary,
    textDecorationLine: "underline",
  },
  campo: {
    minHeight: 56,
    paddingHorizontal: Layout.spacing.md,
    borderRadius: Layout.borderRadius.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
    backgroundColor: Colors.card,
    color: Colors.textPrimary,
    fontSize: 18,
    marginBottom: Layout.spacing.md,
  },
  error: {
    fontSize: 16,
    lineHeight: 22,
    color: "#ff8080",
    marginBottom: Layout.spacing.md,
  },
  boton: {
    minHeight: 56,
    borderRadius: Layout.borderRadius.lg,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Layout.spacing.sm,
  },
  botonTexto: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.background,
  },
});
