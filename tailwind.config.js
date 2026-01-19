// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-foreground": "var(--card-foreground)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        "surface-3": "var(--surface-3)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        border: "var(--border)",
        primary: "var(--primary)",
        "primary-soft": "var(--primary-soft)",
        "primary-foreground": "var(--primary-foreground)",
        accent: "var(--accent)",
        "accent-foreground": "var(--accent-foreground)",
        ring: "var(--ring)",
        destructive: "var(--destructive)",
      },
      fontFamily: {
        sans: ["SpaceGrotesk_400Regular"],
        "sans-medium": ["SpaceGrotesk_500Medium"],
        "sans-semibold": ["SpaceGrotesk_600SemiBold"],
        display: ["SpaceGrotesk_700Bold"],
      },
    },
  },
  plugins: [],
};
