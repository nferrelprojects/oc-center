// src/screens/ContactScreen.tsx
import React, { useState, useCallback } from "react";
import { View, Alert, Text, Pressable, Linking, Platform, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons as MCI, FontAwesome6 as FA6 } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import NeedHelpModal from "../components/NeedHelpModal";
import HelpActionButton from "../components/HelpActionButton";
import Card from "../shared/Card";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });
cssInterop(FA6, { className: "style" });

type Props = { route?: { params?: { language?: "en" | "es" } } };

const STRINGS = {
  en: {
    title: "Contact Us",
    crisisSupport: "Need Help?",
    crisisSubtitle: "Opens a confidential help form",
    mainLocation: "Main Location",
    secondLocation: "Center on 4th",
    hours: "Lobby Hours",
    byAppointment: "By appointment only",
    directions: "Get Directions",
    socialMedia: "Connect with us",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    weekend: "Saturday & Sunday",
    office: "Office",
    counseling: "Counseling",
  },
  es: {
    title: "Contáctanos",
    crisisSupport: "¿Necesitas Ayuda?",
    crisisSubtitle: "Abre un formulario confidencial",
    mainLocation: "Ubicación Principal",
    secondLocation: "Centro en 4th",
    hours: "Horarios del Vestíbulo",
    byAppointment: "Solo con cita",
    directions: "Obtener Direcciones",
    socialMedia: "Conéctate con nosotros",
    monday: "Lunes",
    tuesday: "Martes",
    wednesday: "Miércoles",
    thursday: "Jueves",
    friday: "Viernes",
    weekend: "Sábado y Domingo",
    office: "Oficina",
    counseling: "Consejería",
  },
} as const;

type SocialIconLib = "mci" | "fa6";

const SOCIAL_LINKS: {
  key: string;
  label: string;
  iconLib: SocialIconLib;
  iconName: string;
  url: string;
}[] = [
  { key: "facebook", label: "Facebook", iconLib: "mci", iconName: "facebook", url: "https://www.facebook.com/LGBTCenterOC/" },
  { key: "instagram", label: "Instagram", iconLib: "mci", iconName: "instagram", url: "https://www.instagram.com/lgbtqcenteroc/" },
  { key: "x", label: "X (Twitter)", iconLib: "fa6", iconName: "x-twitter", url: "https://x.com/LGBTQCenterOC" },
  { key: "youtube", label: "YouTube", iconLib: "mci", iconName: "youtube", url: "https://www.youtube.com/user/TheCenterOC" },
];

