import { Colors } from "./colors";

export const Typography = {
  title: { fontFamily: "Roboto-Bold", fontSize: 18, color: Colors.textPrimary },
  subtitle: {
    fontFamily: "Roboto-Medium",
    fontSize: 16,
    color: Colors.textSecondary,
  },
  body: {
    fontFamily: "Roboto-Regular",
    fontSize: 14,
    color: Colors.textPrimary,
  },
  button: { fontFamily: "Roboto-Bold", fontSize: 16, color: "#FFF" },
} as const;
