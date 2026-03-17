import { View } from "react-native";
import { useDevice } from "./useDevice";

export default function createResponsiveScreen(
  DesktopComponent: any,
  TabletComponent?: any,
  MobileComponent?: any
) {
  return function ResponsiveScreen(props: any) {
    const device = useDevice();

    if (device === "mobile" && MobileComponent)
      return <MobileComponent {...props} />;

    if (device === "tablet" && TabletComponent)
      return <TabletComponent {...props} />;

    return <DesktopComponent {...props} />;
  };
}