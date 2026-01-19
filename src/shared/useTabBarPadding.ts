import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function useTabBarPadding(extra = 0) {
  const tabBarHeight = useBottomTabBarHeight();
  const { bottom } = useSafeAreaInsets();

  const base = tabBarHeight > 0 ? tabBarHeight : bottom;

  return Math.max(0, base + extra);
}
