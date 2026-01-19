// src/screens/ProgramsScreen.tsx
import React, { useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  Platform,
  useWindowDimensions,
  PixelRatio,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ProgramsStackParamList } from "../navigation/ProgramsStackNavigator";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<ProgramsStackParamList, "ProgramsList">;

type ProgramItem = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentProps<typeof MCI>["name"];
  colorClass: string;
};

const programs: Record<"en" | "es", ProgramItem[]> = {
  en: [
    {
      id: "hiv-sti",
      title: "HIV & STI Testing and Prevention",
      description:
        "Free, confidential HIV testing in a non-judgmental environment",
      icon: "heart-outline",
      colorClass: "text-red-500",
    },
    {
      id: "transgender",
      title: "Transgender Services",
      description:
        "Trans*itions Health and Wellness: the only trans-specific health program in OC",
      icon: "account-group-outline",
      colorClass: "text-blue-500",
    },
    {
      id: "youth",
      title: "Youth & Young Adult Programs",
      description:
        "Safe space and support for LGBTQ+ youth to live and learn",
      icon: "account-group",
      colorClass: "text-green-500",
    },
    {
      id: "mental-health",
      title: "Mental Health Counseling",
      description:
        "Individual, couples & family therapy in our safe space",
      icon: "brain",
      colorClass: "text-slate-600",
    },
    {
      id: "housing",
      title: "Housing & Social Services",
      description:
        "Housing assistance and social services for LGBTQ+ individuals",
      icon: "home-outline",
      colorClass: "text-orange-500",
    },
    {
      id: "immigration",
      title: "Immigration Resources",
      description:
        "Legal assistance and resources for LGBTQ+ immigrants",
      icon: "file-document-outline",
      colorClass: "text-indigo-500",
    },
    {
      id: "training",
      title: "Training & Education",
      description:
        "LGBTQ+ cultural competency training for organizations",
      icon: "briefcase-outline",
      colorClass: "text-teal-500",
    },
  ],
  es: [
    {
      id: "hiv-sti",
      title: "Pruebas y Prevención de VIH y ITS",
      description:
        "Pruebas gratuitas y confidenciales de VIH en un ambiente sin prejuicios",
      icon: "heart-outline",
      colorClass: "text-red-500",
    },
    {
      id: "transgender",
      title: "Servicios para Personas Transgénero",
      description:
        "Trans*itions Salud y Bienestar: el único programa específico para trans en OC",
      icon: "account-group-outline",
      colorClass: "text-blue-500",
    },
    {
      id: "youth",
      title: "Programas para Jóvenes y Adultos Jóvenes",
      description:
        "Espacio seguro y apoyo para jóvenes LGBTQ+ para vivir y aprender",
      icon: "account-group",
      colorClass: "text-green-500",
    },
    {
      id: "mental-health",
      title: "Consejería de Salud Mental",
      description:
        "Terapia individual, de pareja y familiar en nuestro espacio seguro",
      icon: "brain",
      colorClass: "text-slate-600",
    },
    {
      id: "housing",
      title: "Vivienda y Servicios Sociales",
      description:
        "Asistencia de vivienda y servicios sociales para individuos LGBTQ+",
      icon: "home-outline",
      colorClass: "text-orange-500",
    },
    {
      id: "immigration",
      title: "Recursos de Inmigración",
      description:
        "Asistencia legal y recursos para inmigrantes LGBTQ+",
      icon: "file-document-outline",
      colorClass: "text-indigo-500",
    },
    {
      id: "training",
      title: "Capacitación y Educación",
      description:
        "Capacitación en competencia cultural LGBTQ+ para organizaciones",
      icon: "briefcase-outline",
      colorClass: "text-teal-500",
    },
  ],
};

const strings = {
  en: {
    title: "Programs & Services",
    searchPlaceholder: "Search programs",
    emptyTitle: "No programs found",
    emptySubtitle: "Try a different term or clear the search.",
  },
  es: {
    title: "Programas y Servicios",
    searchPlaceholder: "Buscar programas",
    emptyTitle: "No se encontraron programas",
    emptySubtitle: "Prueba con otro término o limpia la búsqueda.",
  },
} as const;

// Toggle density if you want to force a look:
// 'auto' | 'compact' | 'comfortable'
const DENSITY: "auto" | "compact" | "comfortable" = "auto";

