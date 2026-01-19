// screens/GetInvolvedScreen.tsx
import React, { useCallback, useLayoutEffect } from "react";
import { View, Text, Image, Pressable, ScrollView, Linking } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { InvolvedStackParamList } from "../navigation/InvolvedStackNavigator";
import Container from "../shared/Container";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<InvolvedStackParamList, "InvolvedHome">;

const copy = {
  en: {
    title: "Get Involved",
    subtitle: "Make a Difference!",
    intro:
      "Whether you donate, volunteer, or participate in our events, you directly help Orange County's LGBTQ community.",
    volunteer: {
      title: "Volunteer",
      desc: "Contribute your time and skills — see opportunities and sign up.",
      cta: "Join Our Team",
    },
    donate: { title: "Donate", desc: "Support our programs — every gift makes an impact.", cta: "Donate Now" },
    events: { title: "Events & Fundraisers", desc: "Attend events like Indigo Ball and show your support." },
    careers: { title: "Careers", desc: "Work with us — see open roles and internships." },
    otherWays: "Other Ways to Get Involved",
  },
  es: {
    title: "Participa",
    subtitle: "¡Haz la Diferencia!",
    intro:
      "Ya sea que dones, seas voluntario o participes en nuestros eventos, ayudas directamente a la comunidad LGBTQ del Condado de Orange.",
    volunteer: {
      title: "Voluntariado",
      desc: "Contribuye con tu tiempo y habilidades — ve oportunidades y regístrate.",
      cta: "Únete a Nuestro Equipo",
    },
    donate: { title: "Donar", desc: "Apoya nuestros programas — cada donación tiene impacto.", cta: "Donar Ahora" },
    events: { title: "Eventos y Recaudación", desc: "Asiste a eventos como el Baile Índigo y muestra tu apoyo." },
    careers: { title: "Carreras", desc: "Trabaja con nosotros — ve vacantes e internados." },
    otherWays: "Otras Formas de Participar",
  },
} as const;

export default function GetInvolvedScreen({ navigation, route }: Props) {
  const lang: "en" | "es" = route.params?.language ?? "en";
  const t = copy[lang];
  const bottomPad = useTabBarPadding();

  useLayoutEffect(() => {
    navigation.setOptions({ title: t.title });
  }, [navigation, t.title]);

  const goVolunteer = useCallback(() => navigation.navigate("VolunteerForm", { language: lang }), [navigation, lang]);
  const goDonate = useCallback(() => navigation.navigate("Donate", { language: lang }), [navigation, lang]);
  const goEvents = useCallback(() => navigation.getParent()?.navigate("Events" as never), [navigation]);
  const openCareers = useCallback(() => Linking.openURL("https://www.lgbtqcenteroc.org/").catch(() => {}), []);

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        <Container>
          {/* gap-y instead of space-y */}
          <View className="py-6 gap-y-8">
            {/* Header */}
            <View className="items-center gap-y-1">
              <Text className="text-2xl font-display text-foreground" accessibilityRole="header">
                {t.title}
              </Text>
              <Text className="text-lg font-sans-semibold text-primary">{t.subtitle}</Text>
            </View>

            {/* Hero */}
            <View className="overflow-hidden rounded-3xl border border-border/60 bg-surface">
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=80",
                }}
                resizeMode="cover"
                style={{ width: "100%", height: 200 }}
                accessibilityIgnoresInvertColors
                accessibilityRole="image"
                accessibilityLabel={t.title}
              />
            </View>

            {/* Intro */}
            <View>
              <Text className="text-center text-foreground/80 leading-relaxed">
                {t.intro}
              </Text>
            </View>

            {/* Primary actions */}
            <View className="gap-y-4">
              <PrimaryAction
                onPress={goVolunteer}
                bgClass="bg-foreground"
                icon="account-group-outline"
                title={t.volunteer.title}
                subtitle={t.volunteer.cta}
                accessibilityHint={t.volunteer.cta}
                iconTint="text-primary-foreground"
                titleTint="text-primary-foreground"
                subtitleTint="text-primary-foreground/80"
              />

              <PrimaryAction
                onPress={goDonate}
                bgClass="bg-primary"
                icon="heart-outline"
                title={t.donate.title}
                subtitle={t.donate.cta}
                accessibilityHint={t.donate.cta}
                iconTint="text-primary-foreground"
                titleTint="text-primary-foreground"
                subtitleTint="text-primary-foreground/90"
              />
            </View>

            {/* Other involvement */}
            <View className="gap-y-4">
              <Text className="text-lg font-sans-semibold text-foreground">
                {t.otherWays}
              </Text>

              <RowCard icon="calendar-month-outline" title={t.events.title} desc={t.events.desc} onPress={goEvents} />
              <RowCard icon="briefcase-outline" title={t.careers.title} desc={t.careers.desc} onPress={openCareers} />
            </View>

            {/* Impact statement */}
            <View>
              <View className="rounded-3xl border border-border/60 bg-surface p-5 items-center gap-y-2">
                <MCI name="heart" size={28} className="text-primary" />
                <Text className="text-center text-foreground/90 font-sans-semibold leading-relaxed">
                  {lang === "en"
                    ? "Volunteers are the backbone of the LGBTQ Center OC — we're excited to have you on our team!"
                    : "¡Los voluntarios son la columna vertebral del Centro LGBTQ OC — nos emociona tenerte en el equipo!"}
                </Text>
              </View>
            </View>
          </View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
}

function PrimaryAction({
  onPress,
  bgClass,
  icon,
  title,
  subtitle,
  accessibilityHint,
  iconTint,
  titleTint,
  subtitleTint,
}: {
  onPress: () => void;
  bgClass: string;
  icon: React.ComponentProps<typeof MCI>["name"];
  title: string;
  subtitle: string;
  accessibilityHint: string;
  iconTint: string;
  titleTint: string;
  subtitleTint: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-3xl ${bgClass} px-5 py-5 active:opacity-90 min-h-14`}
      android_ripple={{ color: "#00000014" }}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={accessibilityHint}
      hitSlop={8}
      style={{
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <MCI name={icon} size={28} className={`${iconTint} mr-3`} />
          <View>
            <Text className={`text-base font-sans-semibold ${titleTint}`}>{title}</Text>
            <Text className={`text-xs mt-0.5 ${subtitleTint}`}>{subtitle}</Text>
          </View>
        </View>
        <MCI name="chevron-right" size={22} className={iconTint} />
      </View>
    </Pressable>
  );
}

const RowCard = React.memo(function RowCard({
  icon,
  title,
  desc,
  onPress,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  title: string;
  desc: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-3xl border border-border/60 bg-surface p-5 active:opacity-90 min-h-14"
      android_ripple={{ color: "#00000014" }}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={desc}
      hitSlop={8}
      style={{
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      }}
    >
      <View className="flex-row items-center">
        <MCI name={icon} size={26} className="text-primary mr-3" />
        <View className="flex-1">
          <Text className="font-sans-semibold text-foreground">{title}</Text>
          <Text className="text-xs text-foreground/70 mt-0.5">{desc}</Text>
        </View>
        <MCI name="chevron-right" size={20} className="text-muted-foreground" />
      </View>
    </Pressable>
  );
});
