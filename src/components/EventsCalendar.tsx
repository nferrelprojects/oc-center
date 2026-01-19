import { memo, useEffect, useMemo, useState } from "react";
import { View, Text, Pressable, Platform } from "react-native";
import { Calendar as BigCalendar, ICalendarEventBase } from "react-native-big-calendar";
import CalendarKit from "@howljs/calendar-kit";
import * as ExpoCalendar from "expo-calendar";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import { useBrandColors } from "../theme/BrandTheme";

cssInterop(MCI, { className: "style" });

/** ------------------------------------------------------------------------
 * Local Calendar Kit event shape (boundary type)
 * ---------------------------------------------------------------------- */
type CalendarKitEventLike = {
  id: string;
  title: string;
  start: any; // CalendarKit DateOrDateTime varies by version
  end: any;
  color?: string;
};

/** ------------------------------------------------------------------------
 * App types
 * ---------------------------------------------------------------------- */
export type Labels = {
  eventsOn: string;
  noEventsForDate: string;

  title?: string;
  search?: string;
  list?: string;
  calendar?: string;
  noEvents?: string;
};

export type EventItem = {
  id: string;
  title: string;
  date: string; // ISO "yyyy-mm-dd"
  time: string; // "3:30 PM" or "15:30"
  location: string;
  description: string;
  category: string;
  recurring: boolean;
};

type Props = {
  language: "en" | "es";
  labels?: Partial<Labels>;
  events?: EventItem[];
  onEventPress?: (e: EventItem) => void;
};

type Variant = "big-calendar" | "calendar-kit";

/** ------------------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------------------- */
function categoryDotColor(category: string) {
  const c = category.toLowerCase();
  if (c.includes("youth") || c.includes("jóvenes")) return "#10b981";
  if (c.includes("support") || c.includes("apoyo")) return "#3b82f6";
  if (c.includes("fundraiser") || c.includes("recaudación")) return "#6b7280";
  if (c.includes("training") || c.includes("capacitación")) return "#f59e0b";
  if (c.includes("community") || c.includes("comunidad")) return "#8b5cf6";
  return "#94a3b8";
}