export default function ProgramsScreen({ navigation, route }: Props) {
  const language = route.params?.language ?? "en";
  const t = strings[language];
  const bottomPad = useTabBarPadding();
  const { width } = useWindowDimensions();

  const comfortable =
    DENSITY === "comfortable"
      ? true
      : DENSITY === "compact"
      ? false
      : width >= 360 || PixelRatio.getFontScale() > 1;

  const [query, setQuery] = useState("");
  const data = programs[language];

  const filtered = useMemo(() => {
    if (!query.trim()) return data;
    const q = query.trim().toLowerCase();
    return data.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [data, query]);

  const handlePress = useCallback(
    (id: string) => () =>
      navigation.navigate("ProgramDetail", { programId: id, language }),
    [navigation, language],
  );

  const renderItem = useCallback(
    ({ item }: { item: ProgramItem }) => (
      <ProgramCard item={item} onPress={handlePress(item.id)} comfortable={comfortable} />
    ),
    [handlePress, comfortable],
  );

  const keyExtractor = useCallback((item: ProgramItem) => item.id, []);

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <FlatList
        data={filtered}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad }}
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View className="pt-4 pb-5">
            <Text className="text-2xl font-display text-foreground">
              {t.title}
            </Text>
            <Text className="text-sm text-muted-foreground mt-1">
              {language === "es"
                ? "Encuentra servicios, apoyo y recursos comunitarios."
                : "Find services, support, and community resources."}
            </Text>

            {/* Search field */}
            <View className="mt-4 flex-row items-center rounded-2xl border border-border/60 bg-surface px-4 py-2.5">
              <MCI
                name="magnify"
                size={20}
                className="text-muted-foreground mr-2"
                accessibilityElementsHidden
                importantForAccessibility="no"
              />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={t.searchPlaceholder}
                placeholderTextColor="#9AA1AC"
                className="flex-1 text-foreground text-sm"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                clearButtonMode="while-editing"
                accessibilityLabel={t.searchPlaceholder}
                style={{
                  paddingVertical: Platform.OS === "ios" ? 8 : 6,
                  minHeight: 40, // 48px touch target including padding
                }}
              />
              {query.length > 0 && (
                <Pressable
                  onPress={() => setQuery("")}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel={
                    language === "es" ? "Limpiar búsqueda" : "Clear search"
                  }
                  className="ml-1 active:opacity-80"
                >
                  <MCI
                    name="close-circle"
                    size={18}
                    className="text-muted-foreground"
                    accessibilityElementsHidden
                    importantForAccessibility="no"
                  />
                </Pressable>
              )}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View
            className="items-center justify-center"
            style={{ paddingTop: width > 360 ? 48 : 32 }}
          >
            <MCI
              name="folder-search-outline"
              size={36}
              className="text-muted-foreground mb-2"
              accessibilityElementsHidden
              importantForAccessibility="no"
            />
            <Text className="text-base font-sans-semibold text-foreground">
              {t.emptyTitle}
            </Text>
            <Text className="text-xs text-muted-foreground mt-1">
              {t.emptySubtitle}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const ProgramCard = React.memo(function ProgramCard({
  item,
  onPress,
  comfortable,
}: {
  item: ProgramItem;
  onPress: () => void;
  comfortable: boolean;
}) {
  const ICON_SIZE = comfortable ? 24 : 22;
  const CHEVRON_SIZE = comfortable ? 22 : 20;
  const TITLE_CLASS = "font-sans-semibold text-foreground";
  const DESC_CLASS = "text-muted-foreground";

  return (
    <Pressable
      onPress={onPress}
      className="relative mb-3 rounded-3xl border border-border/60 bg-surface px-4 active:opacity-90"
      android_ripple={{ color: "#00000014", borderless: false }}
      accessibilityRole="button"
      accessibilityLabel={item.title}
      accessibilityHint="Opens program details"
      hitSlop={8}
      style={{
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        paddingVertical: comfortable ? 16 : 14,
        minHeight: comfortable ? 82 : 68,
      }}
      testID={`program-card-${item.id}`}
    >
      {/* Removed left accent bar per request */}
      <View className="flex-row items-center">
        <View className="mr-3 h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
          <MCI name={item.icon} size={ICON_SIZE} className={item.colorClass} />
        </View>
        <View className="flex-1">
          <Text
            className={TITLE_CLASS}
            style={{ fontSize: comfortable ? 17 : 16, lineHeight: comfortable ? 22 : 20 }}
          >
            {item.title}
          </Text>
          <Text
            className={`${DESC_CLASS} mt-0.5`}
            style={{ fontSize: comfortable ? 13.5 : 12, lineHeight: comfortable ? 18 : 16 }}
          >
            {item.description}
          </Text>
        </View>
        <MCI
          name="chevron-right"
          size={CHEVRON_SIZE}
          className="text-muted-foreground ml-2"
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
      </View>
    </Pressable>
  );
});
