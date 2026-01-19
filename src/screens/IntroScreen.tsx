import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { RootStackParamList } from "../navigation/RootNavigator";
import Container from "../shared/Container";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<RootStackParamList, "Intro">;

export default function IntroScreen({ navigation }: Props) {
  const goNext = () => navigation.replace("Tabs");

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScreenBackground />
      <Container className="flex-1">
        <View className="flex-1 justify-between py-10">
          <View className="items-center gap-y-5">
            <View className="rounded-[28px] border border-border/60 bg-surface px-6 py-6">
              <Image
                source={require("../../assets/lgbt-center-orange-county-logo.png")}
                resizeMode="contain"
                style={{ width: 150, height: 150 }}
                accessibilityLabel="LGBTQ Center OC"
              />
            </View>
            <View className="items-center gap-y-2">
              <Text className="text-3xl font-display text-foreground text-center">
                LGBTQ Center OC
              </Text>
              <Text className="text-muted-foreground text-center text-base">
                50 years strong, building community care across Orange County.
              </Text>
            </View>
          </View>

          <View className="gap-y-3">
            <Pressable
              onPress={goNext}
              className="rounded-2xl bg-primary px-5 py-4 items-center active:opacity-90"
              accessibilityRole="button"
              accessibilityLabel="Create account"
            >
              <Text className="text-primary-foreground text-base font-sans-semibold">
                Create Account
              </Text>
            </Pressable>

            <Pressable
              onPress={goNext}
              className="rounded-2xl border border-border/70 bg-surface px-5 py-4 items-center active:opacity-90"
              accessibilityRole="button"
              accessibilityLabel="Log in"
            >
              <Text className="text-foreground text-base font-sans-semibold">
                Log In
              </Text>
            </Pressable>

            <Pressable
              onPress={goNext}
              className="rounded-2xl bg-surface-2 px-5 py-4 items-center active:opacity-90"
              accessibilityRole="button"
              accessibilityLabel="Continue as guest"
            >
              <Text className="text-foreground text-base font-sans-semibold">
                Continue as Guest
              </Text>
            </Pressable>

            <Text className="text-xs text-muted-foreground text-center">
              You can explore the app without creating an account.
            </Text>
          </View>
        </View>
      </Container>
    </SafeAreaView>
  );
}
