import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../constants/colors";
import { Typography } from "../../constants/typography";

interface FilterBarProps {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  options,
  selected,
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[
            styles.button,
            selected === option && { backgroundColor: Colors.primary },
          ]}
          onPress={() => onSelect(option)}
        >
          <Text
            style={[Typography.body, selected === option && { color: "#FFF" }]}
          >
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginVertical: 8,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: Colors.card,
    borderRadius: 8,
    marginRight: 8,
  },
});
