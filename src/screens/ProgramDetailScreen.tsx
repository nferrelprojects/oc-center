// src/screens/ProgramDetailScreen.tsx
import React, { useMemo, useState, memo } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Linking,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ProgramsStackParamList } from "../navigation/ProgramsStackNavigator";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<ProgramsStackParamList, "ProgramDetail">;
type Lang = "en" | "es";

type ProgramDetail = {
  title: string;
  tagline: string;
  description: string;
  schedule: string;
  location: string;
  contact?: string;
  phone?: string;
  cost?: string;
  cta: string;
  image: string;
};

const details: Record<Lang, Partial<Record<string, ProgramDetail>>> = {
  en: {
    "hiv-sti": {
      title: "HIV & STI Testing and Prevention",
      tagline: "Free, confidential testing in a supportive environment",
      description:
        "We offer free, confidential HIV testing in a comfortable, non-judgmental environment. Our trained staff provides pre- and post-test counseling. We also offer STI testing and education about prevention methods.",
      schedule: "By appointment - Call to schedule",
      location: "LGBTQ Center on 4th, Santa Ana",
      contact: "health@lgbtqcenteroc.org",
      phone: "714-953-5428 x330",
      cost: "Free for all community members",
      cta: "Schedule Testing",
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    },
    transgender: {
      title: "Trans*itions Health & Wellness",
      tagline: "Comprehensive support for the transgender community",
      description:
        "Trans*itions Health and Wellness is the only transgender-specific health program in Orange County. We provide support groups, health education, advocacy, and connections to affirming providers.",
      schedule: "Weekly support groups - Thursdays 6:00–7:30 PM",
      location: "LGBTQ Center OC, Santa Ana",
      contact: "trans@lgbtqcenteroc.org",
      phone: "714-953-5428",
      cost: "Free program for trans adults",
      cta: "Join Support Group",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
    },
    "mental-health": {
      title: "Mental Health Counseling",
      tagline:
        "Take charge of your mental health — we’re here to walk with you",
      description:
        "We offer individual, couples, and family therapy in a safe, affirming space. Our team provides culturally competent care for LGBTQ+ individuals.",
      schedule: "By appointment – flexible scheduling available",
      location: "LGBTQ Center OC, Santa Ana",
      contact: "counseling@lgbtqcenteroc.org",
      phone: "714-953-5428 x330",
      cost: "Sliding scale fees available",
      cta: "Request a Therapist",
      image:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80",
    },
    youth: {
      title: "Youth & Young Adult Programs",
      tagline: "Safe space for LGBTQ+ youth to thrive",
      description:
        "Programs for ages 12–24: support groups, leadership development, workshops, and social activities. Elevate focuses on restorative justice and personal development.",
      schedule: "Multiple groups throughout the week",
      location: "LGBTQ Center OC, Santa Ana",
      contact: "youth@lgbtqcenteroc.org",
      phone: "714-953-5428",
      cost: "Free for ages 12–24",
      cta: "Join Youth Programs",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    },
  },
  es: {
    "hiv-sti": {
      title: "Pruebas y Prevención de VIH y ITS",
      tagline: "Pruebas gratuitas y confidenciales en un ambiente de apoyo",
      description:
        "Ofrecemos pruebas gratuitas y confidenciales de VIH en un ambiente cómodo y sin prejuicios. Brindamos consejería antes y después de la prueba. También ofrecemos pruebas de ITS y educación en prevención.",
      schedule: "Por cita - Llama para programar",
      location: "Centro LGBTQ en 4th, Santa Ana",
      contact: "health@lgbtqcenteroc.org",
      phone: "714-953-5428 x330",
      cost: "Gratis para toda la comunidad",
      cta: "Programar Prueba",
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    },
    transgender: {
      title: "Trans*itions Salud y Bienestar",
      tagline: "Apoyo integral para la comunidad transgénero",
      description:
        "Trans*itions es el único programa específico para personas trans en el Condado de Orange. Ofrecemos grupos de apoyo, educación de salud, advocacy y vínculos con proveedores afirmativos.",
      schedule: "Grupos semanales - Jueves 6:00–7:30 PM",
      location: "Centro LGBTQ OC, Santa Ana",
      contact: "trans@lgbtqcenteroc.org",
      phone: "714-953-5428",
      cost: "Programa gratuito para adultos trans",
      cta: "Unirse al Grupo",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
    },
  },
};

