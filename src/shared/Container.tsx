// shared/Container.tsx
import React from "react";
import { View, ViewProps } from "react-native";

/**
 * Centers content with safe, responsive width while keeping system paddings minimal.
 * Works with NativeWind utility classes via `className` prop.
 */
export default function Container({ children, className, ...rest }: ViewProps & { className?: string }) {
  return (
    <View className={["px-5 w-full self-center", "max-w-[720px]", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </View>
  );
}
