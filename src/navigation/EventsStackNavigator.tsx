// src/navigation/EventsStackNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EventsScreen from "../screens/EventsScreen";
import EventDetailScreen from "../screens/EventDetailScreen";
import { useBrandColors } from "../theme/BrandTheme";

export type EventsStackParamList = {
  EventsList: { language?: "en" | "es" } | undefined;
  EventDetail: { eventId: string; language?: "en" | "es" };
};

const Stack = createNativeStackNavigator<EventsStackParamList>();

export default function EventsStackNavigator() {
  const { colors } = useBrandColors();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground, // ✅ ensure contrast on light header
        headerTitleAlign: "left",
        headerTitleStyle: { fontSize: 18, fontFamily: "SpaceGrotesk_600SemiBold" },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
        headerBackTitle: "",
      }}
    >
      <Stack.Screen
        name="EventsList"
        component={EventsScreen}
        options={{ headerTitle: "Events" }}
      />
      <Stack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={{ headerTitle: "Event Details" }}
      />
    </Stack.Navigator>
  );
}
