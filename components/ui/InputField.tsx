import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { Colors } from "../../constants/colors";

interface InputFieldProps extends TextInputProps {}

export const InputField: React.FC<InputFieldProps> = (props) => {
  return <TextInput style={styles.input} {...props} />;
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: Colors.card,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    fontSize: 14,
    color: Colors.textPrimary,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
});
