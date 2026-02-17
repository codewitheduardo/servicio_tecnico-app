import React from "react";
import { FlatList, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";
import { ProductCard, ProductType } from "../cards/ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  type: ProductType;
}

interface ProductListProps {
  data: Product[];
}

export const ProductList: React.FC<ProductListProps> = ({ data }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductCard {...item} />}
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
