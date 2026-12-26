import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import ScreenContainer from "../../../components/layout/ScreenContainer";
import AnimatedButton from "../../../components/ui/AnimatedButton";
import { EmptyState } from "../../../components/ui/EmptyState";
import { ErrorDeCarga } from "../../../components/ui/ErrorDeCarga";
import { Loading } from "../../../components/ui/Loading";

import { Colors } from "../../../constants/colors";
import { Layout } from "../../../constants/layout";
import { useFetchProducto } from "../../../hooks/useFetchProducto";
import { mensajeDeError } from "../../../services/errores";
import { productosService } from "../../../services/productoService";

const iconMap: Record<string, string> = {
  camara: "camera-outline",
  dvr: "video-outline",
  kit: "cube-outline",
  cableado: "network-outline",
};

export default function ProductoDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  if (!id) {
    return (
      <ScreenContainer scrollable={false}>
        <EmptyState
          title="Producto inválido"
          description="No se recibió un identificador válido"
        />
      </ScreenContainer>
    );
  }

  const productoId = Number(id);
  const {
    data: producto,
    loading,
    error,
    refetch,
  } = useFetchProducto(productoId);

  React.useEffect(() => {
    refetch?.();
  }, [refetch]);

  if (loading) {
    return (
      <ScreenContainer scrollable={false}>
        <Loading text="Cargando producto..." />
      </ScreenContainer>
    );
  }

  if (error || !producto) {
    return (
      <ScreenContainer scrollable={false}>
        <ErrorDeCarga
          titulo="No se pudo abrir el producto"
          detalle={error ?? "Probá de nuevo."}
          onReintentar={refetch}
        />
      </ScreenContainer>
    );
  }

  const iconName = iconMap[producto.tipo.toLowerCase()] || "cube-outline";

  const handleDelete = () => {
    Alert.alert(
      "Eliminar producto",
      "¿Estás seguro que querés eliminar este producto?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await productosService.delete(productoId);
              router.back();
            } catch (err) {
              Alert.alert("No se eliminó", mensajeDeError(err));
            }
          },
        },
      ],
    );
  };

  return (
    <ScreenContainer scrollable={true} maxWidth={365} hasHeader>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name={iconName as any}
            size={50}
            color={Colors.primary}
          />
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.productName}>{producto.tipo.toUpperCase()}</Text>
          <Text style={styles.description}>{producto.descripcion}</Text>
          <Text style={styles.price}>${producto.precio}</Text>
        </View>
      </View>

      <AnimatedButton
        icon="arrow-back"
        accessibilityLabel="Volver"
        style={styles.fabBack}
        onPress={() => router.back()}
      />

      <AnimatedButton
        icon="trash"
        accessibilityLabel="Eliminar producto"
        style={styles.fabDelete}
        onPress={handleDelete}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: Colors.card,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    margin: Layout.spacing.sm,
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Layout.spacing.md,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  productName: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: Layout.spacing.xs,
  },
  description: {
    fontSize: 14,
    color: Colors.textPrimary,
    marginBottom: Layout.spacing.sm,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.primary,
    marginTop: Layout.spacing.xs,
  },
  fabBack: {
    position: "absolute",
    bottom: Layout.spacing.lg,
    left: Layout.spacing.lg,
  },
  fabDelete: {
    position: "absolute",
    bottom: Layout.spacing.lg,
    right: Layout.spacing.lg,
    backgroundColor: Colors.danger,
  },
});
