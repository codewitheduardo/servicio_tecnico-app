import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import ScreenContainer from "../../components/layout/ScreenContainer";
import Section from "../../components/layout/Section";
import AnimatedButton from "../../components/ui/AnimatedButton";
import { Loading } from "../../components/ui/Loading";

import { Colors } from "../../constants/colors";
import { Layout } from "../../constants/layout";
import { useCreateProducto } from "../../hooks/useCreateProducto";
import { ProductoAlta, TipoProducto } from "../../models/Producto";

const TIPOS: TipoProducto[] = ["Camara", "Kit", "DVR", "Cableado"];
const iconMap: Record<TipoProducto, string> = {
  Camara: "camera-outline",
  DVR: "video-outline",
  Kit: "cube-outline",
  Cableado: "network-outline",
};

export default function ProductoCreateScreen() {
  const router = useRouter();
  const { createProducto, loading } = useCreateProducto();

  const [tipo, setTipo] = useState<TipoProducto>("Camara");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const handleGuardar = async () => {
    const descripcionTrimmed = descripcion.trim();

    if (!tipo || !descripcionTrimmed || !precio) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }

    const precioNum = Number(precio);
    if (isNaN(precioNum)) {
      Alert.alert("Error", "Precio inválido");
      return;
    }

    const producto: ProductoAlta = {
      tipo,
      descripcion: descripcionTrimmed,
      precio: precioNum,
    };

    try {
      await createProducto(producto);
      Alert.alert("Éxito", "Producto creado correctamente");
      router.back();
    } catch (e: any) {
      Alert.alert("No se guardó", e.message);
    }
  };

  if (loading) {
    return (
      <ScreenContainer>
        <Loading text="Guardando producto..." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer maxWidth={340} hasHeader>
      <Section title="Preview" style={styles.previewSection}>
        <View style={styles.previewCard}>
          <MaterialCommunityIcons
            name={iconMap[tipo] as any}
            size={36}
            color={Colors.primary}
            style={{ marginRight: Layout.spacing.md }}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.previewTipo}>{tipo}</Text>
            <Text style={styles.previewDesc}>
              {descripcion || "Descripción del producto"}
            </Text>
            <Text style={styles.previewPrecio}>
              {precio ? `$${precio}` : "$0.00"}
            </Text>
          </View>
        </View>
      </Section>

      <Text style={styles.label}>Tipo</Text>
      <TouchableOpacity
        style={styles.inputCard}
        onPress={() => setModalVisible(true)}
      >
        <MaterialCommunityIcons
          name={iconMap[tipo] as any}
          size={28}
          color={Colors.primary}
          style={{ marginRight: Layout.spacing.sm }}
        />
        <Text style={styles.inputText}>{tipo}</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={TIPOS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setTipo(item);
                    setModalVisible(false);
                  }}
                >
                  <View style={styles.tipoRow}>
                    <MaterialCommunityIcons
                      name={iconMap[item] as any}
                      size={24}
                      color={Colors.primary}
                      style={{ marginRight: Layout.spacing.sm }}
                    />
                    <Text style={styles.modalText}>{item}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        placeholder="Descripción del producto"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={descripcion}
        onChangeText={setDescripcion}
        style={[styles.inputCard, styles.multilineInput, { color: "#FFFFFF" }]}
        multiline
      />

      <Text style={styles.label}>Precio</Text>
      <TextInput
        placeholder="Precio"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        style={[styles.inputCard, { color: "#FFFFFF" }]}
      />

      <AnimatedButton
        icon="checkmark"
        accessibilityLabel="Guardar producto"
        style={styles.fab}
        iconSize={34}
        onPress={handleGuardar}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
    marginBottom: Layout.spacing.sm,
    marginTop: Layout.spacing.md,
  },

  inputCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.lg,
    marginBottom: Layout.spacing.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },

  previewSection: {
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
  },

  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  inputText: {
    fontSize: 16,
    color: "#FFFFFF",
  },

  tipoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: Layout.spacing.lg,
  },

  modalContent: {
    backgroundColor: Colors.card,
    borderRadius: Layout.borderRadius.lg,
    maxHeight: 260,
    overflow: "hidden",
  },

  modalItem: {
    padding: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  },

  modalText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },

  previewCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Layout.spacing.sm,
  },

  previewTipo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: Layout.spacing.xs,
  },
  previewDesc: {
    fontSize: 14,
    color: "#FFFFFF",
    marginBottom: Layout.spacing.xs,
  },
  previewPrecio: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  fab: {
    position: "absolute",
    bottom: Layout.spacing.xl + 50,
    left: "50%",
    marginLeft: -25,
  },
});
