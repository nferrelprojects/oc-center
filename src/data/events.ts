// src/data/events.ts
import { Platform } from "react-native";

/** ----------------------------- Types & i18n ----------------------------- */
export type Labels = {
  title: string;
  search: string;
  list: string;
  calendar: string;
  noEvents: string;
  eventsOn: string;
  noEventsForDate: string;
  weekly: string;
};

export type Language = "en" | "es";

export type EventItem = {
  id: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  dateDisplay?: string; // Optional legacy field; we recompute from `date`
  time: string;
  location: string;
  description: string;
  category:
    | "Youth"
    | "Support"
    | "Fundraiser"
    | "Training"
    | "Community"
    | string;
  recurring: boolean;
};

export const labels: Record<Language, Labels> = {
  en: {
    title: "Events",
    search: "Search events…",
    list: "List",
    calendar: "Calendar",
    noEvents: "No events found",
    eventsOn: "Events on",
    noEventsForDate: "No events on this date",
    weekly: "Weekly",
  },
  es: {
    title: "Eventos",
    search: "Buscar eventos…",
    list: "Lista",
    calendar: "Calendario",
    noEvents: "No se encontraron eventos",
    eventsOn: "Eventos el",
    noEventsForDate: "No hay eventos en esta fecha",
    weekly: "Semanal",
  },
};

export const monthNames: Record<Language, readonly string[]> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  es: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
} as const;

export const dayNames: Record<Language, readonly string[]> = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  es: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
} as const;

/** --------------------------------- Data --------------------------------- */
// Demo data. Replace with your real data provider as needed.
export const eventsData: Record<Language, EventItem[]> = {
  en: [
    {
      id: "genderflood",
      title: "Genderflood (Ages 18–26)",
      date: "2025-07-30",
      dateDisplay: "July 30, 2025",
      time: "5:00 PM – 6:30 PM",
      location: "In-person at Center on 4th",
      description:
        "Genderflood is a social drop-in group for transgender, genderqueer, non-binary, and gender-questioning young adults ages 18-26.",
      category: "Youth",
      recurring: true,
    },
    {
      id: "trans-support",
      title: "Trans*itions Support Group",
      date: "2025-08-01",
      dateDisplay: "August 1, 2025",
      time: "6:00 PM – 7:30 PM",
      location: "LGBTQ Center OC, Santa Ana",
      description:
        "Weekly support group for transgender adults. A safe space to share experiences and connect with community.",
      category: "Support",
      recurring: true,
    },
    {
      id: "indigo-ball",
      title: "Indigo Ball 2025",
      date: "2025-04-26",
      dateDisplay: "April 26, 2025",
      time: "6:00 PM – 11:00 PM",
      location: "The Venue at Santa Ana Star Center",
      description:
        "Annual gala bringing together the LGBTQ+ community and allies for an evening of fundraising and celebration.",
      category: "Fundraiser",
      recurring: false,
    },
  ],
  es: [
    {
      id: "genderflood",
      title: "Genderflood (Edades 18–26)",
      date: "2025-07-30",
      dateDisplay: "30 de Julio, 2025",
      time: "5:00 PM – 6:30 PM",
      location: "En persona en Centro en 4th",
      description:
        "Grupo social para jóvenes adultos transgénero, de género diverso, no binarios y en cuestionamiento (18–26).",
      category: "Jóvenes",
      recurring: true,
    },
    {
      id: "trans-support",
      title: "Grupo de Apoyo Trans*itions",
      date: "2025-08-01",
      dateDisplay: "1 de Agosto, 2025",
      time: "6:00 PM – 7:30 PM",
      location: "Centro LGBTQ OC, Santa Ana",
      description:
        "Grupo de apoyo semanal para adultos transgénero. Espacio seguro para compartir experiencias y conectar con comunidad.",
      category: "Apoyo",
      recurring: true,
    },
  ],
};

/** ------------------------------- Utilities ------------------------------ */
const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

/** Local, timezone-safe YYYY-MM-DD from Date. */
export function toISODateLocal(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** Parse an ISO yyyy-mm-dd into a local Date without UTC shifting. */
export function fromISODateLocal(iso: string): Date {
  // Construct with local time to avoid timezone roll-back
  const [y, m, day] = iso.split("-").map((x) => parseInt(x, 10));
  return new Date(y, (m || 1) - 1, day || 1, 12); // 12:00 to avoid DST edge
}

export function formatLongDate(date: Date, lang: Language) {
  return date.toLocaleDateString(lang === "en" ? "en-US" : "es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Display label for section headers based on ISO date. */
export function formatHeaderFromISO(iso: string, lang: Language) {
  const d = fromISODateLocal(iso);
  return d.toLocaleDateString(lang === "en" ? "en-US" : "es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function categoryDotColor(category: string) {
  const c = category.toLowerCase();
  if (c.includes("youth") || c.includes("jóvenes")) return "#10b981"; // green
  if (c.includes("support") || c.includes("apoyo")) return "#3b82f6"; // blue
  if (c.includes("fundraiser") || c.includes("recaudación")) return "#6b7280"; // gray
  if (c.includes("training") || c.includes("capacitación")) return "#f59e0b"; // amber
  if (c.includes("community") || c.includes("comunidad")) return "#14b8a6"; // teal
  return "#94a3b8"; // neutral
}

export function categoryPillClasses(category: string) {
  const c = category.toLowerCase();
  if (c.includes("youth") || c.includes("jóvenes"))
    return "bg-emerald-100 text-emerald-800";
  if (c.includes("support") || c.includes("apoyo"))
    return "bg-sky-100 text-sky-800";
  if (c.includes("fundraiser") || c.includes("recaudación"))
    return "bg-amber-100 text-amber-800";
  if (c.includes("training") || c.includes("capacitación"))
    return "bg-orange-100 text-orange-800";
  if (c.includes("community") || c.includes("comunidad"))
    return "bg-surface-2 text-foreground";
  return "bg-surface-2 text-foreground";
}

export function platformRipple() {
  return Platform.select({
    android: { color: "#00000014", borderless: false },
    default: undefined,
  });
}
