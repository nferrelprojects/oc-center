// src/shared/Card.tsx
import React from "react";
import { View, Text, ViewStyle } from "react-native";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";

cssInterop(MCI, { className: "style" });

type Props = {
  children: React.ReactNode;
  title?: string;
  icon?: React.ComponentProps<typeof MCI>["name"];
  style?: ViewStyle;
};

export default function Card({ children, title, icon, style }: Props) {
  return (
    <View
      className="mx-5 mt-5 rounded-3xl border border-border/60 bg-surface p-5"
      style={{
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        ...(style ?? {}),
      }}
    >
      {title ? (
        <View className="flex-row items-center mb-3">
          {icon ? <MCI name={icon} size={18} className="text-foreground mr-2" /> : null}
          <Text className="text-lg font-display text-foreground">{title}</Text>
        </View>
      ) : null}
      {children}
    </View>
  );
}
