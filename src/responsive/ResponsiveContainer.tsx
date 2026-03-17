import { ScrollView, StyleSheet } from "react-native";
import { useDevice } from "./useDevice";

export default function ResponsiveContainer({ children }: any) {
  const device = useDevice();

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[
        styles.base,
        device === "mobile" && styles.mobile,
        device === "tablet" && styles.tablet,
        device === "desktop" && styles.desktop
      ]}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F8FAFC"
  },
  base: {
    width: "100%",
    alignSelf: "center"
  },
  mobile: {
    padding: 12,
    maxWidth: 600
  },
  tablet: {
    padding: 18,
    maxWidth: 900
  },
  desktop: {
    padding: 24,
    maxWidth: 1300
  }
});