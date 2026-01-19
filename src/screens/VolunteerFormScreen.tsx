// screens/VolunteerFormScreen.tsx
import React, { useCallback, useMemo, useRef, useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  AccessibilityInfo,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { cssInterop } from "nativewind";
import type { InvolvedStackParamList } from "../navigation/InvolvedStackNavigator";
import Container from "../shared/Container";
import useTabBarPadding from "../shared/useTabBarPadding";
import ScreenBackground from "../shared/ScreenBackground";

cssInterop(MCI, { className: "style" });

type Props = NativeStackScreenProps<InvolvedStackParamList, "VolunteerForm">;

const copy = {
  en: {
    title: "Volunteer Sign-Up",
    intro: "Thank you for your interest in volunteering! Volunteers are the backbone of the LGBTQ Center OC.",
    fullName: "Full Name",
    email: "Email Address",
    phoneOptional: "Phone Number (optional)",
    interests: "Areas of Interest",
    availability: "Availability",
    availabilityPH: "e.g., weekends, weekday evenings…",
    comments: "Comments / Notes",
    commentsPH: "Tell us why you want to volunteer or any questions you have…",
    submit: "Submit Application",
    required: "Required",
    thankYou: "Thank you for signing up!",
    thanksNext: "Our coordinator will reach out with next steps.",
    back: "Back to Get Involved",
    invalidEmail: "Please enter a valid email address.",
    invalidName: "Please enter your full name.",
    interestOptions: [
      "Youth & Young Adult Programs",
      "Transgender Services",
      "Events & Fundraisers",
      "Administrative / Office Support",
      "HIV / STI Testing Support",
      "Mental Health Programs",
      "Wherever needed",
    ],
  },
  es: {
    title: "Registro de Voluntario",
    intro: "¡Gracias por tu interés! Los voluntarios son la columna vertebral del Centro LGBTQ OC.",
    fullName: "Nombre Completo",
    email: "Correo Electrónico",
    phoneOptional: "Teléfono (opcional)",
    interests: "Áreas de Interés",
    availability: "Disponibilidad",
    availabilityPH: "p. ej., fines de semana, noches entre semana…",
    comments: "Comentarios / Notas",
    commentsPH: "Cuéntanos por qué quieres ser voluntario o tus preguntas…",
    submit: "Enviar Solicitud",
    required: "Requerido",
    thankYou: "¡Gracias por registrarte!",
    thanksNext: "Nuestro coordinador se comunicará contigo pronto.",
    back: "Volver a Participa",
    invalidEmail: "Por favor ingresa un correo válido.",
    invalidName: "Por favor ingresa tu nombre completo.",
    interestOptions: [
      "Programas para Jóvenes",
      "Servicios para Personas Transgénero",
      "Eventos y Recaudaciones",
      "Apoyo Administrativo / Oficina",
      "Apoyo en Pruebas VIH / ITS",
      "Programas de Salud Mental",
      "Donde sea necesario",
    ],
  },
} as const;

export default function VolunteerFormScreen({ navigation, route }: Props) {
  const lang: "en" | "es" = route.params?.language ?? "en";
  const t = copy[lang];
  const bottomPad = useTabBarPadding();
  const scheme = useColorScheme();
  const keyboardAppearance = scheme === "dark" ? "dark" : "light";

  useLayoutEffect(() => {
    navigation.setOptions({ title: t.title });
  }, [navigation, t.title]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [availability, setAvailability] = useState("");
  const [comments, setComments] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);

  const toggleInterest = useCallback((item: string) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  }, []);

  const validEmail = useMemo(() => /\S+@\S+\.\S+/.test(email.trim()), [email]);
  const validName = useMemo(() => fullName.trim().length >= 2, [fullName]);

  const announce = useCallback((msg: string) => {
    AccessibilityInfo.announceForAccessibility?.(msg);
  }, []);

  const focusFirstInvalid = useCallback(() => {
    if (!validName) {
      nameRef.current?.focus();
      return t.invalidName;
    }
    if (!validEmail) {
      emailRef.current?.focus();
      return t.invalidEmail;
    }
    return null;
  }, [validEmail, validName, t.invalidEmail, t.invalidName]);

  const submit = useCallback(async () => {
    const firstIssue = focusFirstInvalid();
    if (firstIssue) {
      Alert.alert(firstIssue);
      announce(firstIssue);
      return;
    }
    try {
      setSubmitting(true);
      await new Promise((r) => setTimeout(r, 700)); // mock
      setSubmitted(true);
      announce(t.thankYou);
    } finally {
      setSubmitting(false);
    }
  }, [focusFirstInvalid, announce, t.thankYou]);

  if (submitted) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <ScreenBackground />
        <Container className="flex-1">
          <View className="flex-1 justify-center">
            <View className="w-full rounded-3xl border border-primary/30 bg-primary-soft p-6 items-center gap-y-2">
              <MCI name="check-circle-outline" size={48} className="text-primary" />
              <Text className="text-xl font-display text-foreground" accessibilityRole="header">
                {t.thankYou}
              </Text>
              <Text className="text-foreground/75 text-center">{t.thanksNext}</Text>
              <Pressable
                onPress={() => navigation.navigate("InvolvedHome")}
                className="mt-2 rounded-2xl bg-primary px-4 py-3 min-h-12 items-center justify-center"
                accessibilityRole="button"
              >
                <Text className="text-primary-foreground font-sans-semibold">{t.back}</Text>
              </Pressable>
            </View>
          </View>
        </Container>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["left","right"]} className="flex-1 bg-background">
      <ScreenBackground />
      <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} className="flex-1">
        <ScrollView
          contentContainerStyle={{ paddingBottom: bottomPad }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentInsetAdjustmentBehavior="never"
        >
          <Container>
            {/* Use gap utilities instead of space-y */}
            <View className="py-6 gap-y-8">
              {/* Intro card */}
              <View>
                <View className="rounded-3xl border border-primary/20 bg-primary-soft p-5">
                  <Text className="text-primary/90 leading-relaxed">{t.intro}</Text>
                </View>
              </View>

              {/* Form */}
              <View>
                <Text className="text-2xl font-display text-foreground mb-3" accessibilityRole="header">
                  {t.title}
                </Text>

                <View className="gap-y-5">
                  <Field label={`${t.fullName} *`} error={!validName && fullName.length > 0 ? t.invalidName : undefined}>
                    <TextInput
                      ref={nameRef}
                      value={fullName}
                      onChangeText={setFullName}
                      autoCorrect={false}
                      autoCapitalize="words"
                      autoComplete="name"
                      textContentType="name"
                      returnKeyType="next"
                      onSubmitEditing={() => emailRef.current?.focus()}
                      maxLength={80}
                      keyboardAppearance={keyboardAppearance}
                      placeholderTextColor="#9AA0A6"
                      selectionColor="#f06430"
                      clearButtonMode="while-editing"
                      className="rounded-2xl border border-border/60 bg-surface px-3 py-3 text-foreground"
                      accessibilityLabel={t.fullName}
                      accessibilityHint={!validName && fullName.length > 0 ? t.invalidName : undefined}
                      onBlur={() => {
                        if (!validName && fullName.length > 0) announce(t.invalidName);
                      }}
                    />
                  </Field>

                  <Field label={`${t.email} *`} error={!validEmail && email.length > 0 ? t.invalidEmail : undefined}>
                    <TextInput
                      ref={emailRef}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      autoCorrect={false}
                      autoComplete="email"
                      textContentType="emailAddress"
                      value={email}
                      onChangeText={setEmail}
                      placeholder="you@example.com"
                      returnKeyType="next"
                      onSubmitEditing={() => phoneRef.current?.focus()}
                      keyboardAppearance={keyboardAppearance}
                      placeholderTextColor="#9AA0A6"
                      selectionColor="#f06430"
                      clearButtonMode="while-editing"
                      className="rounded-2xl border border-border/60 bg-surface px-3 py-3 text-foreground"
                      accessibilityLabel={t.email}
                      accessibilityHint={!validEmail && email.length > 0 ? t.invalidEmail : undefined}
                      onBlur={() => {
                        if (!validEmail && email.length > 0) announce(t.invalidEmail);
                      }}
                    />
                  </Field>

                  <Field label={t.phoneOptional}>
                    <TextInput
                      ref={phoneRef}
                      keyboardType="phone-pad"
                      textContentType="telephoneNumber"
                      autoComplete="tel"
                      value={phone}
                      onChangeText={setPhone}
                      placeholder="(714) 555-0123"
                      returnKeyType="done"
                      keyboardAppearance={keyboardAppearance}
                      placeholderTextColor="#9AA0A6"
                      selectionColor="#f06430"
                      className="rounded-2xl border border-border/60 bg-surface px-3 py-3 text-foreground"
                      accessibilityLabel={t.phoneOptional}
                    />
                  </Field>

                  {/* Interests */}
                  <View>
                    <Text className="mb-2 font-sans-semibold text-foreground">{t.interests}</Text>
                    <View className="gap-y-2">
                      {t.interestOptions.map((opt) => {
                        const checked = interests.includes(opt);
                        return (
                          <Pressable
                            key={opt}
                            onPress={() => toggleInterest(opt)}
                            className="flex-row items-center active:opacity-90 min-h-12"
                            hitSlop={8}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked }}
                            accessibilityLabel={opt}
                          >
                            <MCI
                              name={checked ? "checkbox-marked-outline" : "checkbox-blank-outline"}
                              size={22}
                              className="text-primary mr-2"
                            />
                            <Text className="text-foreground">{opt}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>

                  {/* Availability */}
                  <Field label={t.availability}>
                    <TextInput
                      value={availability}
                      onChangeText={setAvailability}
                      placeholder={t.availabilityPH}
                      multiline
                      textAlignVertical="top"
                      numberOfLines={4}
                      keyboardAppearance={keyboardAppearance}
                      placeholderTextColor="#9AA0A6"
                      selectionColor="#f06430"
                      className="rounded-2xl border border-border/60 bg-surface px-3 py-3 text-foreground min-h-[96px]"
                      accessibilityLabel={t.availability}
                    />
                  </Field>

                  {/* Comments */}
                  <Field label={t.comments}>
                    <TextInput
                      value={comments}
                      onChangeText={setComments}
                      placeholder={t.commentsPH}
                      multiline
                      textAlignVertical="top"
                      numberOfLines={5}
                      keyboardAppearance={keyboardAppearance}
                      placeholderTextColor="#9AA0A6"
                      selectionColor="#f06430"
                      className="rounded-2xl border border-border/60 bg-surface px-3 py-3 text-foreground min-h-[112px]"
                      accessibilityLabel={t.comments}
                    />
                  </Field>

                  {/* Submit */}
                  <Pressable
                    onPress={submit}
                    className={[
                      "rounded-2xl py-4 items-center active:opacity-90 flex-row justify-center min-h-14",
                      validEmail && validName ? "bg-primary" : "bg-muted",
                    ].join(" ")}
                    disabled={!validEmail || !validName || submitting}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !validEmail || !validName || submitting, busy: submitting }}
                  >
                    {submitting ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text
                        className={[
                          "text-base font-sans-semibold",
                          validEmail && validName ? "text-primary-foreground" : "text-muted-foreground",
                        ].join(" ")}
                      >
                        {t.submit}
                      </Text>
                    )}
                  </Pressable>

                  <Text className="text-center text-xs text-muted-foreground">* {t.required}</Text>
                </View>
              </View>
            </View>
          </Container>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label,
  children,
  error,
  className,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  className?: string;
}) {
  return (
    <View className={className}>
      <Text className="mb-1 text-sm font-sans-semibold text-foreground">{label}</Text>
      {children}
      {!!error && (
        <Text className="mt-1 text-xs text-destructive" accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}
