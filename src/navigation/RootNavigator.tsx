// src/navigation/RootNavigator.tsx
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import IntroScreen from "../screens/IntroScreen";
import ProgramsStackNavigator from "./ProgramsStackNavigator";
import EventsStackNavigator from "./EventsStackNavigator";
import InvolvedStackNavigator from "./InvolvedStackNavigator";
import SettingsStackNavigator from "./SettingsStackNavigator";
import { useBrandColors } from "../theme/BrandTheme";

export type RootStackParamList = {
  Intro: undefined;
  Tabs: undefined;
};

export type TabParamList = {
  Home: { language?: "en" | "es" } | undefined;
  Programs: { language?: "en" | "es" } | undefined;
  Events: { language?: "en" | "es" } | undefined;
  Involved: { language?: "en" | "es" } | undefined;
  Settings: { language?: "en" | "es" } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  const { colors } = useBrandColors();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground, // ✅ fix for contrast
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.barBackground,
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: -6 },
          height: 64,
        },
        tabBarItemStyle: { paddingTop: 6, paddingBottom: 6 },
        tabBarLabelStyle: { fontSize: 11, fontFamily: "SpaceGrotesk_600SemiBold" },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        initialParams={{ language: "en" }}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Programs"
        component={ProgramsStackNavigator}
        initialParams={{ language: "en" }}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="view-list-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Events"
        component={EventsStackNavigator}
        initialParams={{ language: "en" }}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="calendar-month-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Involved"
        component={InvolvedStackNavigator}
        initialParams={{ language: "en" }}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="hand-heart-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStackNavigator}
        initialParams={{ language: "en" }}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cog-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => {
  const { colors } = useBrandColors();
  return (
    <Stack.Navigator
      initialRouteName="Intro"
      screenOptions={{
        headerTitle: "",
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground, // ✅ fix
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Intro" component={IntroScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
