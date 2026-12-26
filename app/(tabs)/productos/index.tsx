import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import ScreenContainer from "../../../components/layout/ScreenContainer";
import AnimatedButton from "../../../components/ui/AnimatedButton";
import { EmptyState } from "../../../components/ui/EmptyState";
import { ErrorDeCarga } from "../../../components/ui/ErrorDeCarga";
import { Loading } from "../../../components/ui/Loading";

import { Colors } from "../../../constants/colors";
import { Layout } from "../../../constants/layout";
import { useFetchProductos } from "../../../hooks/useFetchProductos";
import { Producto } from "../../../models/Producto";

const iconMap: Record<string, string> = {
  camara: "camera-outline",
  dvr: "video-vintage",
  kit: "cube-outline",
  cableado: "ethernet-cable",
};

const tiposFiltro = ["todos", "camara", "DVR", "kit", "cableado"];

export default function ProductosListScreen() {
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const { data: productos, loading, error, refetch } = useFetchProductos();
  const [filtroTipo, setFiltroTipo] = useState("todos");

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, []),
  );

  const productosFiltrados = useMemo(() => {
    if (filtroTipo === "todos") return productos;
    return productos.filter(
      (p) => p.tipo.toLowerCase() === filtroTipo.toLowerCase(),
    );
  }, [productos, filtroTipo]);

  if (loading) {
    return (
      <ScreenContainer>
        <Loading text="Cargando productos..." />
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer>
        <ErrorDeCarga
          titulo="No se pudieron cargar los productos"
          detalle={error}
          onReintentar={refetch}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable={false} maxWidth={375}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: Colors.textPrimary }]}>
          Productos
        </Text>
        <Text style={[styles.subtitle, { color: Colors.textSecondary }]}>
          Listado de productos
        </Text>
      </View>

      <View style={styles.filtrosContainer}>
        {tiposFiltro.map((tipo) => (
          <TouchableOpacity
            key={tipo}
            style={[
              styles.filtroButton,
              {
                backgroundColor:
                  filtroTipo === tipo ? Colors.primary : Colors.card,
              },
            ]}
            onPress={() => setFiltroTipo(tipo)}
          >
            <Text
              style={{
                color:
                  filtroTipo === tipo ? Colors.background : Colors.textPrimary,
                fontWeight: "600",
              }}
            >
              {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={productosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            title="Sin productos"
            description="Todavía no hay productos cargados"
          />
        }
        numColumns={2} 
        renderItem={({ item }) => (
          <ProductoCard
            producto={item}
            onPress={() => router.push(`/productos/detail/${item.id}`)}
          />
        )}
        refreshing={loading} 
        onRefresh={refetch} 
      />

      <AnimatedButton
        icon="add"
        accessibilityLabel="Crear producto"
        onPress={() => router.push("/productos/create")}
        iconSize={34} 
        style={{
          position: "absolute",
          bottom: Layout.spacing.lg,
          right: Layout.spacing.lg,
        }}
      />
    </ScreenContainer>
  );
}

type ProductoCardProps = {
  producto: Producto;
  onPress: () => void;
};

function ProductoCard({ producto, onPress }: ProductoCardProps) {
  const iconName = iconMap[producto.tipo.toLowerCase()] || "cube-outline";

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: Colors.card }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.cardIconContainer}>
        <MaterialCommunityIcons
          name={iconName as any}
          size={36}
          color={Colors.primary}
        />
      </View>

      <Text
        style={[styles.tipo, { color: Colors.textPrimary }]}
        numberOfLines={1}
      >
        {producto.tipo}
      </Text>

      <Text
        style={[styles.descripcion, { color: Colors.textSecondary }]}
        numberOfLines={2}
      >
        {producto.descripcion}
      </Text>

      <View style={styles.cardFooter}>
        <Text style={[styles.precio, { color: Colors.primary }]}>
          ${producto.precio}
        </Text>
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={Colors.textSecondary}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 16,
    marginTop: Layout.spacing.xs,
    marginBottom: Layout.spacing.md,
  },

  filtrosContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.sm,
  },

  filtroButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  list: {
    paddingHorizontal: Layout.spacing.sm,
    paddingBottom: Layout.spacing.xl,
    gap: Layout.spacing.md,
  },

  card: {
    flex: 1,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    margin: Layout.spacing.sm,
    minWidth: 160,
    maxWidth: 180,
    justifyContent: "space-between",
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },

  cardIconContainer: {
    alignItems: "center",
    marginBottom: Layout.spacing.sm,
  },

  tipo: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: Layout.spacing.xs,
  },

  descripcion: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: Layout.spacing.sm,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  precio: {
    fontSize: 16,
    fontWeight: "700",
  },
});
