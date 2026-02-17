import React from "react";
import { FlatList, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";
import { BudgetCard, BudgetStatus } from "../cards/BudgetCard";

interface Budget {
  id: number;
  clientName: string;
  total: number;
  status: BudgetStatus;
}

interface BudgetListProps {
  data: Budget[];
}

export const BudgetList: React.FC<BudgetListProps> = ({ data }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <BudgetCard {...item} />}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
    backgroundColor: Colors.background,
  },
});