const strings = {
  en: {
    moreSoon: "More details coming soon.",
    schedule: "Schedule",
    location: "Location",
    contact: "Contact",
    phone: "Phone",
    cost: "Cost",
    openEmail: "Open email",
    callNumber: "Call phone number",
    openMaps: "Open in Maps",
  },
  es: {
    moreSoon: "Más detalles próximamente.",
    schedule: "Horario",
    location: "Ubicación",
    contact: "Contacto",
    phone: "Teléfono",
    cost: "Costo",
    openEmail: "Abrir correo",
    callNumber: "Llamar",
    openMaps: "Abrir en Mapas",
  },
} as const;

export default function ProgramDetailScreen({ route }: Props) {
  const { programId, language = "en" } = route.params;
  const t = strings[language as Lang] ?? strings.en;
  const d =
    (details[language as Lang] && details[language as Lang]![programId]) ||
    details.en[programId];

  const bottomPad = useTabBarPadding();

  if (!d) {
    return (
      <SafeAreaView edges={["left","right"]} className="flex-1 bg-background items-center justify-center">
        <ScreenBackground />
        <Text className="text-foreground font-sans-semibold">{t.moreSoon}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
      >
        {/* Banner with scrim + rounded bottom corners */}
        <HeroBanner uri={d.image} title={d.title} />

        {/* Content */}
        <View className="px-5 py-5">
          <Text className="text-2xl font-display text-foreground mb-1">
            {d.title}
          </Text>
          <Text className="text-base text-muted-foreground mb-4">
            {d.tagline}
          </Text>

          <Text className="text-foreground/80 leading-relaxed">
            {d.description}
          </Text>

          {/* Quick actions strip */}
          <View className="mt-5 flex-row rounded-2xl border border-border/60 bg-surface overflow-hidden">
            <ActionPill
              icon="clock-outline"
              label={t.schedule}
              value={d.schedule}
              // Purely informational; no tap
            />
            <ActionPill
              icon="email-outline"
              label={t.contact}
              value={d.contact}
              onPress={() => d.contact && openEmail(d.contact)}
              accessibilityLabel={t.openEmail}
            />
            <ActionPill
              icon="phone-outline"
              label={t.phone}
              value={d.phone}
              onPress={() => d.phone && openTel(d.phone!)}
              accessibilityLabel={t.callNumber}
            />
            <ActionPill
              icon="map-marker-outline"
              label={t.location}
              value={d.location}
              onPress={() => openMaps(d.location)}
              accessibilityLabel={t.openMaps}
            />
          </View>

          {/* Info blocks (full text + wrapping) */}
          <View className="mt-6">
            <InfoRow
              icon="clock-outline"
              label={t.schedule}
              value={d.schedule}
            />
            <InfoRow
              icon="map-marker-outline"
              label={t.location}
              value={d.location}
              onPress={() => openMaps(d.location)}
              pressable
            />
            {d.contact ? (
              <InfoRow
                icon="email-outline"
                label={t.contact}
                value={d.contact}
                onPress={() => openEmail(d.contact!)}
                pressable
                highlight
              />
            ) : null}
            {d.phone ? (
              <InfoRow
                icon="phone-outline"
                label={t.phone}
                value={d.phone}
                onPress={() => openTel(d.phone!)}
                pressable
                highlight
              />
            ) : null}
            {d.cost ? (
              <InfoRow icon="cash" label={t.cost} value={d.cost} />
            ) : null}
          </View>

          {/* CTA */}
          <Pressable
            onPress={() => {
              if (d.contact) openEmail(d.contact);
              else if (d.phone) openTel(d.phone);
              else openMaps(d.location);
            }}
            className="mt-6 rounded-2xl bg-primary px-4 py-3.5 active:opacity-90"
            accessibilityRole="button"
            accessibilityLabel={d.cta}
            testID="program-cta"
            android_ripple={{ color: "#00000014" }}
          >
            <View className="flex-row items-center justify-center">
              <MCI
                name={
                  d.contact
                    ? "email-outline"
                    : d.phone
                    ? "phone-outline"
                    : "map-marker-outline"
                }
                size={18}
                className="text-primary-foreground mr-2"
                accessibilityElementsHidden
                importantForAccessibility="no"
              />
              <Text className="text-center text-primary-foreground font-sans-semibold">
                {d.cta}
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/** ---------- helpers ---------- */

function telUriFrom(phoneRaw: string) {
  // Extract extension like "x330" or "ext. 330"
  const extMatch = phoneRaw.match(/(?:ext\.?|x)\s*([0-9]+)\s*$/i);
  const ext = extMatch?.[1];
  const mainPart = phoneRaw.replace(/(?:ext\.?|x)\s*[0-9]+\s*$/i, "");
  const digits = mainPart.replace(/[^\d+]/g, "");
  // Comma introduces a 2s pause (iOS/Android)
  return `tel:${digits}${ext ? `,${ext}` : ""}`;
}

async function openEmail(email: string) {
  const url = `mailto:${email}`;
  const can = await Linking.canOpenURL(url);
  if (!can) {
    Alert.alert("Unable to open email app");
    return;
  }
  Linking.openURL(url).catch(() => {
    Alert.alert("Unable to open email app");
  });
}

async function openTel(phone: string) {
  const url = telUriFrom(phone);
  const can = await Linking.canOpenURL(url);
  if (!can) {
    Alert.alert("Unable to start a call");
    return;
  }
  Linking.openURL(url).catch(() => Alert.alert("Unable to start a call"));
}

async function openMaps(address: string) {
  const q = encodeURIComponent(address);
  const ios = `http://maps.apple.com/?q=${q}`;
  const android = `geo:0,0?q=${q}`;
  const web = `https://www.google.com/maps/search/?api=1&query=${q}`;

  const url = Platform.select({ ios, android, default: web })!;
  const can = await Linking.canOpenURL(url);
  if (can) return Linking.openURL(url);
  return Linking.openURL(web).catch(() =>
    Alert.alert("Unable to open maps"),
  );
}

/** ---------- ui pieces ---------- */

const HeroBanner = memo(function HeroBanner({
  uri,
  title,
}: {
  uri: string;
  title: string;
}) {
  const [error, setError] = useState(false);

  return (
    <View
      className="bg-surface-2"
      style={{
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        overflow: "hidden",
      }}
    >
      {!error ? (
        <Image
          source={{ uri }}
          resizeMode="cover"
          style={{ width: "100%", height: 220 }}
          onError={() => setError(true)}
          accessibilityLabel={title}
          accessibilityRole="image"
          accessibilityIgnoresInvertColors
        />
      ) : (
        <View
          style={{ width: "100%", height: 220 }}
          className="items-center justify-center"
        >
          <MCI
            name="image-off-outline"
            size={28}
            className="text-muted-foreground mb-2"
          />
          <Text className="text-xs text-muted-foreground">
            Image unavailable
          </Text>
        </View>
      )}
      {/* Subtle scrim for readability if image is bright */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          top: 0,
          backgroundColor: "rgba(0,0,0,0.10)",
        }}
        pointerEvents="none"
      />
    </View>
  );
});

const ActionPill = memo(function ActionPill({
  icon,
  label,
  value,
  onPress,
  accessibilityLabel,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  label: string;
  value?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
}) {
  const Content = (
    <View className="flex-1 flex-row items-center px-3 py-2">
      <MCI
        name={icon}
        size={18}
        className="text-muted-foreground mr-2"
        accessibilityElementsHidden
        importantForAccessibility="no"
      />
      <Text
        numberOfLines={1}
        className="text-xs font-sans-semibold text-foreground flex-shrink"
      >
        {label}
      </Text>
    </View>
  );

  // Divide pills with hairlines
  return onPress ? (
    <Pressable
      className="flex-1 active:opacity-90"
      onPress={onPress}
      android_ripple={{ color: "#00000014" }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
    >
      {Content}
    </Pressable>
  ) : (
    <View className="flex-1 opacity-90">{Content}</View>
  );
});

const InfoRow = memo(function InfoRow({
  icon,
  label,
  value,
  onPress,
  pressable,
  highlight,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  label: string;
  value: string;
  onPress?: () => void;
  pressable?: boolean;
  highlight?: boolean;
}) {
  const RowContent = (
    <View className="flex-row items-start">
      <MCI name={icon} size={18} className="text-muted-foreground mt-0.5" />
      <View className="ml-3 flex-1">
        <Text className="text-xs font-sans-semibold text-muted-foreground">
          {label}
        </Text>
        <Text
          className={`text-foreground ${highlight ? "text-primary" : ""}`}
          numberOfLines={3}
        >
          {value}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="py-2">
      {pressable && onPress ? (
        <Pressable
          onPress={onPress}
          className="rounded-lg active:opacity-90"
          android_ripple={{ color: "#00000014" }}
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${value}`}
        >
          {RowContent}
        </Pressable>
      ) : (
        RowContent
      )}
    </View>
  );
});
