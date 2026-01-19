// src/screens/SettingsScreen.tsx
import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, Pressable, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { SettingsStackParamList } from "../navigation/SettingsStackNavigator";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<SettingsStackParamList, "SettingsHome">;

export default function SettingsScreen({ navigation, route }: Props) {
  const initialLang = route.params?.language ?? "en";
  const [language, setLanguage] = useState<"en" | "es">(initialLang);
  const t = useMemo(
    () =>
      ({
        en: {
          title: "Settings",
          general: "GENERAL",
          about: "ABOUT",
          language: "App Language",
          english: "English",
          spanish: "Español",
          notifications: "Enable Event Notifications",
          aboutUs: "About the Center",
          contactInfo: "Contact Information",
          referralForm: "Referral Submission",
          professional: "PROFESSIONAL",
          version: "App Version 1.0.0",
        },
        es: {
          title: "Ajustes",
          general: "GENERAL",
          about: "ACERCA DE",
          language: "Idioma de la Aplicación",
          english: "English",
          spanish: "Español",
          notifications: "Habilitar Notificaciones de Eventos",
          aboutUs: "Acerca del Centro",
          contactInfo: "Información de Contacto",
          referralForm: "Envío de Referencia",
          professional: "PROFESIONAL",
          version: "Versión de la App 1.0.0",
        },
      } as const)[language],
    [language]
  );

  const bottomPad = useTabBarPadding();

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        contentInsetAdjustmentBehavior="never"
      >
        {/* Header */}
        <View className="px-5 py-4 border-b border-border/60 bg-background">
          <Text className="text-xl font-display text-foreground text-center">
            {t.title}
          </Text>
        </View>

        <View className="p-5 gap-y-6">
          {/* General */}
          <SectionLabel>{t.general}</SectionLabel>
          <Card>
            {/* Language row */}
            <Row
              left={
                <View>
                  <Text className="text-base font-sans-semibold text-foreground">
                    {t.language}
                  </Text>
                  <Text className="text-sm text-muted-foreground mt-1">
                    {language === "en" ? t.english : t.spanish}
                  </Text>
                </View>
              }
              right={
                <View className="flex-row items-center">
                  <Text
                    className={`text-sm mr-2 ${
                      language === "en"
                        ? "font-sans-semibold text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    EN
                  </Text>
                  <Switch
                    value={language === "es"}
                    onValueChange={(v) => {
                      const next = v ? "es" : "en";
                      setLanguage(next);
                      navigation.setParams({ language: next });
                    }}
                  />
                  <Text
                    className={`text-sm ml-2 ${
                      language === "es"
                        ? "font-sans-semibold text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    ES
                  </Text>
                </View>
              }
            />
            {/* Notifications */}
            <Row
              left={
                <View>
                  <Text className="text-base font-sans-semibold text-foreground">
                    {t.notifications}
                  </Text>
                  <Text className="text-sm text-muted-foreground mt-1">
                    {language === "en"
                      ? "Get notified about upcoming events"
                      : "Recibir notificaciones sobre próximos eventos"}
                  </Text>
                </View>
              }
              right={<Switch value={false} onValueChange={() => {}} />}
              showDivider={false}
            />
          </Card>

          {/* About */}
          <SectionLabel>{t.about}</SectionLabel>
          <Card>
            <NavRow
              icon="information-outline"
              title={t.aboutUs}
              onPress={() => navigation.navigate("About", { language })}
            />
            <NavRow
              icon="phone-outline"
              title={t.contactInfo}
              onPress={() => navigation.navigate("Contact", { language })}
              showDivider={false}
            />
          </Card>

          {/* Professional */}
          <SectionLabel>{t.professional}</SectionLabel>
          <Card>
            <NavRow
              icon="file-document-outline"
              title={t.referralForm}
              subtitle={
                language === "en"
                  ? "For 211 and clinic staff"
                  : "Para personal de 211 y clínicas"
              }
              onPress={() =>
                navigation.navigate("ReferralForm", { language })
              }
              showDivider={false}
            />
          </Card>

          {/* Version */}
          <View className="items-center pt-8">
            <Text className="text-sm text-muted-foreground">{t.version}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* helpers */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Text className="text-[11px] font-sans-semibold tracking-[3px] text-muted-foreground px-1 uppercase">
      {children}
    </Text>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <View className="rounded-3xl border border-border/60 bg-surface overflow-hidden">
      {children}
    </View>
  );
}

function Row({
  left,
  right,
  showDivider = true,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  showDivider?: boolean;
}) {
  return (
    <View
      className={`px-4 py-4 flex-row items-center justify-between ${
        showDivider ? "border-b border-border/60" : ""
      }`}
    >
      {left}
      {right}
    </View>
  );
}

function NavRow({
  icon,
  title,
  subtitle,
  onPress,
  showDivider = true,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  title: string;
  subtitle?: string;
  onPress: () => void;
  showDivider?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`px-4 py-4 active:opacity-80 ${
        showDivider ? "border-b border-border/60" : ""
      }`}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <MCI name={icon} size={20} className="text-primary mr-3" />
          <View>
            <Text className="text-base font-sans-semibold text-foreground">
              {title}
            </Text>
            {subtitle ? (
              <Text className="text-sm text-muted-foreground">{subtitle}</Text>
            ) : null}
          </View>
        </View>
        <MCI name="chevron-right" size={20} className="text-muted-foreground" />
      </View>
    </Pressable>
  );
}
