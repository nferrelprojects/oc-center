// src/screens/EventsScreen.tsx
import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  SectionList,
  Pressable,
  TextInput,
  ScrollView,
  type SectionListData,
  type TextInput as RNTextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { EventsStackParamList } from "../navigation/EventsStackNavigator";
import EventsCalendar, { type EventItem as CalendarEvent, type Labels as CalendarLabels } from "../components/EventsCalendar";
import {
  eventsData,
  labels as i18nLabels,
  type Language,
  type EventItem,
  formatHeaderFromISO,
  platformRipple,
} from "../data/events";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<EventsStackParamList, "EventsList">;

export default function EventsScreen({ navigation, route }: Props) {
  const lang: Language = route.params?.language ?? "en";
  const t = i18nLabels[lang];
  const data = eventsData[lang] ?? eventsData.en;

  const bottomPad = useTabBarPadding();

  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState<"list" | "calendar">("list");
  const inputRef = useRef<RNTextInput>(null);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return data;
    return data.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q)
    );
  }, [data, searchTerm]);

  // Group for SectionList (stable local date formatting)
  const sections = useMemo(() => {
    const byISO = new Map<string, EventItem[]>();
    for (const ev of filtered) {
      const arr = byISO.get(ev.date) ?? [];
      arr.push(ev);
      byISO.set(ev.date, arr);
    }
    const keys = Array.from(byISO.keys()).sort();
    return keys.map((iso) => ({
      titleDisplay: formatHeaderFromISO(iso, lang),
      data: byISO.get(iso)!,
    }));
  }, [filtered, lang]);

  // Only include keys used by Calendar
  const calendarLabels: CalendarLabels = {
    eventsOn: t.eventsOn,
    noEventsForDate: t.noEventsForDate,
  };

  const ListHeader = (
    <View className="px-5 pt-4">
      <Text className="text-2xl font-display text-foreground">{t.title}</Text>
      <Text className="text-sm text-muted-foreground mt-1">
        {lang === "es" ? "Descubre eventos, talleres y comunidad." : "Discover events, workshops, and community."}
      </Text>

      {/* Search */}
      <View className="mt-4">
        <View className="flex-row items-center rounded-2xl border border-border/60 bg-surface px-4">
          <MCI name="magnify" size={18} className="text-muted-foreground mr-2" />
          <TextInput
            ref={inputRef}
            placeholder={t.search}
            placeholderTextColor="#94a3b8"
            value={searchTerm}
            onChangeText={setSearchTerm}
            returnKeyType="search"
            onSubmitEditing={() => inputRef.current?.blur()}
            accessibilityRole="search"
            accessibilityLabel={t.search}
            clearButtonMode="while-editing"
            className="flex-1 py-2.5 text-foreground"
            testID="events-search"
          />
          {searchTerm.length > 0 ? (
            <Pressable
              onPress={() => setSearchTerm("")}
              accessibilityLabel={lang === "es" ? "Limpiar búsqueda" : "Clear search"}
              hitSlop={12}
              className="rounded-full p-1 active:opacity-80"
              android_ripple={platformRipple() as any}
            >
              <MCI name="close-circle" size={18} className="text-muted-foreground" />
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Toggle */}
      <View className="mt-4 flex-row bg-surface-2 p-1.5 rounded-2xl" accessibilityRole="tablist">
        <SegmentedButton
          label={t.list}
          active={view === "list"}
          onPress={() => setView("list")}
          accessibilityState={{ selected: view === "list" }}
        />
        <SegmentedButton
          label={t.calendar}
          active={view === "calendar"}
          onPress={() => setView("calendar")}
          accessibilityState={{ selected: view === "calendar" }}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      {view === "list" ? (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          stickySectionHeadersEnabled
          contentContainerStyle={{ paddingBottom: bottomPad }}
          contentInsetAdjustmentBehavior="never"
          ListHeaderComponent={ListHeader}
          ListEmptyComponent={
            <View className="px-5 py-8">
              <View className="rounded-2xl border border-border/60 bg-surface p-6 items-center">
                <Text className="text-muted-foreground">{t.noEvents}</Text>
              </View>
            </View>
          }
          renderSectionHeader={({ section }: { section: SectionListData<EventItem, { titleDisplay: string }> }) => (
            <View className="px-5 pt-4 bg-background">
              <Text className="text-base font-sans-semibold text-foreground mb-3 border-b border-border/60 pb-2">
                {section.titleDisplay}
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View className="px-5">
              <EventCard
                event={item}
                weeklyLabel={t.weekly}
                onPress={() =>
                  navigation.navigate("EventDetail", {
                    eventId: item.id,
                    language: lang,
                  })
                }
              />
            </View>
          )}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: bottomPad }}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="never"
        >
          {ListHeader}
          <EventsCalendar
            language={lang}
            labels={calendarLabels}
            events={filtered as unknown as CalendarEvent[]}
            onEventPress={(ev) =>
              navigation.navigate("EventDetail", {
                eventId: ev.id,
                language: lang,
              })
            }
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

/* ---------------------------- Sub-components ---------------------------- */

function SegmentedButton({
  label,
  active,
  onPress,
  accessibilityState,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  accessibilityState?: any;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={accessibilityState}
      className={`flex-1 rounded-xl px-4 py-2.5 items-center ${active ? "bg-surface" : "bg-transparent"}`}
      android_ripple={platformRipple() as any}
    >
      <Text className={`text-sm font-sans-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>
        {label}
      </Text>
    </Pressable>
  );
}

function EventCard({ event, weeklyLabel, onPress }: { event: EventItem; weeklyLabel: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={event.title}
      className="mb-3 rounded-3xl border border-border/60 bg-surface p-4 active:opacity-90"
      android_ripple={platformRipple() as any}
      style={{
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      }}
      testID={`event-${event.id}`}
    >
      <View className="flex-row justify-between items-start mb-1">
        <Text className="flex-1 pr-2 font-sans-semibold text-foreground">{event.title}</Text>
        <MCI name="chevron-right" size={20} className="text-muted-foreground" />
      </View>

      <View className="space-y-1 mb-2">
        <View className="flex-row items-center">
          <MCI name="calendar-outline" size={16} className="text-muted-foreground mr-2" />
          <Text className="text-sm text-foreground/80">{formatHeaderFromISO(event.date, "en")}</Text>
        </View>
        <View className="flex-row items-center">
          <MCI name="clock-outline" size={16} className="text-muted-foreground mr-2" />
          <Text className="text-sm text-foreground/80">{event.time}</Text>
        </View>
        <View className="flex-row items-center">
          <MCI name="map-marker-outline" size={16} className="text-muted-foreground mr-2" />
          <Text className="text-sm text-foreground/80">{event.location}</Text>
        </View>
      </View>

      <Text className="text-sm text-foreground/80" numberOfLines={2}>
        {event.description}
      </Text>

      <View className="mt-3 flex-row justify-between items-center">
        <View className="px-2.5 py-1 rounded-full border border-border/60 bg-surface-2">
          <Text className="text-[11px] font-sans-semibold text-foreground">
            {event.category}
          </Text>
        </View>
        {event.recurring ? (
          <Text className="text-xs font-sans-semibold text-primary">{weeklyLabel}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}
