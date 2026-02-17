import React from "react";
import { StyleSheet, Text } from "react-native";
import { Typography } from "../../constants/typography";

interface AppTitleProps {
  title: string;
}

export const AppTitle: React.FC<AppTitleProps> = ({ title }) => {
  return <Text style={styles.title}>{title}</Text>;
};

const styles = StyleSheet.create({
  title: {
    ...Typography.title,
    fontSize: 22,
    marginVertical: 12,
  },
});
