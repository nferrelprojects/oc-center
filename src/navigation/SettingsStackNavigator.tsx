// src/navigation/SettingsStackNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useBrandColors } from "../theme/BrandTheme";
import SettingsScreen from "../screens/SettingsScreen";
import ReferralFormScreen from "../screens/ReferralFormScreen";
import AboutScreen from "../screens/AboutScreen";
import ContactScreen from "../screens/ContactScreen";

export type SettingsStackParamList = {
  SettingsHome: { language?: "en" | "es" } | undefined;
  ReferralForm: { language?: "en" | "es" } | undefined;
  About: { language?: "en" | "es" } | undefined;
  Contact: { language?: "en" | "es" } | undefined;
};

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export default function SettingsStackNavigator() {
  const { colors } = useBrandColors();
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitle: "",
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground, // ✅ fix
        headerShadowVisible: false,
        headerBackTitleVisible: false,
        contentStyle: { backgroundColor: colors.background },
        headerTitleStyle: { fontSize: 18, fontFamily: "SpaceGrotesk_600SemiBold" },
      }}
    >
      <Stack.Screen name="SettingsHome" component={SettingsScreen} />
      <Stack.Screen name="ReferralForm" component={ReferralFormScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Contact" component={ContactScreen} />
    </Stack.Navigator>
  );
}
