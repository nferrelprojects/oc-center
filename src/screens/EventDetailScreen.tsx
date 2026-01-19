// src/screens/EventDetailScreen.tsx
import React, { useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Linking,
  Share,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { EventsStackParamList } from "../navigation/EventsStackNavigator";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import {
  EventItem,
  eventsData,
  labels as i18nLabels,
  Language,
  formatHeaderFromISO,
  fromISODateLocal,
  categoryDotColor,
} from "../data/events";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<EventsStackParamList, "EventDetail">;

const imageFor: Record<string, string> = {
  genderflood:
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
  "breakout-youth":
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
  "trans-support":
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
  "indigo-ball":
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  "pride-workshop":
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
};

export default function EventDetailScreen({ route }: Props) {
  const { eventId, language = "en" } = route.params;
  const lang: Language = language;
  const bottomPad = useTabBarPadding();

  // Find event from local dataset
  const event: EventItem | undefined = useMemo(() => {
    const lists = [eventsData[lang], eventsData.en];
    return lists.flat().find((e) => e.id === eventId);
  }, [eventId, lang]);

  const t = i18nLabels[lang];
  const headerDate = event
    ? formatHeaderFromISO(event.date, lang)
    : lang === "es"
    ? "Fecha por confirmar"
    : "Date TBA";

  const addToCalendar = async () => {
    if (!event) return;
    // Minimal ICS data; not all clients support data: URLs on Android.
    const dt = fromISODateLocal(event.date);
    const start = new Date(dt);
    const end = new Date(dt);
    end.setHours(end.getHours() + 2);

    const dtStamp = dt
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");
    const dtStart = start
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");
    const dtEnd = end
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Events App//EN",
      "BEGIN:VEVENT",
      `UID:${event.id}@events.local`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeICS(event.title)}`,
      `DESCRIPTION:${escapeICS(event.description)}`,
      `LOCATION:${escapeICS(event.location)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    if (Platform.OS === "ios") {
      // iOS can open data URL as a calendar file
      const url = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
      Linking.openURL(url).catch(() =>
        Alert.alert(
          lang === "es" ? "Error" : "Error",
          lang === "es"
            ? "No se pudo agregar al calendario."
            : "Could not add to calendar."
        )
      );
    } else {
      // Fallback: share the ICS content
      await Share.share({
        title: event.title,
        message: ics,
      }).catch(() => {
        Alert.alert(
          lang === "es" ? "Error" : "Error",
          lang === "es"
            ? "No se pudo compartir el evento."
            : "Could not share the event."
        );
      });
    }
  };

  const onRSVP = () =>
    Linking.openURL("mailto:events@lgbtqcenteroc.org").catch(() => {});

  if (!event) {
    return (
      <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
        <ScreenBackground />
        <ScrollView
          className="flex-1 content-center"
          contentInsetAdjustmentBehavior="never"
          contentContainerStyle={{ paddingBottom: bottomPad }}
        >
          <View className="px-5 py-8">
            <View className="rounded-2xl border border-border/60 bg-surface p-6 items-center">
              <Text className="text-foreground font-sans-semibold mb-1">
                {lang === "es" ? "Evento no encontrado" : "Event not found"}
              </Text>
              <Text className="text-muted-foreground">
                {lang === "es"
                  ? "Regrese e intente de nuevo."
                  : "Please go back and try again."}
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        className="flex-1"
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Banner */}
        <Image
          source={{ uri: imageFor[event.id] || imageFor["genderflood"] }}
          resizeMode="cover"
          style={{ width: "100%", height: 220 }}
          accessible
          accessibilityLabel={event.title}
        />

        {/* Content */}
        <View className="px-5 py-5">
          <Text className="text-2xl font-display text-foreground mb-1">
            {event.title}
          </Text>
          <View className="flex-row items-center mb-3">
            <View
              className="w-2 h-2 rounded-full mr-2"
              style={{ backgroundColor: categoryDotColor(event.category) }}
            />
            <View className="rounded-full border border-border/60 bg-surface-2 px-2.5 py-1">
              <Text className="text-[11px] font-sans-semibold text-foreground">
                {event.category}
              </Text>
            </View>
          </View>

          {/* Date/Time/Location */}
          <View className="rounded-2xl border border-border/60 bg-surface p-4 mb-4">
            <View className="flex-row items-center mb-2">
              <MCI
                name="calendar-outline"
                size={18}
                className="text-muted-foreground mr-2"
              />
              <Text className="text-foreground">{headerDate}</Text>
            </View>
            <View className="flex-row items-center mb-2">
              <MCI
                name="clock-outline"
                size={18}
                className="text-muted-foreground mr-2"
              />
              <Text className="text-foreground">{event.time}</Text>
            </View>
            <View className="flex-row items-center">
              <MCI
                name="map-marker-outline"
                size={18}
                className="text-muted-foreground mr-2"
              />
              <Text className="text-foreground flex-1">{event.location}</Text>
            </View>
          </View>

          <Text className="text-foreground/80 leading-relaxed">
            {event.description}
          </Text>

          {/* Actions */}
          <View className="mt-6 space-y-2">
            <Pressable
              onPress={addToCalendar}
              className="rounded-2xl bg-primary px-4 py-3.5 active:opacity-90"
              accessibilityRole="button"
              accessibilityLabel={
                lang === "es" ? "Agregar al Calendario" : "Add to Calendar"
              }
            >
              <Text className="text-center text-primary-foreground font-sans-semibold">
                {lang === "es" ? "Agregar al Calendario" : "Add to Calendar"}
              </Text>
            </Pressable>

            <Pressable
              onPress={onRSVP}
              className="rounded-2xl border border-border/60 bg-surface px-4 py-3.5 active:opacity-90"
              accessibilityRole="button"
              accessibilityLabel={lang === "es" ? "Confirmar asistencia" : "RSVP"}
            >
              <Text className="text-center text-foreground font-sans-semibold">
                {lang === "es" ? "Confirmar Asistencia" : "RSVP Now"}
              </Text>
            </Pressable>

            <Text className="text-xs text-muted-foreground text-center mt-1">
              {lang === "es" ? "Evento Gratuito" : "Free Event"}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/** Escape text for ICS format */
function escapeICS(s: string) {
  return s.replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
}
