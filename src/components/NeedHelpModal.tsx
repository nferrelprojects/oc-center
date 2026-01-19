// src/components/NeedHelpModal.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Modal,
  Platform,
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  BackHandler,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";

cssInterop(MCI, { className: "style" });

type HelpType = "domestic-violence" | "mental-health" | null;
type ModalState = "help-selection" | "form" | "confirmation";

export interface NeedHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: "en" | "es";
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  preferredContact: string[];
  urgency: string;
  description: string;
  safeToContact: string[];
}

export default function NeedHelpModal({ isOpen, onClose, language }: NeedHelpModalProps) {
  const t = useMemo(
    () =>
      ({
        en: {
          title: "Need Help?",
          quickExit: "Quick Exit",
          back: "Back",
          selectHelpType: "What type of support do you need?",
          domesticViolence: {
            title: "Domestic Violence Support",
            description: "Safe housing, legal advocacy, counseling, and crisis intervention",
          },
          mentalHealth: {
            title: "Mental Health Crisis",
            description: "Immediate mental health support and crisis counseling",
          },
          contactInfo: "Contact Information",
          nameOptional: "Name (optional for your safety)",
          phone: "Phone Number",
          email: "Email Address",
          preferredContact: "Preferred Contact Method",
          urgency: "Urgency Level",
          urgencyOptions: {
            immediate: "Immediate — I need help right now",
            today: "Today — within 24 hours",
            soon: "Soon — within a few days",
            planning: "Planning — not immediate",
          },
          safeToContact: "When is it safe to contact you?",
          safeOptions: {
            anytime: "Anytime",
            daytime: "Daytime only (9 AM – 5 PM)",
            evening: "Evening only (5 PM – 9 PM)",
            weekends: "Weekends only",
            specific: "I will specify safe times",
          },
          description: "Additional Information",
          descriptionPlaceholder: "Tell us more about your situation or specific needs...",
          sendRequest: "Send Help Request",
          confirmationTitle: "We've received your request",
          confirmationMessage: "You are not alone — we’ll reach out as soon as possible.",
          confirmationNote:
            "If this is an immediate emergency, call 911 or go to the nearest emergency room.",
          closeButton: "Close",
          disclaimer:
            "Your information is confidential and secure. We will only use it to provide you with support.",
          contactMethods: {
            phone: "Phone Call",
            text: "Text Message",
            email: "Email",
            secure: "Secure Portal Message",
          },
        },
        es: {
          title: "¿Necesitas Ayuda?",
          quickExit: "Salida Rápida",
          back: "Atrás",
          selectHelpType: "¿Qué tipo de apoyo necesitas?",
          domesticViolence: {
            title: "Apoyo por Violencia Doméstica",
            description: "Vivienda segura, advocacy legal, consejería e intervención de crisis",
          },
          mentalHealth: {
            title: "Crisis de Salud Mental",
            description: "Apoyo inmediato de salud mental y consejería de crisis",
          },
          contactInfo: "Información de Contacto",
          nameOptional: "Nombre (opcional por tu seguridad)",
          phone: "Número de Teléfono",
          email: "Correo Electrónico",
          preferredContact: "Método de Contacto Preferido",
          urgency: "Nivel de Urgencia",
          urgencyOptions: {
            immediate: "Inmediato — Necesito ayuda ahora mismo",
            today: "Hoy — dentro de 24 horas",
            soon: "Pronto — en unos días",
            planning: "Planificando — no es inmediato",
          },
          safeToContact: "¿Cuándo es seguro contactarte?",
          safeOptions: {
            anytime: "Cualquier momento",
            daytime: "Solo día (9 AM – 5 PM)",
            evening: "Solo tarde (5 PM – 9 PM)",
            weekends: "Solo fines de semana",
            specific: "Especificaré horarios seguros",
          },
          description: "Información Adicional",
          descriptionPlaceholder: "Cuéntanos más sobre tu situación o necesidades específicas...",
          sendRequest: "Enviar Solicitud de Ayuda",
          confirmationTitle: "Hemos recibido tu solicitud",
          confirmationMessage: "No estás solo — nos comunicaremos contigo lo antes posible.",
          confirmationNote:
            "Si esto es una emergencia inmediata, llama al 911 o ve a la sala de emergencias más cercana.",
          closeButton: "Cerrar",
          disclaimer:
            "Tu información es confidencial y segura. Solo la usaremos para brindarte apoyo.",
          contactMethods: {
            phone: "Llamada Telefónica",
            text: "Mensaje de Texto",
            email: "Correo Electrónico",
            secure: "Mensaje en Portal Seguro",
          },
        },
      } as const)[language],
    [language]
  );

  const [currentState, setCurrentState] = useState<ModalState>("help-selection");
  const [selectedHelpType, setSelectedHelpType] = useState<HelpType>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    preferredContact: [],
    urgency: "",
    description: "",
    safeToContact: [],
  });

  // Hardware back (Android): close or go back a step
  useEffect(() => {
    if (!isOpen) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (currentState === "help-selection") {
        onClose();
      } else if (currentState === "form") {
        setCurrentState("help-selection");
        setSelectedHelpType(null);
      } else {
        setCurrentState("form");
      }
      return true;
    });
    return () => sub.remove();
  }, [isOpen, currentState, onClose]);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setCurrentState("help-selection");
      setSelectedHelpType(null);
      setFormData({
        name: "",
        phone: "",
        email: "",
        preferredContact: [],
        urgency: "",
        description: "",
        safeToContact: [],
      });
    }
  }, [isOpen]);

  const isFormValid = () =>
    (formData.phone || formData.email) &&
    formData.preferredContact.length > 0 &&
    !!formData.urgency &&
    formData.safeToContact.length > 0;

  const handleSubmit = () => {
    if (!isFormValid()) return;
    setCurrentState("confirmation");
  };

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
      {/* Overlay */}
      <Pressable accessibilityRole="button" onPress={onClose} className="absolute inset-0 bg-black/50" />
      {/* Sheet */}
      <SafeAreaView edges={["top", "bottom"]} className="flex-1 items-center justify-center px-4">
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="w-full">
          <View className="relative max-h-[88vh] w-full rounded-3xl bg-surface shadow-2xl border border-border/60 overflow-hidden">
            {/* Header */}
            <View className="bg-surface border-b border-border/60">
              <View className="flex-row items-center justify-between px-4 py-3">
                <View className="flex-row items-center">
                  {currentState !== "help-selection" && (
                    <Pressable
                      onPress={() => {
                        if (currentState === "form") {
                          setCurrentState("help-selection");
                          setSelectedHelpType(null);
                        } else {
                          setCurrentState("form");
                        }
                      }}
                      accessibilityRole="button"
                      className="mr-2 p-2 rounded-full active:opacity-70"
                    >
                      <MCI name="arrow-left" size={20} className="text-foreground" />
                    </Pressable>
                  )}
                  <Text className="text-lg font-display text-foreground">{t.title}</Text>
                </View>

                <Pressable
                  onPress={onClose}
                  accessibilityLabel={t.quickExit}
                  className="flex-row items-center rounded-lg bg-red-500 px-3 py-2 active:opacity-85"
                >
                  <MCI name="close" size={16} className="text-white mr-1" />
                  <Text className="text-white font-sans-semibold">{t.quickExit}</Text>
                </Pressable>
              </View>
            </View>

            {/* Content */}
            <ScrollView
              className="px-4 pt-4"
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {currentState === "help-selection" && (
                <>
                  <Text className="text-base font-sans-semibold text-foreground text-center mb-4">
                    {t.selectHelpType}
                  </Text>

                  <View className="flex-row -mx-2">
                    <View className="w-1/2 px-2">
                      <SelectCard
                        icon="shield-outline"
                        title={t.domesticViolence.title}
                        description={t.domesticViolence.description}
                        onPress={() => {
                          setSelectedHelpType("domestic-violence");
                          setCurrentState("form");
                        }}
                      />
                    </View>
                    <View className="w-1/2 px-2">
                      <SelectCard
                        icon="brain"
                        title={t.mentalHealth.title}
                        description={t.mentalHealth.description}
                        onPress={() => {
                          setSelectedHelpType("mental-health");
                          setCurrentState("form");
                        }}
                      />
                    </View>
                  </View>
                </>
              )}

              {currentState === "form" && (
                <>
                  <View className="mb-3">
                    <Text className="text-base font-sans-semibold text-foreground">
                      {selectedHelpType === "domestic-violence" ? t.domesticViolence.title : t.mentalHealth.title}
                    </Text>
                    <Text className="text-sm text-muted-foreground mt-1">
                      {selectedHelpType === "domestic-violence"
                        ? t.domesticViolence.description
                        : t.mentalHealth.description}
                    </Text>
                  </View>

                  {/* Contact Info */}
                  <SectionTitle>{t.contactInfo}</SectionTitle>
                  <Field
                    label={t.nameOptional}
                    value={formData.name}
                    onChangeText={(name) => setFormData((p) => ({ ...p, name }))}
                    placeholder=""
                  />
                  <Field
                    label={t.phone}
                    value={formData.phone}
                    onChangeText={(phone) => setFormData((p) => ({ ...p, phone }))}
                    placeholder="(714) 555-0123"
                    keyboardType="phone-pad"
                    leftIcon="phone-outline"
                  />
                  <Field
                    label={t.email}
                    value={formData.email}
                    onChangeText={(email) => setFormData((p) => ({ ...p, email }))}
                    placeholder="you@example.com"
                    keyboardType="email-address"
                    leftIcon="email-outline"
                  />

                  {/* Preferred Contact — FIX: allow wrapping + remove negative margins */}
                  <SectionTitle>{t.preferredContact} *</SectionTitle>
                  <ChipGroup
                    options={[
                      { key: "phone", label: t.contactMethods.phone, icon: "phone" },
                      { key: "text", label: t.contactMethods.text, icon: "message-text-outline" },
                      { key: "email", label: t.contactMethods.email, icon: "email-outline" },
                      { key: "secure", label: t.contactMethods.secure, icon: "shield-check-outline" },
                    ]}
                    selected={formData.preferredContact}
                    onToggle={(key, checked) =>
                      setFormData((p) => ({
                        ...p,
                        preferredContact: checked
                          ? [...p.preferredContact, key]
                          : p.preferredContact.filter((k) => k !== key),
                      }))
                    }
                    wrap
                  />

                  {/* Urgency */}
                  <SectionTitle>{t.urgency} *</SectionTitle>
                  <RadioList
                    value={formData.urgency}
                    onChange={(urgency) => setFormData((p) => ({ ...p, urgency }))}
                    options={[
                      { key: "immediate", label: t.urgencyOptions.immediate, icon: "alert" },
                      { key: "today", label: t.urgencyOptions.today, icon: "clock-outline" },
                      { key: "soon", label: t.urgencyOptions.soon, icon: "calendar-clock" },
                      { key: "planning", label: t.urgencyOptions.planning, icon: "calendar-outline" },
                    ]}
                  />

                  {/* Safe to contact */}
                  <SectionTitle>{t.safeToContact} *</SectionTitle>
                  <ChipGroup
                    options={[
                      { key: "anytime", label: t.safeOptions.anytime, icon: "clock-check-outline" },
                      { key: "daytime", label: t.safeOptions.daytime, icon: "white-balance-sunny" },
                      { key: "evening", label: t.safeOptions.evening, icon: "weather-night" },
                      { key: "weekends", label: t.safeOptions.weekends, icon: "calendar-weekend" },
                      { key: "specific", label: t.safeOptions.specific, icon: "calendar-edit" },
                    ]}
                    selected={formData.safeToContact}
                    onToggle={(key, checked) =>
                      setFormData((p) => ({
                        ...p,
                        safeToContact: checked
                          ? [...p.safeToContact, key]
                          : p.safeToContact.filter((k) => k !== key),
                      }))
                    }
                    wrap
                  />

                  {/* Description */}
                  <SectionTitle>{t.description}</SectionTitle>
                  <TextInput
                    multiline
                    numberOfLines={4}
                    placeholder={t.descriptionPlaceholder}
                    placeholderTextColor="rgba(148,163,184,0.9)"
                    value={formData.description}
                    onChangeText={(description) => setFormData((p) => ({ ...p, description }))}
                    className="min-h-[110px] rounded-xl border border-border/60 bg-surface px-3 py-3 text-foreground"
                    style={{ textAlignVertical: "top" }}
                  />

                  {/* Submit */}
                  <Pressable
                    disabled={!isFormValid()}
                    onPress={handleSubmit}
                    className={`mt-5 rounded-xl px-4 py-3 items-center ${isFormValid() ? "bg-primary" : "bg-muted"}`}
                  >
                    <Text
                      className={`font-sans-semibold ${
                        isFormValid() ? "text-primary-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {t.sendRequest}
                    </Text>
                  </Pressable>

                  <Text className="mt-3 text-center text-xs text-muted-foreground">{t.disclaimer}</Text>
                </>
              )}

              {currentState === "confirmation" && (
                <View className="items-center py-10">
                  <View className="w-14 h-14 rounded-full bg-green-500 items-center justify-center mb-4">
                    <MCI name="check" size={28} className="text-white" />
                  </View>
                  <Text className="text-lg font-display text-foreground mb-2">{t.confirmationTitle}</Text>
                  <Text className="text-foreground/80 text-center px-4 mb-3">{t.confirmationMessage}</Text>
                  <Text className="text-xs text-muted-foreground text-center px-6 italic">{t.confirmationNote}</Text>

                  <Pressable onPress={onClose} className="mt-6 rounded-xl bg-primary px-5 py-3">
                    <Text className="text-primary-foreground font-sans-semibold">{t.closeButton}</Text>
                  </Pressable>
                </View>
              )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

/* ---------- subcomponents ---------- */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text className="mt-4 mb-2 text-sm font-sans-semibold text-foreground">{children}</Text>;
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  leftIcon,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
  leftIcon?: React.ComponentProps<typeof MCI>["name"];
}) {
  return (
    <View className="mb-3">
      <Text className="text-xs font-sans-medium text-muted-foreground mb-1">{label}</Text>
      <View className="flex-row items-center rounded-xl border border-border/60 bg-surface px-3">
        {leftIcon ? <MCI name={leftIcon} size={18} className="text-muted-foreground mr-2" /> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(148,163,184,0.9)"
          keyboardType={keyboardType}
          className="flex-1 py-3 text-foreground"
        />
      </View>
    </View>
  );
}

function SelectCard({
  icon,
  title,
  description,
  onPress,
}: {
  icon: React.ComponentProps<typeof MCI>["name"];
  title: string;
  description: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-2xl border-2 border-border/60 bg-surface p-4 active:opacity-90"
      style={{
        elevation: 1.5,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
      }}
    >
      <View className="items-center mb-2">
        <View className="h-10 w-10 rounded-full bg-primary items-center justify-center">
          <MCI name={icon} size={22} className="text-primary-foreground" />
        </View>
      </View>
      <Text className="text-center font-sans-semibold text-foreground">{title}</Text>
      <Text className="mt-1 text-center text-xs text-muted-foreground">{description}</Text>
    </Pressable>
  );
}

function Chip({
  label,
  icon,
  selected,
  onToggle,
}: {
  label: string;
  icon?: React.ComponentProps<typeof MCI>["name"];
  selected: boolean;
  onToggle: (next: boolean) => void;
}) {
  return (
    <Pressable
      onPress={() => onToggle(!selected)}
      className={`mr-2 mb-2 rounded-full border px-3 py-2 flex-row items-center shrink-0 ${
        selected ? "bg-primary border-primary" : "bg-surface border-border/60"
      }`}
    >
      {icon ? (
        <MCI
          name={icon}
          size={16}
          className={`mr-1 ${selected ? "text-primary-foreground" : "text-muted-foreground"}`}
        />
      ) : null}
      <Text className={`text-xs font-sans-medium ${selected ? "text-primary-foreground" : "text-foreground"}`}>
        {label}
      </Text>
    </Pressable>
  );
}

/**
 * ChipGroup
 * - When `wrap` is true: wraps chips to new lines, preventing right-edge clipping.
 * - When `wrap` is false: horizontally scrolls so long labels don't get cut off.
 * - Removed negative container margins to avoid clipping inside the rounded/overflow-hidden sheet.
 */
function ChipGroup({
  options,
  selected,
  onToggle,
  wrap,
}: {
  options: { key: string; label: string; icon?: React.ComponentProps<typeof MCI>["name"] }[];
  selected: string[];
  onToggle: (key: string, checked: boolean) => void;
  wrap?: boolean;
}) {
  const chips = options.map((opt) => (
    <Chip
      key={opt.key}
      label={opt.label}
      icon={opt.icon}
      selected={selected.includes(opt.key)}
      onToggle={(next) => onToggle(opt.key, next)}
    />
  ));

  if (wrap) {
    return <View className="flex-row flex-wrap items-start">{chips}</View>;
  }

  // Non-wrapping variant: horizontal scroll so nothing is cut off on small screens
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingRight: 8 }}
      className="-ml-1"
    >
      <View className="flex-row items-center">{chips}</View>
    </ScrollView>
  );
}

function RadioList({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { key: string; label: string; icon?: React.ComponentProps<typeof MCI>["name"] }[];
}) {
  return (
    <View style={{ rowGap: 8 }}>
      {options.map((o) => {
        const checked = value === o.key;
        return (
          <Pressable
            key={o.key}
            onPress={() => onChange(o.key)}
            className="flex-row items-center rounded-xl border border-border/60 bg-surface px-3 py-2 active:opacity-90"
          >
            <MCI name={o.icon ?? "radiobox-blank"} size={18} className="text-muted-foreground mr-2" />
            <View className="h-5 w-5 mr-3 items-center justify-center">
              <View className={`h-5 w-5 rounded-full border ${checked ? "border-primary bg-primary" : "border-border/60"}`}>
                {checked ? <MCI name="check" size={16} className="text-primary-foreground" /> : null}
              </View>
            </View>
            <Text className="flex-1 text-foreground">{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
