import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/colors";
import { Typography } from "../../constants/typography";
import { Badge } from "../ui/Badge";

export type BudgetStatus = "nuevo" | "pendiente" | "completado";

interface BudgetCardProps {
  id: number;
  clientName: string;
  total: number;
  status: BudgetStatus;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({
  clientName,
  total,
  status,
}) => {
  const statusColor =
    status === "nuevo"
      ? Colors.accent
      : status === "pendiente"
        ? Colors.secondary
        : Colors.primary;

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={Typography.title}>{clientName}</Text>
        <Text style={Typography.subtitle}>Total: ${total}</Text>
      </View>
      <Badge label={status.toUpperCase()} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 10,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
});
