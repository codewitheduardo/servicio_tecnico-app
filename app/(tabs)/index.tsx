import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ScreenContainer from "../../components/layout/ScreenContainer";
import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { sesion } from "../../services/sesion";

function confirmarCierre() {
  Alert.alert(
    "Cerrar sesión",
    "Para volver a usar la app vas a necesitar tu usuario y tu contraseña.",
    [
      { text: "Cancelar", style: "cancel" },
      { text: "Cerrar sesión", style: "destructive", onPress: sesion.cerrar },
    ],
  );
}

export default function HomeScreen() {
  const router = useRouter();

  const dashboardItems = [
    {
      title: "Productos",
      subtitle: "Ver o crear productos",
      icon: "camera",
      onPressList: () => router.push("/productos"),
      onPressCreate: () => router.push("/productos/create"),
    },
    {
      title: "Presupuestos",
      subtitle: "Ver o crear presupuestos",
      icon: "document-text",
      onPressList: () => router.push("/presupuestos"),
      onPressCreate: () => router.push("/presupuestos/create"),
    },
  ];

  return (
    <ScreenContainer scrollable={false} style={styles.container} maxWidth={375}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Servicio Técnico</Text>
      <Text style={styles.subtitle}>Andrés de los Santos</Text>

      <View style={styles.cardsContainer}>
        {dashboardItems.map((item, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardLeft}>
              <Ionicons
                name={item.icon as any}
                size={48}
                color={Colors.primary}
              />
            </View>

            <View style={styles.cardRight}>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>

              <View style={styles.cardButtons}>
                <CardButton title="Listar" onPress={item.onPressList} />
                <CardButton
                  title="Crear"
                  onPress={item.onPressCreate}
                  secondary
                />
              </View>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity
        accessibilityRole="button"
        onPress={confirmarCierre}
        style={styles.cerrarSesion}
      >
        <Text style={styles.cerrarSesionTexto}>Cerrar sesión</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

function CardButton({
  title,
  onPress,
  secondary = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: secondary ? "#222" : "#111",
          borderColor: secondary ? "#222" : "rgba(255,255,255,0.3)",
        },
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: Layout.spacing.md,
    backgroundColor: "#000",
    marginTop: Layout.spacing.sm,
    flex: 1,
  },

  logo: {
    width: 160,
    height: 160,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginTop: Layout.spacing.xs - 30,
  },

  subtitle: {
    fontSize: 16,
    color: "#aaa",
    marginTop: Layout.spacing.xs,
    marginBottom: Layout.spacing.xl,
  },

  cardsContainer: {
    width: "100%",
    maxWidth: 420,
    gap: Layout.spacing.lg,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#111",
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
  },

  cardLeft: {
    marginRight: Layout.spacing.md,
    justifyContent: "center",
    alignItems: "center",
    width: 60,
  },

  cardRight: {
    flex: 1,
    justifyContent: "space-between",
  },

  cardText: {
    marginBottom: Layout.spacing.md,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },

  cardSubtitle: {
    fontSize: 14,
    color: "#aaa",
    marginTop: 2,
  },

  cardButtons: {
    flexDirection: "row",
    gap: Layout.spacing.sm,
  },

  button: {
    flex: 1,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 90,
    borderWidth: 1,
  },

  cerrarSesion: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: Layout.spacing.md,
    marginTop: Layout.spacing.lg,
  },

  cerrarSesionTexto: {
    fontSize: 16,
    color: "#bbb",
    textDecorationLine: "underline",
  },

  buttonText: {
    fontWeight: "600",
    fontSize: 14,
    color: "#fff",
  },
});
