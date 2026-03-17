import { Platform, useWindowDimensions } from "react-native";

export type Device = "mobile" | "tablet" | "desktop";

export function useDevice(): Device {
  const { width } = useWindowDimensions();

  if (Platform.OS === "web") {
    if (width < 768) return "mobile";
    if (width < 1100) return "tablet";
    return "desktop";
  }

  if (width >= 900) return "tablet";

  return "mobile";
}