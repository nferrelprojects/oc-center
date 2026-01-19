// src/screens/ReferralFormScreen.tsx
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { SettingsStackParamList } from "../navigation/SettingsStackNavigator";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<SettingsStackParamList, "ReferralForm">;

export default function ReferralFormScreen({ navigation, route }: Props) {
  const language = route.params?.language ?? "en";
  const t = useMemo(
    () =>
      ({
        en: {
          title: "Referral Submission",
          intro:
            "Use this form to refer a client to LGBTQ Center OC services. This will be sent to our intake team. Please complete with the client's consent.",
          clientInfo: "Client Information",
          referrerInfo: "Referring Party Information",
          clientName: "Client Name",
          clientPhone: "Client Phone",
          clientEmail: "Client Email",
          preferredLanguage: "Preferred Language",
          reasonForReferral: "Reason for Referral / Needs",
          urgentConcerns: "Any urgent concerns?",
          referrerName: "Your Name",
          organization: "Organization",
          referrerContact: "Your Phone or Email",
          role: "Your Role/Relationship",
          submit: "Submit Referral",
          required: "Required",
          languages: { english: "English", spanish: "Spanish", other: "Other" },
          roles: {
            helpline: "211 Helpline Operator",
            social: "Social Worker",
            counselor: "Counselor",
            nurse: "Nurse",
            other: "Other",
          },
          thankYou: "Referral submitted successfully!",
          thankYouMessage:
            "Our staff will reach out to the client within 2 business days. For questions about referrals, call (714) 953-5428.",
          backToSettings: "Back to Settings",
          chooseLanguage: "Select language",
          chooseRole: "Select role",
        },
        es: {
          title: "Envío de Referencia",
          intro:
            "Use este formulario para referir un cliente a los servicios del Centro LGBTQ OC. Se enviará a nuestro equipo de admisión. Complete con el consentimiento del cliente.",
          clientInfo: "Información del Cliente",
          referrerInfo: "Información de quien refiere",
          clientName: "Nombre del Cliente",
          clientPhone: "Teléfono del Cliente",
          clientEmail: "Correo del Cliente",
          preferredLanguage: "Idioma Preferido",
          reasonForReferral: "Razón / Necesidades",
          urgentConcerns: "¿Alguna preocupación urgente?",
          referrerName: "Su Nombre",
          organization: "Organización",
          referrerContact: "Su Teléfono o Correo",
          role: "Su Rol/Relación",
          submit: "Enviar Referencia",
          required: "Requerido",
          languages: { english: "Inglés", spanish: "Español", other: "Otro" },
          roles: {
            helpline: "Operador de Línea 211",
            social: "Trabajador Social",
            counselor: "Consejero",
            nurse: "Enfermera",
            other: "Otro",
          },
          thankYou: "¡Referencia enviada exitosamente!",
          thankYouMessage:
            "Nuestro personal contactará al cliente dentro de 2 días hábiles. Para preguntas, llame al (714) 953-5428.",
          backToSettings: "Volver a Ajustes",
          chooseLanguage: "Seleccionar idioma",
          chooseRole: "Seleccionar rol",
        },
      } as const)[language],
    [language]
  );

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    preferredLanguage: "",
    reasonForReferral: "",
    urgentConcerns: "",
    referrerName: "",
    organization: "",
    referrerContact: "",
    role: "",
  });

  const tabPad = useTabBarPadding();

  const handleSubmit = () => {
    // TODO: send to backend
    // console.log("Referral form:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
        <ScreenBackground />
        <ScrollView
          contentContainerStyle={{ paddingBottom: tabPad }}
          contentInsetAdjustmentBehavior="never"
        >
          <View className="px-4 py-10 items-center">
            <View className="w-16 h-16 rounded-full bg-green-100 items-center justify-center mb-4">
              <MCI name="check" size={28} className="text-green-600" />
            </View>
            <Text className="text-xl font-display text-green-600 mb-2">
              {t.thankYou}
            </Text>
            <Text className="text-center text-foreground/80 px-6">
              {t.thankYouMessage}
            </Text>

            <Pressable
              onPress={() => navigation.goBack()}
              className="mt-6 rounded-2xl bg-foreground/90 px-5 py-3.5 active:opacity-85"
            >
              <Text className="text-white font-sans-semibold">
                {t.backToSettings}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingBottom: tabPad }}
        contentInsetAdjustmentBehavior="never"
      >
        {/* Header */}
        <View className="px-5 py-4 border-b border-border/60 bg-background">
          <Text className="text-xl font-display text-foreground text-center">
            {t.title}
          </Text>
        </View>

        <View className="p-5">
          {/* Instructions */}
          <Text className="text-sm text-muted-foreground mb-6">
            {t.intro}
          </Text>

          {/* Client Information */}
          <Fieldset title={t.clientInfo}>
            <Field
              label={`${t.clientName} *`}
              value={form.clientName}
              onChangeText={(v) => setForm((p) => ({ ...p, clientName: v }))}
            />
            <Field
              label={t.clientPhone}
              value={form.clientPhone}
              onChangeText={(v) => setForm((p) => ({ ...p, clientPhone: v }))}
              keyboardType="phone-pad"
            />
            <Field
              label={t.clientEmail}
              value={form.clientEmail}
              onChangeText={(v) => setForm((p) => ({ ...p, clientEmail: v }))}
              keyboardType="email-address"
            />

            {/* Preferred Language (chips) */}
            <Text className="text-xs font-sans-semibold text-muted-foreground mb-1">
              {t.preferredLanguage}
            </Text>
            <ChipRow
              value={form.preferredLanguage}
              onChange={(v) => setForm((p) => ({ ...p, preferredLanguage: v }))}
              options={[
                { key: "english", label: t.languages.english },
                { key: "spanish", label: t.languages.spanish },
                { key: "other", label: t.languages.other },
              ]}
              placeholder={t.chooseLanguage}
            />

            <Area
              label={`${t.reasonForReferral} *`}
              value={form.reasonForReferral}
              onChangeText={(v) =>
                setForm((p) => ({ ...p, reasonForReferral: v }))
              }
              placeholder={
                language === "en"
                  ? "Describe what services the person needs..."
                  : "Describe qué servicios necesita la persona..."
              }
            />
            <Area
              label={t.urgentConcerns}
              value={form.urgentConcerns}
              onChangeText={(v) => setForm((p) => ({ ...p, urgentConcerns: v }))}
              numberOfLines={2}
            />
          </Fieldset>

          {/* Referrer Information */}
          <Fieldset title={t.referrerInfo}>
            <Field
              label={`${t.referrerName} *`}
              value={form.referrerName}
              onChangeText={(v) => setForm((p) => ({ ...p, referrerName: v }))}
            />
            <Field
              label={`${t.organization} *`}
              value={form.organization}
              onChangeText={(v) => setForm((p) => ({ ...p, organization: v }))}
              placeholder={language === "en" ? "211 OC, Clinic, etc." : "211 OC, Clínica, etc."}
            />
            <Field
              label={`${t.referrerContact} *`}
              value={form.referrerContact}
              onChangeText={(v) =>
                setForm((p) => ({ ...p, referrerContact: v }))
              }
              placeholder={language === "en" ? "Phone or email" : "Teléfono o correo"}
            />

            {/* Role (chips) */}
            <Text className="text-xs font-sans-semibold text-muted-foreground mb-1">
              {t.role}
            </Text>
            <ChipRow
              value={form.role}
              onChange={(v) => setForm((p) => ({ ...p, role: v }))}
              options={[
                { key: "helpline", label: t.roles.helpline },
                { key: "social", label: t.roles.social },
                { key: "counselor", label: t.roles.counselor },
                { key: "nurse", label: t.roles.nurse },
                { key: "other", label: t.roles.other },
              ]}
              placeholder={t.chooseRole}
            />
          </Fieldset>

          {/* Submit */}
          <Pressable
            onPress={handleSubmit}
            disabled={
              !form.clientName ||
              !form.reasonForReferral ||
              !form.referrerName ||
              !form.organization ||
              !form.referrerContact
            }
            className={`mt-2 rounded-2xl px-4 py-3.5 items-center ${
              form.clientName &&
              form.reasonForReferral &&
              form.referrerName &&
              form.organization &&
              form.referrerContact
                ? "bg-primary"
                : "bg-muted"
            }`}
          >
            <Text
              className={`font-sans-semibold ${
                form.clientName &&
                form.reasonForReferral &&
                form.referrerName &&
                form.organization &&
                form.referrerContact
                  ? "text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {t.submit}
            </Text>
          </Pressable>

          <Text className="text-center text-xs text-muted-foreground mt-3">
            * {t.required}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- UI helpers ---------- */

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mb-6 rounded-3xl border border-border/60 bg-surface">
      <Text className="px-4 pt-3 text-lg font-sans-semibold text-foreground">{title}</Text>
      <View className="p-4 pt-2">{children}</View>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
}) {
  return (
    <View className="mb-3">
      <Text className="text-xs font-sans-semibold text-muted-foreground mb-1">{label}</Text>
      <View className="rounded-2xl border border-border/60 bg-surface px-3">
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(148,163,184,0.9)"
          keyboardType={keyboardType}
          className="py-3 text-foreground"
        />
      </View>
    </View>
  );
}

function Area({
  label,
  value,
  onChangeText,
  placeholder,
  numberOfLines = 4,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  numberOfLines?: number;
}) {
  return (
    <View className="mb-3">
      <Text className="text-xs font-sans-semibold text-muted-foreground mb-1">{label}</Text>
      <View className="rounded-2xl border border-border/60 bg-surface px-3">
        <TextInput
          multiline
          numberOfLines={numberOfLines}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(148,163,184,0.9)"
          className="py-3 min-h-[96px] text-foreground"
          style={{ textAlignVertical: "top" }}
        />
      </View>
    </View>
  );
}

function ChipRow({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { key: string; label: string }[];
  placeholder: string;
}) {
  return (
    <View className="flex-row flex-wrap -mr-2 mb-3">
      {options.map((opt) => {
        const selected = value === opt.key;
        return (
          <Pressable
            key={opt.key}
            onPress={() => onChange(opt.key)}
            className={`mr-2 mb-2 rounded-full border px-3 py-2 ${
              selected ? "bg-primary border-primary" : "bg-surface border-border/60"
            }`}
          >
            <Text
              className={`text-xs font-sans-semibold ${
                selected ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
      {!value ? (
        <Text className="text-xs text-muted-foreground w-full mt-1">{placeholder}</Text>
      ) : null}
    </View>
  );
}