export default function ContactScreen({ route }: Props) {
  const language = route?.params?.language ?? "en";
  const t = STRINGS[language];
  const bottomPad = useTabBarPadding();
  const [showHelp, setShowHelp] = useState(false);

  const openExternal = useCallback((url: string) => {
    Linking.openURL(url).catch(() => Alert.alert(language === "es" ? "No se pudo abrir el enlace" : "Unable to open link"));
  }, [language]);

  const openPhone = (phoneRaw: string) => {
    const digits = phoneRaw.replace(/[^\d+]/g, "");
    Linking.openURL(`tel:${digits}`).catch(() => {});
  };

  const openEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`).catch(() => {});
  };

  const openDirections = (address: string) => {
    const encoded = encodeURIComponent(address);
    const url = Platform.OS === "ios" ? `http://maps.apple.com/?q=${encoded}` : `geo:0,0?q=${encoded}`;
    Linking.openURL(url).catch(() => {});
  };

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-xl font-display text-foreground">{t.title}</Text>
        </View>

        {/* Unified Crisis CTA */}
        <View className="px-5 mt-2">
          <HelpActionButton
            onPress={() => setShowHelp(true)}
            label={t.crisisSupport}
            subtitle={t.crisisSubtitle}
            hint={t.crisisSubtitle}
            iconName="shield-alert"
            gradientFrom="#F97316"
            gradientTo="#EA580C"
          />
        </View>

        {/* Main Location */}
        <Card title={t.mainLocation} icon="map-marker">
          <View className="gap-y-3">
            <View>
              <Text className="font-sans-semibold text-foreground">LGBTQ Center Orange County</Text>
              <Pressable onPress={() => openDirections("1605 N. Spurgeon St, Santa Ana, CA 92701")}>
                <Text className="text-primary mt-1">1605 N. Spurgeon St{"\n"}Santa Ana, CA 92701</Text>
              </Pressable>
            </View>

            <View className="flex-row gap-3">
              <OutlineButton
                label={t.directions}
                icon="open-in-new"
                onPress={() => openDirections("1605 N. Spurgeon St, Santa Ana, CA 92701")}
              />
            </View>
          </View>
        </Card>

        {/* Contact Info */}
        <Card>
          <InfoRow icon="phone" label={`${t.office}:`} value="(714) 953-LGBT (5428)" onPress={() => openPhone("714-953-5428")} />
          <Divider />
          <InfoRow icon="phone" label={`${t.counseling}:`} value="(714) 953-5428 x330" onPress={() => openPhone("714-953-5428")} />
          <Divider />
          <InfoRow icon="email-outline" label="Email:" value="info@lgbtqcenteroc.org" onPress={() => openEmail("info@lgbtqcenteroc.org")} />
        </Card>

        {/* Hours */}
        <Card title={t.hours} icon="clock-outline">
          <HoursRow day={t.monday} hours="10am – 6pm" />
          <HoursRow day={t.tuesday} hours="10am – 6pm" />
          <HoursRow day={t.wednesday} hours="10am – 6pm" />
          <HoursRow day={t.thursday} hours="10am – 6pm" />
          <HoursRow day={t.friday} hours="10am – 6pm" />
          <HoursRow day={t.weekend} hours={t.byAppointment} />
        </Card>

        {/* Second Location */}
        <Card title={t.secondLocation} icon="map-marker">
          <Pressable onPress={() => openDirections("305 E. 4th Street, Santa Ana, CA 92701")}>
            <Text className="text-primary">305 E. 4th Street{"\n"}Santa Ana, CA 92701</Text>
          </Pressable>
          <Text className="text-sm text-muted-foreground mt-2">{t.byAppointment}</Text>
        </Card>

        {/* Social */}
        <Card title={t.socialMedia}>
          <View className="flex-row flex-wrap gap-3">
            {SOCIAL_LINKS.map(({ key, label, iconLib, iconName, url }) => (
              <Pressable
                key={key}
                onPress={() => openExternal(url)}
                accessibilityRole="button"
                accessibilityLabel={label}
                className="flex-row items-center rounded-full border border-border/60 bg-surface px-3 py-2 active:opacity-80"
                android_ripple={{ color: "#00000014", borderless: false }}
              >
                {iconLib === "fa6" ? (
                  <FA6 name={iconName as any} size={18} className="text-foreground mr-2" />
                ) : (
                  <MCI name={iconName as any} size={18} className="text-foreground mr-2" />
                )}
                <Text className="text-foreground font-sans-semibold">{label}</Text>
              </Pressable>
            ))}
          </View>
        </Card>
      </ScrollView>

      <NeedHelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} language={language} />
    </SafeAreaView>
  );
}

/* ---------- Local UI bits ---------- */

function OutlineButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon?: React.ComponentProps<typeof MCI>["name"];
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-full border border-border/60 bg-surface-2 px-3 py-2 active:opacity-80"
      android_ripple={{ color: "#00000014", borderless: false }}
    >
      <View className="flex-row items-center">
        {icon ? <MCI name={icon} size={16} className="text-foreground mr-2" /> : null}
        <Text className="text-foreground font-sans-semibold">{label}</Text>
      </View>
    </Pressable>
  );
}

function InfoRow({
  icon,
  label,
  value,
  onPress,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  label: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="active:opacity-80">
      <View className="flex-row items-start py-2">
        <MCI name={icon} size={18} className="text-muted-foreground mt-0.5 mr-8" />
        <View className="flex-1">
          <Text className="text-xs font-sans-semibold text-muted-foreground">{label}</Text>
          <Text className="text-primary mt-0.5">{value}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function HoursRow({ day, hours }: { day: string; hours: string }) {
  return (
    <View className="flex-row items-center justify-between py-1.5">
      <Text className="font-sans-semibold text-foreground">{day}:</Text>
      <Text className="text-foreground/80">{hours}</Text>
    </View>
  );
}

function Divider() {
  return <View className="h-px bg-border/60 my-1" />;
}