function toISODateLocal(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function fromISOToLocalDate(iso: string) {
  const [y, m, d] = iso.split("-").map((s) => parseInt(s, 10));
  return new Date(y, (m || 1) - 1, d || 1);
}

function formatLongDate(date: Date, lang: "en" | "es") {
  return date.toLocaleDateString(lang === "en" ? "en-US" : "es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function parseTimeToMinutes(t: string): number | null {
  const s = t.trim().toUpperCase().replace(/\s+/g, " ");
  const m24 = s.match(/^(\d{1,2}):(\d{2})$/);
  if (m24) {
    const hh = Number(m24[1]);
    const mm = Number(m24[2]);
    if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) return hh * 60 + mm;
    return null;
  }
  const m12 = s.match(/^(\d{1,2})(?::(\d{2}))?\s?(AM|PM)$/);
  if (m12) {
    let hh = Number(m12[1]);
    const mm = m12[2] ? Number(m12[2]) : 0;
    const ap = m12[3];
    if (hh < 1 || hh > 12 || mm < 0 || mm > 59) return null;
    if (ap === "AM") hh = hh === 12 ? 0 : hh;
    if (ap === "PM") hh = hh === 12 ? 12 : hh + 12;
    return hh * 60 + mm;
  }
  return null;
}

function addMinutes(d: Date, mins: number) {
  return new Date(d.getTime() + mins * 60_000);
}

/** Built-in defaults */
const DEFAULT_LABELS: Record<"en" | "es", Labels> = {
  en: { eventsOn: "Events on", noEventsForDate: "No events on this date" },
  es: { eventsOn: "Eventos el", noEventsForDate: "No hay eventos en esta fecha" },
};

/** ------------------------------------------------------------------------
 * Component
 * ---------------------------------------------------------------------- */
function EventsCalendar({ language, labels, events = [], onEventPress }: Props) {
  const { colors } = useBrandColors();
  const mergedLabels: Labels = { ...DEFAULT_LABELS[language], ...(labels ?? {}) };

  const todayISO = toISODateLocal(new Date());
  const [selectedISO, setSelectedISO] = useState<string>(todayISO);

  const [variant, setVariant] = useState<Variant>("big-calendar");

  const [useDeviceCalendar, setUseDeviceCalendar] = useState(false);
  const [deviceEvents, setDeviceEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!useDeviceCalendar) return;

      const { status } = await ExpoCalendar.requestCalendarPermissionsAsync();
      if (status !== "granted") {
        if (!cancelled) setDeviceEvents([]);
        return;
      }

      const calendars = await ExpoCalendar.getCalendarsAsync(ExpoCalendar.EntityTypes.EVENT);
      const cal = calendars.find((c) => c.allowsModifications) ?? calendars[0];
      if (!cal) {
        if (!cancelled) setDeviceEvents([]);
        return;
      }

      const start = new Date();
      const end = new Date();
      end.setDate(end.getDate() + 30);

      const evs = await ExpoCalendar.getEventsAsync([cal.id], start, end);

      const mapped: EventItem[] = evs.map((e) => {
        const startDate = new Date(e.startDate);
        const iso = toISODateLocal(startDate);
        const time = startDate.toLocaleTimeString(language === "en" ? "en-US" : "es-ES", {
          hour: "numeric",
          minute: "2-digit",
        });

        return {
          id: String(e.id),
          title: e.title ?? "Untitled",
          date: iso,
          time,
          location: e.location ?? "",
          description: "",
          category: "Device calendar",
          recurring: false,
        };
      });

      if (!cancelled) setDeviceEvents(mapped);
    })();

    return () => {
      cancelled = true;
    };
  }, [useDeviceCalendar, language]);

  const effectiveEvents = useMemo(() => (useDeviceCalendar ? deviceEvents : events), [
    useDeviceCalendar,
    deviceEvents,
    events,
  ]);

  const selectedDate = useMemo(() => fromISOToLocalDate(selectedISO), [selectedISO]);

  const eventsForSelected = useMemo(
    () => effectiveEvents.filter((e) => e.date === selectedISO),
    [effectiveEvents, selectedISO]
  );

  const bigCalendarEvents: (ICalendarEventBase & { _source: EventItem })[] = useMemo(() => {
    return effectiveEvents.map((ev) => {
      const baseDay = fromISOToLocalDate(ev.date);
      const mins = parseTimeToMinutes(ev.time);

      const start =
        mins == null
          ? new Date(baseDay.getFullYear(), baseDay.getMonth(), baseDay.getDate(), 12, 0)
          : new Date(
              baseDay.getFullYear(),
              baseDay.getMonth(),
              baseDay.getDate(),
              Math.floor(mins / 60),
              mins % 60
            );

      const end = addMinutes(start, 60);
      return { title: ev.title, start, end, _source: ev };
    });
  }, [effectiveEvents]);

  const kitEvents: CalendarKitEventLike[] = useMemo(() => {
    return effectiveEvents.map((ev) => {
      const baseDay = fromISOToLocalDate(ev.date);
      const mins = parseTimeToMinutes(ev.time);

      const start =
        mins == null
          ? new Date(baseDay.getFullYear(), baseDay.getMonth(), baseDay.getDate(), 12, 0)
          : new Date(
              baseDay.getFullYear(),
              baseDay.getMonth(),
              baseDay.getDate(),
              Math.floor(mins / 60),
              mins % 60
            );

      const end = addMinutes(start, 60);

      return {
        id: ev.id,
        title: ev.title,
        start,
        end,
        color: categoryDotColor(ev.category),
      };
    });
  }, [effectiveEvents]);

  return (
    <View className="px-4 pt-4">
      {/* UI toggles */}
      <View className="mb-3 rounded-xl border border-border/60 bg-surface overflow-hidden">
        <View className="flex-row">
          <Pressable
            onPress={() => setVariant("big-calendar")}
            className={`flex-1 p-3 ${variant === "big-calendar" ? "bg-card" : ""}`}
          >
            <Text className="text-center font-sans-semibold text-foreground">Big month</Text>
          </Pressable>

          <Pressable
            onPress={() => setVariant("calendar-kit")}
            className={`flex-1 p-3 ${variant === "calendar-kit" ? "bg-card" : ""}`}
          >
            <Text className="text-center font-sans-semibold text-foreground">Calendar Kit</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() => setUseDeviceCalendar((v) => !v)}
          className="border-t border-border/60 p-3"
        >
          <Text className="text-center text-foreground">
            Source: {useDeviceCalendar ? "Device calendar (expo-calendar)" : "App events (props)"}
          </Text>
          <Text className="text-center text-muted-foreground text-xs mt-1">
            (Device calendar loads next 30 days)
          </Text>
        </Pressable>
      </View>

      {variant === "big-calendar" ? (
        <View
          style={{
            borderRadius: 12,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
          }}
        >
          <BigCalendar
            events={bigCalendarEvents}
            height={Platform.OS === "web" ? 600 : 520}
            mode="month"
            showAdjacentMonths
            onPressCell={(date) => setSelectedISO(toISODateLocal(date))}
            onPressEvent={(e) => onEventPress?.((e as any)._source)}
          />
        </View>
      ) : (
        <View
          style={{
            borderRadius: 12,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
            height: Platform.OS === "web" ? 650 : 600,
          }}
        >
          {/* props trimmed to what your installed types accept */}
          <CalendarKit
            events={kitEvents as any}
            onPressEvent={(e: any) => {
              const found = effectiveEvents.find((x) => x.id === String(e.id));
              if (found) onEventPress?.(found);
            }}
          />
        </View>
      )}

      {/* Selected date + list */}
      <View className="mt-4">
        <Text className="text-base font-sans-semibold text-foreground mb-2">
          {mergedLabels.eventsOn} {formatLongDate(selectedDate, language)}
        </Text>

        {eventsForSelected.length === 0 ? (
          <View className="rounded-xl border border-border/60 bg-surface p-4">
            <Text className="text-muted-foreground">{mergedLabels.noEventsForDate}</Text>
          </View>
        ) : (
          eventsForSelected.map((ev) => (
            <Pressable
              key={ev.id}
              onPress={() => onEventPress?.(ev)}
              className="mb-2 rounded-xl border border-border/60 bg-surface p-3 active:opacity-90"
              android_ripple={{ color: "#00000014" }}
              accessibilityRole="button"
              accessibilityLabel={ev.title}
              testID={`calendar-event-${ev.id}`}
            >
              <View className="flex-row justify-between items-start">
                <View className="flex-1 pr-2">
                  <View className="flex-row items-center mb-1">
                    <View
                      className="w-2 h-2 rounded-full mr-2"
                      style={{ backgroundColor: categoryDotColor(ev.category) }}
                    />
                    <Text className="font-sans-semibold text-foreground">{ev.title}</Text>
                  </View>
                  <View className="flex-row items-center">
                    <MCI name="clock-outline" size={16} className="text-muted-foreground mr-1" />
                    <Text className="text-xs text-foreground/80">{ev.time}</Text>
                  </View>
                </View>
                <MCI name="chevron-right" size={20} className="text-muted-foreground" />
              </View>
            </Pressable>
          ))
        )}
      </View>
    </View>
  );
}

export default memo(EventsCalendar);
