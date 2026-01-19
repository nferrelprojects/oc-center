// src/navigation/InvolvedStackNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useBrandColors } from "../theme/BrandTheme";
import GetInvolvedScreen from "../screens/GetInvolvedScreen";
import DonateScreen from "../screens/DonateScreen";
import VolunteerFormScreen from "../screens/VolunteerFormScreen";

export type InvolvedStackParamList = {
  InvolvedHome: { language?: "en" | "es" } | undefined;
  Donate: { language?: "en" | "es" } | undefined;
  VolunteerForm: { language?: "en" | "es" } | undefined;
};

const Stack = createNativeStackNavigator<InvolvedStackParamList>();

export default function InvolvedStackNavigator() {
  const { colors } = useBrandColors();

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitle: "",
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground, // ✅ contrast on both themes
        headerShadowVisible: false,
        headerBackTitleVisible: false,
        contentStyle: { backgroundColor: colors.background },
        headerTitleStyle: { fontSize: 18, fontFamily: "SpaceGrotesk_600SemiBold" },
      }}
    >
      <Stack.Screen name="InvolvedHome" component={GetInvolvedScreen} />
      <Stack.Screen name="Donate" component={DonateScreen} />
      <Stack.Screen name="VolunteerForm" component={VolunteerFormScreen} />
    </Stack.Navigator>
  );
}
