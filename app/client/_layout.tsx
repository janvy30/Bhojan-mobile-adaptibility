import { MaterialIcons } from "@expo/vector-icons";
import { Slot } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from "react-native-reanimated";

import ClientSidebar from "../../src/components/client/ClientSidebar";
import { RewardsProvider } from "../../src/context/RewardsContext";
import { useDevice } from "../../src/responsive/useDevice";

export default function ClientLayout() {

  const device = useDevice();

  const [open, setOpen] = useState(device !== "mobile");

  const sidebarWidth = useSharedValue(
    device === "mobile" ? 0 : 240
  );

  useEffect(() => {
    if (device === "mobile") {
      sidebarWidth.value = 0;
      setOpen(false);
    } else {
      sidebarWidth.value = 240;
      setOpen(true);
    }
  }, [device]);

  const toggleSidebar = () => {
    if (open) {
      sidebarWidth.value = withTiming(0, { duration: 250 });
    } else {
      sidebarWidth.value = withTiming(240, { duration: 250 });
    }
    setOpen(!open);
  };

  const sidebarStyle = useAnimatedStyle(() => ({
    width: sidebarWidth.value
  }));

  return (
    <RewardsProvider>

      <View
        style={[
          styles.container,
          device === "mobile" && styles.mobileContainer
        ]}
      >

        {/* DESKTOP + TABLET SIDEBAR */}
        {device !== "mobile" && (
          <Animated.View style={[styles.sidebar, sidebarStyle]}>
            <ClientSidebar />
          </Animated.View>
        )}

        {/* MOBILE DRAWER SIDEBAR */}
        {device === "mobile" && (
          <Animated.View
            style={[
              styles.mobileDrawer,
              sidebarStyle
            ]}
          >
            <ClientSidebar />
          </Animated.View>
        )}

        {/* MAIN CONTENT */}
        <View style={styles.content}>

          <TouchableOpacity
            style={styles.menuBtn}
            onPress={toggleSidebar}
          >
            <MaterialIcons name="menu" size={26} color="black" />
          </TouchableOpacity>

          <Slot />

        </View>

      </View>

    </RewardsProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    flexDirection: "row"
  },

  mobileContainer: {
    flexDirection: "column"
  },

  sidebar: {
    height: "100%",
    backgroundColor: "#081f45",
    overflow: "hidden"
  },

  mobileDrawer: {
    position: "absolute",
    zIndex: 1000,
    height: "100%",
    backgroundColor: "#081f45",
    overflow: "hidden"
  },

  content: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f7fb"
  },

  menuBtn: {
    marginBottom: 20
  }

});