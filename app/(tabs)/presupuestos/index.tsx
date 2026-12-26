import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ScreenContainer from "../../../components/layout/ScreenContainer";
import AnimatedButton from "../../../components/ui/AnimatedButton";
import { EmptyState } from "../../../components/ui/EmptyState";
import { ErrorDeCarga } from "../../../components/ui/ErrorDeCarga";
import { Loading } from "../../../components/ui/Loading";

import { Colors } from "../../../constants/colors";
import { Layout } from "../../../constants/layout";
import { useFetchPresupuestos } from "../../../hooks/useFetchPresupuestos";
import { Presupuesto } from "../../../models/Presupuesto";

export default function PresupuestosListScreen() {
  const router = useRouter();
  const {
    data: presupuestos,
    loading,
    error,
    refetch,
  } = useFetchPresupuestos();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const estadosFiltro = [
    "Todos",
    "En espera",
    "Confirmado",
    "En proceso",
    "Finalizado",
  ];
  const [filtroEstado, setFiltroEstado] = useState("Todos");

  const presupuestosFiltrados = useMemo(() => {
    const sorted = [...presupuestos].sort((a, b) => b.id - a.id);

    if (filtroEstado === "Todos") return sorted;

    return sorted.filter((p) => p.estado === filtroEstado);
  }, [presupuestos, filtroEstado]);

  const totalEnProceso = useMemo(() => {
    return presupuestos
      .filter((p) => p.estado === "En proceso")
      .reduce((sum, p) => sum + p.monto, 0);
  }, [presupuestos]);

  if (loading) return <LoadingScreen text="Cargando presupuestos..." />;
  if (error) return <ErrorScreen detalle={error} onReintentar={refetch} />;

  return (
    <ScreenContainer scrollable={false} maxWidth={375}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: Colors.textPrimary }]}>
          Presupuestos
        </Text>
        <Text style={[styles.subtitle, { color: Colors.textSecondary }]}>
          Listado de presupuestos
        </Text>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalMonto}>${totalEnProceso.toFixed(2)}</Text>
      </View>

      <View style={styles.filtrosContainer}>
        {estadosFiltro.map((estado) => (
          <TouchableOpacity
            key={estado}
            style={[
              styles.filtroButton,
              {
                backgroundColor:
                  filtroEstado === estado ? Colors.primary : Colors.card,
              },
            ]}
            onPress={() => setFiltroEstado(estado)}
          >
            <Text
              style={{
                color:
                  filtroEstado === estado
                    ? Colors.background
                    : Colors.textPrimary,
                fontWeight: "600",
              }}
            >
              {estado}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={presupuestosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            title="Sin presupuestos"
            description="Todavía no hay presupuestos cargados"
          />
        }
        refreshing={loading}
        onRefresh={refetch}
        renderItem={({ item }) => (
          <PresupuestoCard
            presupuesto={item}
            onPress={() => router.push(`/presupuestos/detail/${item.id}`)}
          />
        )}
      />

      <AnimatedButton
        icon="add"
        accessibilityLabel="Crear presupuesto"
        iconSize={34}
        onPress={() => router.push("/presupuestos/create")}
        style={styles.fab}
      />
    </ScreenContainer>
  );
}

type PresupuestoCardProps = {
  presupuesto: Presupuesto;
  onPress: () => void;
};

function PresupuestoCard({ presupuesto, onPress }: PresupuestoCardProps) {
  const estadoColor =
    presupuesto.estado === "En proceso"
      ? "#2E7D32"
      : presupuesto.estado === "Finalizado"
        ? "#455A64"
        : presupuesto.estado === "Confirmado"
          ? "#1565C0"
          : "#F9A825"; // En Espera

  const estadoIcon =
    presupuesto.estado === "En proceso"
      ? "progress-wrench"
      : presupuesto.estado === "Finalizado"
        ? "checkbox-marked-circle-outline"
        : presupuesto.estado === "Confirmado"
          ? "check-decagram-outline"
          : "clock-outline"; // En Espera

  return (
    <TouchableOpacity
      style={[styles.cardContainer]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={[styles.card, { borderLeftColor: estadoColor }]}>
        <View style={styles.cardHeader}>
          <Text style={styles.cliente}>{presupuesto.cliente}</Text>
          <View
            style={[styles.estadoContainer, { backgroundColor: estadoColor }]}
          >
            <MaterialCommunityIcons name={estadoIcon} size={16} color="#fff" />
            <Text style={styles.badgeText}>{presupuesto.estado}</Text>
          </View>
        </View>
        <Text style={styles.descripcion} numberOfLines={2}>
          {presupuesto.descripcion || "Sin descripción"}
        </Text>
        <View style={styles.cardFooter}>
          <Text style={styles.monto}>${presupuesto.monto.toFixed(2)}</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#fff" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function LoadingScreen({ text }: { text: string }) {
  return (
    <ScreenContainer>
      <Loading text={text} />
    </ScreenContainer>
  );
}

function ErrorScreen({
  detalle,
  onReintentar,
}: {
  detalle: string;
  onReintentar: () => void;
}) {
  return (
    <ScreenContainer>
      <ErrorDeCarga
        titulo="No se pudieron cargar los presupuestos"
        detalle={detalle}
        onReintentar={onReintentar}
      />
    </ScreenContainer>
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
  totalCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Layout.spacing.md,
    marginHorizontal: Layout.spacing.sm + 1,
    marginBottom: Layout.spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: Layout.borderRadius.lg,
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
  totalMonto: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.primary,
  },
  filtrosContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: Layout.spacing.lg,
    paddingHorizontal: Layout.spacing.sm,
  },
  filtroButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  listContent: {
    paddingHorizontal: Layout.spacing.sm,
    paddingBottom: Layout.spacing.xl + 60,
    gap: Layout.spacing.md,
  },
  cardContainer: {
    marginBottom: Layout.spacing.xs,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    borderLeftWidth: 6,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Layout.spacing.sm,
  },
  cliente: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textPrimary,
    flex: 1,
    marginRight: Layout.spacing.sm,
  },
  estadoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.round,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
  },
  descripcion: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: Layout.spacing.sm,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  monto: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.primary,
  },
  fab: {
    position: "absolute",
    bottom: Layout.spacing.lg,
    right: Layout.spacing.lg,
    borderRadius: 50,
  },
});
