// screens/DonateScreen.tsx
import React, { useCallback, useLayoutEffect } from "react";
import { View, Text, Image, Pressable, ScrollView, Alert, AccessibilityInfo, Linking } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { InvolvedStackParamList } from "../navigation/InvolvedStackNavigator";
import { useReducedMotion } from "../shared/useReducedMotion";
import Container from "../shared/Container";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<InvolvedStackParamList, "Donate">;

const DONATION_URL = "https://www.lgbtqcenteroc.org/donate-now/";

const copy = {
  en: {
    title: "Donate",
    hero: "Stronger Together",
    thankYou: "Thank you for considering a gift to the LGBTQ Center OC!",
    secureMessage: "You will be directed to our secure donation page.",
    appeal:
      "All donations directly fund our programs and services, empowering and supporting our LGBTQ+ community.",
    impact:
      "Your generosity ensures access to mental health resources, youth leadership initiatives, transgender support services, free HIV/STI testing, and advocacy for a more inclusive society.",
    donateNow: "Donate Now",
    otherWays: "Other Ways to Give",
    member: "Become a Member",
    mail: "Donate by Mail",
    corp: "Corporate Giving",
    copyAddress: "Copy address",
    copied: "Address copied",
    mailAddress: "LGBTQ Center OC\n1605 N. Spurgeon St\nSanta Ana, CA 92701",
  },
  es: {
    title: "Donar",
    hero: "Más Fuertes Juntos",
    thankYou: "¡Gracias por considerar un regalo al Centro LGBTQ OC!",
    secureMessage: "Serás dirigido a nuestra página segura de donaciones.",
    appeal:
      "Todas las donaciones financian directamente nuestros programas y servicios, empoderando y apoyando a nuestra comunidad LGBTQ+.",
    impact:
      "Tu generosidad asegura recursos de salud mental, liderazgo juvenil, apoyo trans, pruebas gratuitas de VIH/ITS y advocacy por una sociedad más inclusiva.",
    donateNow: "Donar Ahora",
    otherWays: "Otras Formas de Dar",
    member: "Convertirse en Miembro",
    mail: "Donar por Correo",
    corp: "Donaciones Corporativas",
    copyAddress: "Copiar dirección",
    copied: "Dirección copiada",
    mailAddress: "Centro LGBTQ OC\n1605 N. Spurgeon St\nSanta Ana, CA 92701",
  },
} as const;

export default function DonateScreen({ route, navigation }: Props) {
  const lang: "en" | "es" = route.params?.language ?? "en";
  const t = copy[lang];
  const bottomPad = useTabBarPadding();
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    navigation.setOptions({ title: t.title });
  }, [navigation, t.title]);

  const handleDonate = useCallback(async () => {
    AccessibilityInfo.announceForAccessibility?.(t.secureMessage);
    const url = DONATION_URL;

    try {
      if (!reduceMotion) {
        try {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } catch {}
      }
      const result = await WebBrowser.openBrowserAsync(url, {
        enableBarCollapsing: true,
        readerMode: false,
        dismissButtonStyle: "done",
      });
      if (result.type === "dismiss") {
        AccessibilityInfo.announceForAccessibility?.("Browser closed");
      }
    } catch {
      try {
        await Linking.openURL(url);
      } catch {
        Alert.alert("Unable to open donation page");
      }
    }
  }, [reduceMotion, t.secureMessage]);

  const handleCopyAddress = useCallback(async () => {
    await Clipboard.setStringAsync(t.mailAddress);
    AccessibilityInfo.announceForAccessibility?.(t.copied);
    Alert.alert(t.copied);
  }, [t.mailAddress, t.copied]);

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        <Container>
          {/* Use gap utilities to create vertical rhythm */}
          <View className="py-6 gap-y-8">
            {/* Hero */}
            <View className="overflow-hidden rounded-3xl border border-border/60 bg-surface">
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=80",
                }}
                resizeMode="cover"
                style={{ width: "100%", height: 220 }}
                accessibilityIgnoresInvertColors
                accessibilityRole="image"
                accessibilityLabel={t.title}
              />
              <View className="absolute inset-0 items-center justify-center bg-black/35 px-6">
                <Text className="text-3xl font-display text-white">{t.hero}</Text>
              </View>
            </View>

            {/* Copy */}
            <View className="gap-y-6">
              <Text className="text-center text-primary font-sans-semibold" accessibilityRole="header">
                {t.thankYou}
              </Text>

              <Text className="text-foreground/85 leading-relaxed">{t.appeal}</Text>

              <View className="rounded-2xl border border-border/60 bg-surface p-5">
                <Text className="text-primary/90 leading-relaxed">{t.impact}</Text>
              </View>

              <Pressable
                onPress={handleDonate}
                className="rounded-2xl bg-primary py-4 items-center min-h-14 active:opacity-90"
                android_ripple={{ color: "#00000014" }}
                accessibilityRole="button"
                accessibilityHint={t.secureMessage}
                accessibilityLabel={t.donateNow}
                hitSlop={8}
              >
                <Text className="text-lg font-sans-semibold text-primary-foreground">{t.donateNow}</Text>
              </Pressable>
            </View>

            {/* Other ways */}
            <View className="gap-y-4">
              <Text className="text-lg font-sans-semibold text-foreground">{t.otherWays}</Text>

              <OtherGivingOption
                title={t.member}
                desc={lang === "en" ? "Join for ongoing support" : "Únete para apoyo continuo"}
                icon="account-heart-outline"
              />
              <OtherGivingOption
                title={t.mail}
                desc={t.mailAddress}
                icon="email-outline"
                rightAction={{ label: t.copyAddress, onPress: handleCopyAddress }}
              />
              <OtherGivingOption
                title={t.corp}
                desc={lang === "en" ? "Sponsorship & partnerships" : "Patrocinios y alianzas"}
                icon="handshake-outline"
              />
            </View>
          </View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
}

const OtherGivingOption = React.memo(function OtherGivingOption({
  title,
  desc,
  icon,
  rightAction,
}: {
  title: string;
  desc: string;
  icon: React.ComponentProps<typeof MCI>["name"];
  rightAction?: { label: string; onPress: () => void };
}) {
  return (
    <View className="rounded-3xl border border-border/60 bg-surface p-5">
      <View className="flex-row items-start">
        <MCI name={icon} size={22} className="text-primary mr-3 mt-0.5" />
        <View className="flex-1">
          <Text className="font-sans-semibold text-foreground">{title}</Text>
          <Text className="text-sm text-foreground/75 mt-1 whitespace-pre-line leading-relaxed">{desc}</Text>
        </View>
        {rightAction && (
          <Pressable
            onPress={rightAction.onPress}
            className="ml-3 rounded-xl bg-surface-2 px-3 py-2 active:opacity-90 min-h-10 items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel={rightAction.label}
            hitSlop={8}
          >
            <Text className="text-foreground text-xs font-sans-semibold">{rightAction.label}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
});
