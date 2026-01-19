// src/navigation/ProgramsStackNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProgramsScreen from "../screens/ProgramsScreen";
import ProgramDetailScreen from "../screens/ProgramDetailScreen";
import { useBrandColors } from "../theme/BrandTheme";

export type ProgramsStackParamList = {
  ProgramsList: { language?: "en" | "es" } | undefined;
  ProgramDetail: { programId: string; language?: "en" | "es" };
};

const Stack = createNativeStackNavigator<ProgramsStackParamList>();

export default function ProgramsStackNavigator() {
  const { colors } = useBrandColors();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground, // ✅ fix
        headerTitleAlign: "left",
        headerTitleStyle: { fontSize: 18, fontFamily: "SpaceGrotesk_600SemiBold" },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
        headerBackTitle: "",
      }}
    >
      <Stack.Screen
        name="ProgramsList"
        component={ProgramsScreen}
        options={{ headerTitle: "Programs & Services" }}
      />
      <Stack.Screen
        name="ProgramDetail"
        component={ProgramDetailScreen}
        options={{ headerTitle: "Program Details" }}
      />
    </Stack.Navigator>
  );
}
