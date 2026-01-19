// src/components/HelpActionButton.tsx
import React, { memo, useMemo, useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
  useColorScheme,
  type StyleProp,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons as MCI } from "@expo/vector-icons";

type Props = {
  onPress: () => void;
  /** Main heading, e.g., "Need Help?" */
  label: string;
  /** Subtext under the title, e.g., "Opens a confidential help form" */
  subtitle?: string;
  /** Screen reader hint (read after the label). If not provided, we'll reuse `subtitle`. */
  hint?: string;
  testID?: string;
  disabled?: boolean;

  /**
   * Kept for backward compatibility. The banner always shows icon + text.
   * Values are ignored visually but won't break existing call sites.
   */
  variant?: "auto" | "icon" | "icon+label";

  /** Optional accent override. Used for the border if you don't use the gradient props. */
  color?: string;
  /** Icon override (defaults to "shield-alert" for crisis/support vibe). */
  iconName?: React.ComponentProps<typeof MCI>["name"];
  /** Container style override for the pressable card. */
  style?: StyleProp<ViewStyle>;

  /** Customize gradient to match brand; defaults map to Tailwind orange-500 → orange-600. */
  gradientFrom?: string;
  gradientTo?: string;
};

const ORANGE_500 = "#F97316";
const ORANGE_600 = "#EA580C";
const WHITE = "#FFFFFF";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const HelpActionButton = memo(function HelpActionButton({
  onPress,
  label,
  subtitle,
  hint,
  testID = "help-action",
  disabled = false,
  // variant is intentionally ignored for this banner look:
  variant, // eslint-disable-line @typescript-eslint/no-unused-vars
  color,
  iconName = "shield-alert",
  style,
  gradientFrom = ORANGE_500,
  gradientTo = ORANGE_600,
}: Props) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const tokens = useMemo(
    () => ({
      border: color ?? ORANGE_500,
      ripple: "rgba(255,255,255,0.20)",
      pressedOverlay: "rgba(255,255,255,0.08)",
      subtitle: "rgba(255,255,255,0.92)",
      disabledOpacity: 0.55,
      // platform shadows
      shadowIOS: {
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
      } as ViewStyle,
      shadowAndroid: { elevation: 3 } as ViewStyle,
    }),
    [color]
  );

  // subtle press scale
  const scale = useRef(new Animated.Value(1)).current;
  const animateTo = (v: number) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, stiffness: 260, damping: 22 }).start();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => animateTo(0.98)}
      onPressOut={() => animateTo(1)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint ?? subtitle}
      accessibilityState={{ disabled }}
      hitSlop={8}
      testID={testID}
      android_ripple={{ color: tokens.ripple }}
      style={[
        styles.card,
        Platform.OS === "ios" ? tokens.shadowIOS : tokens.shadowAndroid,
        { borderColor: tokens.border, opacity: disabled ? tokens.disabledOpacity : 1, transform: [{ scale }] },
        style,
      ]}
    >
      <LinearGradient
        colors={[gradientFrom, gradientTo]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}
      >
        <MCI
          name={iconName}
          size={32}
          color={WHITE}
          style={{ marginBottom: 8 }}
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
        <Text
          style={styles.title}
          maxFontSizeMultiplier={1.4}
          accessibilityRole="header"
        >
          {label}
        </Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: tokens.subtitle }]} maxFontSizeMultiplier={1.3} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}

        {/* iOS pressed feedback overlay (Android uses ripple) */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.overlay,
            {
              backgroundColor: tokens.pressedOverlay,
              opacity: scale.interpolate({
                inputRange: [0.98, 1],
                outputRange: [1, 0],
              }),
            },
          ]}
        />
      </LinearGradient>
    </AnimatedPressable>
  );
});

export default HelpActionButton;

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "transparent",
  },
  gradient: {
    paddingVertical: 24, // p-6
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: WHITE,
    fontSize: 18, // text-lg
    fontFamily: "SpaceGrotesk_700Bold",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14, // text-sm
    fontFamily: "SpaceGrotesk_500Medium",
    textAlign: "center",
    lineHeight: 18,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0,
  },
});
