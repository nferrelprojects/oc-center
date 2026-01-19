import React from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useBrandColors } from "../theme/BrandTheme";

export default function ScreenBackground() {
  const { colors } = useBrandColors();

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={[colors.background, colors.surface2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View className="absolute -top-24 -right-10 h-56 w-56 rounded-full bg-primary/10" />
      <View className="absolute bottom-8 -left-16 h-48 w-48 rounded-full bg-accent/70" />
    </View>
  );
}
