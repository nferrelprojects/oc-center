// shared/useReducedMotion.ts
import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/**
 * Subscribe to the OS "Reduce Motion" setting.
 * Falls back to `false` if the API is unavailable.
 */
export function useReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;

    AccessibilityInfo.isReduceMotionEnabled?.().then((v) => {
      if (mounted && typeof v === "boolean") setReduceMotion(v);
    });

    const sub = AccessibilityInfo.addEventListener?.("reduceMotionChanged", (v: boolean) => {
      setReduceMotion(!!v);
    });

    return () => {
      mounted = false;
      sub?.remove?.();
    };
  }, []);

  return reduceMotion;
}
