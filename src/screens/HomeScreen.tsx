// src/screens/HomeScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ImageBackground,
  Pressable,
  GestureResponderEvent,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { TabParamList } from "../navigation/RootNavigator";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import { LinearGradient } from "expo-linear-gradient";
import NeedHelpModal from "../components/NeedHelpModal";
import Container from "../shared/Container";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = BottomTabScreenProps<TabParamList, "Home">;

const content = {
  en: {
    welcome: "Welcome to the LGBTQ Center OC – Here for the Community",
    tagline: "50 Years Strong and Changing Our Narrative Together",
    programs: { title: "Programs", subtitle: "Explore services & support groups" },
    events: { title: "Events", subtitle: "Upcoming events & calendar" },
    getInvolved: { title: "Get Involved", subtitle: "Volunteer, donate, support" },
    donate: { title: "Donate", subtitle: "Support our mission" },
    highlights: {
      title: "Latest News",
      items: [
        "Upcoming Event: Indigo Ball 2025 – April 26",
        "Latest News: Youth Convening 2025",
      ],
    },
  },
  es: {
    welcome: "Bienvenido al Centro LGBTQ OC – Aquí para la Comunidad",
    tagline: "50 Años Fuertes y Cambiando Nuestra Narrativa Juntos",
    programs: { title: "Programas", subtitle: "Servicios y grupos de apoyo" },
    events: { title: "Eventos", subtitle: "Próximos eventos y calendario" },
    getInvolved: { title: "Participa", subtitle: "Voluntariado, donaciones, apoyo" },
    donate: { title: "Donar", subtitle: "Apoya nuestra misión" },
    highlights: {
      title: "Últimas Noticias",
      items: [
        "Próximo Evento: Baile Índigo 2025 – 26 de Abril",
        "Últimas Noticias: Convención Juvenil 2025",
      ],
    },
  },
} as const;

export default function HomeScreen({ navigation, route }: Props) {
  const [open, setOpen] = useState(false);
  const language = route.params?.language ?? "en";
  const t = content[language];

  const bottomPad = useTabBarPadding(8);

  return (
    <SafeAreaView edges={["top","left","right","bottom"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        scrollIndicatorInsets={{ bottom: bottomPad }}
      >
        {/* Hero */}
        <ImageBackground
          source={{
            uri:
              "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
          }}
          resizeMode="cover"
          className="w-full h-[46%]"
        >
          <LinearGradient
            colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.6)"]}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            className="flex-1 justify-end"
          >
            <View className="px-5 pb-7">
              <View className="self-start mb-3 rounded-full bg-primary/90 px-3 py-1">
                <Text className="text-primary-foreground text-[11px] font-sans-semibold">
                  {t.tagline}
                </Text>
              </View>
              <Text className="text-3xl font-display text-white leading-tight">
                {t.welcome}
              </Text>
            </View>
          </LinearGradient>
        </ImageBackground>


        {/* Quick Actions */}
        <Section className="pt-5">
          <SectionTitle>Explore</SectionTitle>
          <GridTwo>
            <QuickLinkCard
              icon="account-group"
              title={t.programs.title}
              subtitle={t.programs.subtitle}
              onPress={() => navigation.navigate("Programs", { language })}
            />
            <QuickLinkCard
              icon="calendar-month"
              title={t.events.title}
              subtitle={t.events.subtitle}
              onPress={() => navigation.navigate("Events", { language })}
            />
            <QuickLinkCard
              icon="hand-heart"
              title={t.getInvolved.title}
              subtitle={t.getInvolved.subtitle}
              onPress={() => navigation.navigate("Involved", { language })}
            />
            <QuickLinkCard
              icon="cash-multiple"
              title={t.donate.title}
              subtitle={t.donate.subtitle}
              onPress={() => navigation.navigate("Involved", { language })}
            />
          </GridTwo>
        </Section>
        <Container className="my-5">
          <Pressable
            onPress={() => setOpen(true)}
            className="flex-row items-center justify-center rounded-2xl bg-primary px-5 py-4 active:opacity-90"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 6 },
            }}
          >
            <MCI name="shield-heart-outline" size={20} className="text-primary-foreground mr-2" />
            <Text className="text-primary-foreground text-base font-sans-semibold">
              Need Help?
            </Text>
          </Pressable>
        </Container>


        <NeedHelpModal
          isOpen={open}
          onClose={() => setOpen(false)}
          language="en" // or "es"
        />
        {/* Highlights — styled like your example (left accent bar + dot) */}
        <Section>
          <SectionTitle>{t.highlights.title}</SectionTitle>

          {t.highlights.items.map((item, idx) => (
            <Pressable
              key={idx}
              className="relative mb-3 rounded-2xl border border-border/60 bg-surface"
              android_ripple={{ color: "#00000014", borderless: false }}
              accessibilityRole="button"
              accessibilityLabel={item}
              onPress={() => navigation.navigate("Events", { language })}
              hitSlop={8}
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.08,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
              }}
            >
              {/* left accent bar */}
              <View className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary rounded-l-2xl" />

              <View className="p-4 pl-5">
                <View className="flex-row items-start">
                  <View className="mt-2 mr-3 h-2 w-2 rounded-full bg-primary" />
                  <Text className="flex-1 text-sm text-foreground/80 leading-relaxed">
                    {item}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Helpers ---------- */

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Container className={["mt-4", className].filter(Boolean).join(" ")}>
      {children}
    </Container>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text className="text-[11px] font-sans-semibold tracking-[3px] text-muted-foreground mb-3 uppercase">
      {children}
    </Text>
  );
}

function GridTwo({ children }: { children: React.ReactNode }) {
  return <View className="flex-row flex-wrap -mx-2">{children}</View>;
}

function Half({ children }: { children: React.ReactNode }) {
  return <View className="w-1/2 px-2 mb-4">{children}</View>;
}

function QuickLinkCard({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  title: string;
  subtitle: string;
  onPress: (e: GestureResponderEvent) => void;
}) {
  return (
    <Half>
      <Pressable
        onPress={onPress}
        className="rounded-3xl border border-border/60 bg-surface p-4 active:opacity-90"
        android_ripple={{ color: "#00000014", borderless: false }}
        accessibilityRole="button"
        accessibilityLabel={title}
        hitSlop={8}
        style={{
          minHeight: 110,
          elevation: 2,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },
        }}
      >
        <View className="gap-y-3">
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
            <MCI name={icon} size={24} className="text-primary" />
          </View>
          <View>
            <Text className="text-base font-sans-semibold text-foreground">{title}</Text>
            <Text className="mt-1 text-xs text-muted-foreground leading-relaxed">{subtitle}</Text>
          </View>
        </View>
      </Pressable>
    </Half>
  );
}
