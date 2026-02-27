// app/presupuestos/create.tsx
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import ScreenContainer from "../../components/layout/ScreenContainer";
import AnimatedButton from "../../components/ui/AnimatedButton";
import { Loading } from "../../components/ui/Loading";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { useCreatePresupuesto } from "../../hooks/useCreatePresupuesto";
import { PresupuestoAlta } from "../../models/Presupuesto";

export default function PresupuestoCreateScreen() {
  const router = useRouter();
  const { createPresupuesto, loading } = useCreatePresupuesto();

  const [fecha, setFecha] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [cliente, setCliente] = useState("");
  const [direccion, setDireccion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");

  const handleGuardar = async () => {
    const descripcionTrimmed = descripcion.trim();

    if (!cliente || !direccion || !descripcionTrimmed || !monto) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }

    const montoNum = Number(monto);
    if (isNaN(montoNum)) {
      Alert.alert("Error", "Monto inválido");
      return;
    }

    const presupuesto: PresupuestoAlta = {
      fecha: fecha.toISOString(),
      cliente,
      direccion,
      descripcion: descripcionTrimmed,
      monto: montoNum,
    };

    Alert.alert(
      "Confirmar presupuesto",
      `Cliente: ${cliente}\nDirección: ${direccion}\nFecha: ${fecha.toLocaleDateString()}\nMonto: $${montoNum.toFixed(
        2,
      )}\n\n¿Querés crear este presupuesto?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Confirmar",
          style: "default",
          onPress: async () => {
            try {
              await createPresupuesto(presupuesto);
              Alert.alert("Éxito", "Presupuesto creado correctamente");
              router.back();
            } catch (e: any) {
              Alert.alert(
                "Error",
                e?.message || "No se pudo crear el presupuesto",
              );
            }
          },
        },
      ],
    );
  };

  if (loading) {
    return (
      <ScreenContainer>
        <Loading text="Guardando presupuesto..." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer maxWidth={340} hasHeader style={styles.container}>
      <Text style={styles.label}>Fecha</Text>
      <TouchableOpacity
        style={styles.inputCard}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.inputText}>{fecha.toLocaleDateString()}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={fecha}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          onChange={(_, selectedDate) => {
            setShowDatePicker(Platform.OS === "ios");
            if (selectedDate) setFecha(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>Cliente</Text>
      <TextInput
        placeholder="Nombre del cliente"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={cliente}
        onChangeText={setCliente}
        style={styles.inputCard}
      />

      <Text style={styles.label}>Dirección</Text>
      <TextInput
        placeholder="Dirección del cliente"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={direccion}
        onChangeText={setDireccion}
        style={styles.inputCard}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        placeholder="Detalles del presupuesto"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
        scrollEnabled
        textAlignVertical="top"
        style={[styles.inputCard, styles.multilineInput]}
      />

      <Text style={styles.label}>Monto</Text>
      <TextInput
        placeholder="Monto"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"
        style={styles.inputCard}
      />

      <AnimatedButton
        icon="checkmark"
        iconSize={34}
        style={styles.fab}
        onPress={handleGuardar}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Layout.spacing.sm - 27,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
    marginBottom: Layout.spacing.sm,
    marginTop: Layout.spacing.md,
  },

  inputCard: {
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    fontSize: 16,
    color: "#FFFFFF",
    backgroundColor: Colors.card,
  },

  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  inputText: {
    fontSize: 16,
    color: "#FFFFFF",
  },

  fab: {
    position: "absolute",
    bottom: Layout.spacing.xl + 23,
    left: "50%",
    marginLeft: -25,
  },
});
