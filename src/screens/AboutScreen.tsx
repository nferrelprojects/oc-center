import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { SettingsStackParamList } from "../navigation/SettingsStackNavigator";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<SettingsStackParamList, "About">;

const content = {
  en: {
    title: "About Us",
    mission:
      "The LGBTQ Center OC's mission is to advocate on behalf of the Orange County Lesbian Gay Bisexual Transgender and Queer/Questioning communities and provide services that ensure its well-being and positive identity.",
    history:
      "Founded in 1971 as a volunteer organization and incorporated in 1975, the LGBTQ Center OC is one of the oldest LGBTQ community centers in the United States. Over the years, the Center has grown to provide services to more than 20,000 individuals annually, across a broad spectrum of ages, cultures, and backgrounds.",
    ethos:
      "At the LGBTQ Center OC, all members and allies of the LGBTQ community join in a network of support and unity. Our life-affirming programs focus on empowerment, and our advocacy efforts focus on speaking out against hate and discrimination. We exist so that every segment of the LGBTQ population of Orange County has the resources needed to thrive.",
    priorities: "Strategic Priorities",
    strengthenYouth: "Strengthen Youth",
    strengthenYouthDesc: "Support LGBTQ youth in positive identity development",
    improveHealth: "Improve Health & Well-Being",
    improveHealthDesc:
      "Provide high-quality health promotion and mental health programming",
    buildSocial: "Build Social Capital",
    buildSocialDesc:
      "Foster community and positive identity for LGBTQ people and allies",
    advocate: "Advocate for Social Justice",
    advocateDesc: "Engage in policy and advocacy to fight discrimination",
    team:
      "Our dedicated staff and volunteers work tirelessly to fulfill this mission.",
    contactUs: "Contact Us",
  },
  es: {
    title: "Acerca de Nosotros",
    mission:
      "La misión del Centro LGBTQ OC es abogar en nombre de las comunidades Lesbianas, Gays, Bisexuales, Transgénero y Queer/Cuestionando del Condado de Orange y proporcionar servicios que aseguren su bienestar e identidad positiva.",
    history:
      "Fundado en 1971 como una organización voluntaria e incorporado en 1975, el Centro LGBTQ OC es uno de los centros comunitarios LGBTQ más antiguos de los Estados Unidos. A lo largo de los años, el Centro ha crecido para proporcionar servicios a más de 20,000 individuos anualmente, a través de un amplio espectro de edades, culturas y antecedentes.",
    ethos:
      "En el Centro LGBTQ OC, todos los miembros y aliados de la comunidad LGBTQ se unen en una red de apoyo y unidad. Nuestros programas que afirman la vida se enfocan en el empoderamiento, y nuestros esfuerzos de advocacy se enfocan en hablar contra el odio y la discriminación.",
    priorities: "Prioridades Estratégicas",
    strengthenYouth: "Fortalecer a los Jóvenes",
    strengthenYouthDesc:
      "Apoyar a los jóvenes LGBTQ en el desarrollo de identidad positiva",
    improveHealth: "Mejorar la Salud y el Bienestar",
    improveHealthDesc:
      "Proporcionar programación de alta calidad de promoción de la salud y salud mental",
    buildSocial: "Construir Capital Social",
    buildSocialDesc:
      "Fomentar la comunidad e identidad positiva para personas LGBTQ y aliados",
    advocate: "Abogar por la Justicia Social",
    advocateDesc:
      "Participar en políticas y advocacy para luchar contra la discriminación",
    team:
      "Nuestro personal dedicado y voluntarios trabajan incansablemente para cumplir esta misión.",
    contactUs: "Contáctanos",
  },
} as const;

export default function AboutScreen({ route }: Props) {
  const language = route.params?.language ?? "en";
  const t = content[language];
  const bottomPad = useTabBarPadding();

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        contentInsetAdjustmentBehavior="never"
      >
        {/* Header Image */}
        <View className="p-5">
          <Image
            source={{
              uri:
                "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=80",
            }}
            resizeMode="cover"
            style={{ width: "100%", height: 140, borderRadius: 20 }}
            className="bg-surface-2"
          />
        </View>

        {/* Mission */}
        <View className="px-5">
          <View className="rounded-2xl border border-border/60 bg-surface overflow-hidden">
            <View className="flex-row">
              <View className="w-1.5 bg-primary" />
              <View className="flex-1 p-5">
                <Text className="text-lg text-foreground/90">
                  “{t.mission}”
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* History */}
        <Section>
          <SectionTitle>
            {language === "en" ? "Our History" : "Nuestra Historia"}
          </SectionTitle>
          <SectionBody>{t.history}</SectionBody>
        </Section>

        {/* Ethos */}
        <Section>
          <SectionTitle>
            {language === "en" ? "Our Community" : "Nuestra Comunidad"}
          </SectionTitle>
          <SectionBody>{t.ethos}</SectionBody>
        </Section>

        {/* Strategic Priorities */}
        <Section>
          <Text className="text-lg font-sans-semibold text-foreground mb-3">
            {t.priorities}
          </Text>

          <View className="gap-y-3">
            <Priority
              icon="account-group-outline"
              title={t.strengthenYouth}
              desc={t.strengthenYouthDesc}
              className="text-green-600"
            />
            <Priority
              icon="heart-outline"
              title={t.improveHealth}
              desc={t.improveHealthDesc}
              className="text-red-600"
            />
            <Priority
              icon="brain"
              title={t.buildSocial}
              desc={t.buildSocialDesc}
              className="text-blue-600"
            />
            <Priority
              icon="shield-outline"
              title={t.advocate}
              desc={t.advocateDesc}
              className="text-primary"
            />
          </View>
        </Section>

        {/* Team Note */}
        <Section>
          <View className="rounded-2xl border border-border/60 bg-surface-2 p-5">
            <Text className="text-foreground/80 text-center">{t.team}</Text>
          </View>
        </Section>

        {/* Contact CTA */}
        <View className="px-5 pb-6">
          <Pressable
            onPress={() =>
              Linking.openURL("mailto:info@lgbtqcenteroc.org").catch(() => {})
            }
            className="rounded-2xl bg-primary px-4 py-3.5 active:opacity-90"
          >
            <Text className="text-center font-sans-semibold text-primary-foreground">
              {t.contactUs}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* Helpers */
function Section({ children }: { children: React.ReactNode }) {
  return <View className="px-5 mt-6">{children}</View>;
}
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text className="text-lg font-sans-semibold text-foreground mb-2">{children}</Text>
  );
}
function SectionBody({ children }: { children: React.ReactNode }) {
  return <Text className="text-foreground/80 leading-relaxed">{children}</Text>;
}

function Priority({
  icon,
  title,
  desc,
  className,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  title: string;
  desc: string;
  className?: string;
}) {
  return (
    <View className="flex-row items-start">
      <MCI name={icon} size={22} className={`mr-3 mt-0.5 ${className ?? ""}`} />
      <View className="flex-1">
        <Text className="font-sans-semibold text-foreground">{title}</Text>
        <Text className="text-sm text-muted-foreground mt-0.5">{desc}</Text>
      </View>
    </View>
  );
}
