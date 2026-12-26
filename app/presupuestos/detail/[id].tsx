// app/presupuestos/detail/[id].tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import * as MediaLibrary from "expo-media-library";
import ViewShot, { captureRef } from "react-native-view-shot";

import ScreenContainer from "../../../components/layout/ScreenContainer";
import AnimatedButton from "../../../components/ui/AnimatedButton";
import { ErrorDeCarga } from "../../../components/ui/ErrorDeCarga";
import { InputField } from "../../../components/ui/InputField";
import { Loading } from "../../../components/ui/Loading";

import { Colors } from "../../../constants/colors";
import { Layout } from "../../../constants/layout";

import { useFetchPresupuesto } from "../../../hooks/useFetchPresupuesto";
import { useUpdatePresupuestoEstado } from "../../../hooks/useUpdatePresupuestoEstado";
import { useUpdatePresupuestoMonto } from "../../../hooks/useUpdatePresupuestoMonto";
import { EstadoPresupuesto } from "../../../models/Presupuesto";

export default function PresupuestoDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: presupuesto,
    loading,
    error,
    refetch,
  } = useFetchPresupuesto(Number(id));

  const { updateEstado, loading: updatingEstado } =
    useUpdatePresupuestoEstado();
  const {
    updateMonto,
    loading: updatingMonto,
    error: errorMonto,
  } = useUpdatePresupuestoMonto();

  const canEditMonto = presupuesto?.estado === "En proceso";
  const [isEditingMonto, setIsEditingMonto] = useState(false);
  const [montoDraft, setMontoDraft] = useState("");

  const montoDraftNumber = useMemo(() => {
    const normalized = (montoDraft || "").replace(/,/g, ".");
    const n = Number(normalized);
    return Number.isFinite(n) ? n : NaN;
  }, [montoDraft]);

  const startEditMonto = () => {
    if (!presupuesto || !canEditMonto) return;
    setMontoDraft(presupuesto.monto.toFixed(2));
    setIsEditingMonto(true);
  };

  const cancelEditMonto = () => {
    setIsEditingMonto(false);
    setMontoDraft("");
  };

  const handleGuardarMonto = async () => {
    if (!presupuesto || !canEditMonto) return;
    if (!Number.isFinite(montoDraftNumber) || montoDraftNumber <= 0) return;

    try {
      await updateMonto(
        { id: presupuesto.id, monto: montoDraftNumber },
        refetch,
      );
      setIsEditingMonto(false);
    } catch {
      // El editor queda abierto con lo escrito y muestra el motivo (errorMonto).
    }
  };

  const shotRef = useRef<ViewShot>(null);

  const guardarCapturaDescripcion = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permiso requerido",
          "Necesito permiso para guardar la captura en tu galería.",
        );
        return;
      }

      if (!shotRef.current) return;

      const uri = await captureRef(shotRef.current, {
        format: "png",
        quality: 1,
        result: "tmpfile",
      });

      const asset = await MediaLibrary.createAssetAsync(uri);

      const albumName = "ServicioTecnico";
      const album = await MediaLibrary.getAlbumAsync(albumName);
      if (album) {
        await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
      } else {
        await MediaLibrary.createAlbumAsync(albumName, asset, false);
      }

      Alert.alert("Listo", "Captura guardada en la galería ✅");
    } catch (e) {
      console.log("Error captura:", e);
      Alert.alert("Error", "No se pudo guardar la captura.");
    }
  };

  if (loading) {
    return (
      <ScreenContainer scrollable={false}>
        <Loading text="Cargando presupuesto..." />
      </ScreenContainer>
    );
  }

  if (error || !presupuesto) {
    return (
      <ScreenContainer scrollable={false}>
        <ErrorDeCarga
          titulo="No se pudo abrir el presupuesto"
          detalle={error ?? "Probá de nuevo."}
          onReintentar={refetch}
        />
      </ScreenContainer>
    );
  }

  const estadoActual = (presupuesto.estado ?? "").trim();

  let nextEstado: EstadoPresupuesto | null = null;
  let iconName = "";
  let nextColor = "";

  if (estadoActual === "En Espera" || estadoActual === "En espera") {
    nextEstado = "Confirmado";
    iconName = "checkmark-circle-outline"; // Ionicons (AnimatedButton)
    nextColor = "#1565C0";
  } else if (estadoActual === "Confirmado") {
    nextEstado = "En proceso";
    iconName = "construct-outline"; // Ionicons (AnimatedButton)
    nextColor = "#2E7D32";
  } else if (estadoActual === "En proceso") {
    nextEstado = "Finalizado";
    iconName = "checkmark-done-circle-outline"; // Ionicons (AnimatedButton)
    nextColor = "#455A64";
  }

  const handleCambiarEstado = async () => {
    if (!nextEstado) return;

    Alert.alert(
      "Confirmar cambio de estado",
      `Vas a cambiar el estado:\n\n${estadoActual} → ${nextEstado}\n\n¿Querés continuar?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Confirmar",
          style: "default",
          onPress: async () => {
            try {
              await updateEstado(
                { id: presupuesto.id, estado: nextEstado },
                refetch,
              );
              Alert.alert("Listo", `Estado actualizado a "${nextEstado}" ✅`);
            } catch (e: any) {
              Alert.alert("No se cambió el estado", e.message);
            }
          },
        },
      ],
    );
  };

  const estadoColor =
    estadoActual === "En proceso"
      ? "#2E7D32"
      : estadoActual === "Finalizado"
        ? "#455A64"
        : estadoActual === "Confirmado"
          ? "#1565C0"
          : "#F9A825"; // En Espera

  const fecha = presupuesto.fecha
    ? new Date(presupuesto.fecha).toLocaleDateString("es-UY", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <ScreenContainer scrollable={true} maxWidth={365} hasHeader>
      <View style={styles.shotHiddenContainer} pointerEvents="none">
        <ViewShot
          ref={shotRef}
          options={{ format: "png", quality: 1, result: "tmpfile" }}
          style={styles.shotWrap}
          {...(Platform.OS === "android"
            ? ({ collapsable: false } as any)
            : {})}
        >
          <View style={styles.shotCard}>
            <View style={styles.shotHeader}>
              <View style={styles.shotBadge}>
                <MaterialCommunityIcons
                  name="file-document-outline"
                  size={16}
                  color="#fff"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.shotTitle}>Descripción de Presupuesto</Text>
                <Text style={styles.shotSubtitle}>
                  {presupuesto.cliente} · {fecha}
                </Text>
              </View>
            </View>

            <View style={styles.shotDivider} />

            <Text style={styles.shotBody}>{presupuesto.descripcion}</Text>

            <View style={styles.shotFooter}>
              <Text style={styles.shotFooterText}>
                Estado: {presupuesto.estado}
              </Text>
              <Text style={styles.shotFooterText}>#{presupuesto.id}</Text>
            </View>
          </View>
        </ViewShot>
      </View>

      {/* =========================
          UI NORMAL (lo que ve el usuario)
         ========================= */}
      <View style={styles.card}>
        <View style={[styles.iconContainer, { backgroundColor: estadoColor }]}>
          <MaterialCommunityIcons
            name={
              estadoActual === "En proceso"
                ? "progress-wrench" // MaterialCommunityIcons válido
                : estadoActual === "Finalizado"
                  ? "check-circle"
                  : estadoActual === "Confirmado"
                    ? "check-decagram-outline"
                    : "clock-outline" // En Espera
            }
            size={50}
            color="#fff"
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.productName}>{presupuesto.cliente}</Text>

          <Text style={styles.label}>Fecha</Text>
          <Text style={styles.value}>{fecha}</Text>

          <Text style={styles.label}>Dirección</Text>
          <Text style={styles.value}>{presupuesto.direccion}</Text>

          {/* DESCRIPCIÓN normal + botón captura */}
          <View style={styles.rowLabel}>
            <Text style={styles.label}>Descripción</Text>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Guardar imagen para el cliente"
              onPress={guardarCapturaDescripcion}
              style={styles.iconBtn}
            >
              <MaterialCommunityIcons
                name="camera-outline"
                size={18}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          {/* Texto común (en pantalla) */}
          <Text style={styles.value}>{presupuesto.descripcion}</Text>

          {/* MONTO + EDICIÓN */}
          <View style={styles.rowLabel}>
            <Text style={styles.label}>Monto</Text>

            {canEditMonto && !isEditingMonto && (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Editar monto"
                onPress={startEditMonto}
                style={styles.iconBtn}
              >
                <MaterialCommunityIcons
                  name="pencil-outline"
                  size={18}
                  color={Colors.textSecondary}
                />
              </TouchableOpacity>
            )}
          </View>

          {!isEditingMonto ? (
            <Text style={[styles.value, styles.highlight]}>
              ${presupuesto.monto.toFixed(2)}
            </Text>
          ) : (
            <View style={styles.editMontoRow}>
              <View style={{ flex: 1 }}>
                <InputField
                  value={montoDraft}
                  onChangeText={setMontoDraft}
                  placeholder="Ej: 1500"
                  keyboardType="decimal-pad"
                  autoFocus
                />

                {(!Number.isFinite(montoDraftNumber) ||
                  montoDraftNumber <= 0) && (
                  <Text style={styles.errorText}>Ingresá un monto válido.</Text>
                )}

                {errorMonto ? (
                  <Text style={styles.errorText}>{errorMonto}</Text>
                ) : null}
              </View>

              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Guardar monto"
                onPress={handleGuardarMonto}
                disabled={
                  updatingMonto ||
                  !Number.isFinite(montoDraftNumber) ||
                  montoDraftNumber <= 0
                }
                style={[
                  styles.iconActionBtn,
                  {
                    opacity:
                      updatingMonto ||
                      !Number.isFinite(montoDraftNumber) ||
                      montoDraftNumber <= 0
                        ? 0.5
                        : 1,
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name="check"
                  size={22}
                  color={Colors.textPrimary}
                />
              </TouchableOpacity>

              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Cancelar"
                onPress={cancelEditMonto}
                disabled={updatingMonto}
                style={[
                  styles.iconActionBtn,
                  { opacity: updatingMonto ? 0.5 : 1 },
                ]}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={22}
                  color={Colors.textPrimary}
                />
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.label}>Estado</Text>
          <Text style={[styles.value, { color: estadoColor }]}>
            {presupuesto.estado}
          </Text>
        </View>
      </View>

      <View style={{ height: 90 }} />

      <AnimatedButton
        icon="arrow-back"
        accessibilityLabel="Volver"
        style={styles.fabBack}
        onPress={() => router.back()}
      />

      {nextEstado && (
        <AnimatedButton
          icon={iconName as any}
          accessibilityLabel={`Pasar a ${nextEstado}`}
          iconSize={32}
          iconColor="#fff"
          style={{ ...styles.fabEstado, backgroundColor: nextColor }}
          onPress={handleCambiarEstado}
          loading={updatingEstado}
        />
      )}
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
    alignItems: "center",
    justifyContent: "center",
    marginRight: Layout.spacing.md,
  },
  infoContainer: { flex: 1 },
  productName: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: Layout.spacing.xs,
  },
  rowLabel: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Layout.spacing.xs,
  },
  iconBtn: { padding: 6, borderRadius: 8 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
    marginTop: Layout.spacing.xs,
  },
  value: {
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: Layout.spacing.xs,
  },
  highlight: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.primary,
  },
  editMontoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: Layout.spacing.xs,
  },
  iconActionBtn: {
    marginTop: 6,
    padding: 8,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: "#ff6b6b",
  },
  fabBack: {
    position: "absolute",
    bottom: Layout.spacing.lg,
    left: Layout.spacing.lg,
  },
  fabEstado: {
    position: "absolute",
    bottom: Layout.spacing.lg,
    right: Layout.spacing.lg,
  },

  shotHiddenContainer: {
    position: "absolute",
    left: -9999,
    top: -9999,
    width: 340,
  },
  shotWrap: {
    width: 340,
  },
  shotCard: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  shotHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  shotBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
  },
  shotTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#fff",
  },
  shotSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    fontWeight: "600",
  },
  shotDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    marginVertical: 12,
  },
  shotBody: {
    fontSize: 15,
    lineHeight: 21,
    color: "rgba(255,255,255,0.92)",
  },
  shotFooter: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.10)",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  shotFooterText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "600",
  },
});
