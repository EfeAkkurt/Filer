import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Design System: Colors
      colors: {
        primary: {
          navy: "#212844", // Brand Core
          cream: "#F0E8D5", // Brand Soft
        },
        neutrals: {
          900: "#1A1A1A",
          700: "#4A4A4A",
          500: "#8E8E8E",
          300: "#D0D0D0",
          100: "#F7F7F7",
        },
        semantic: {
          success: "#2ECC71",
          warning: "#F2C94C",
          error: "#EB5757",
        },
      },
      // Design System: Typography Hierarchy
      // Size / LineHeight / Weight mapping
      fontSize: {
        "display-xl": ["64px", { lineHeight: "1.05", fontWeight: "800" }],
        "display-l": ["40px", { lineHeight: "1.1", fontWeight: "700" }],
        "section-title": ["32px", { lineHeight: "1.1", fontWeight: "700" }],
        "section-subtitle": ["24px", { lineHeight: "1.25", fontWeight: "600" }],
        "body-l": ["18px", { lineHeight: "1.55", fontWeight: "400" }], // 400-500 variable
        "body-m": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-s": ["14px", { lineHeight: "1.4", fontWeight: "400" }],
        caption: ["12px", { lineHeight: "1.3", fontWeight: "400" }],
      },
      // Design System: Font Family
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        tight: ["var(--font-inter-tight)", "sans-serif"], // Secondary
        display: ["var(--font-neue)", "sans-serif"], // Custom font fallback
      },
      // Design System: Spacing & Radius
      spacing: {
        "4": "4px",
        "8": "8px",
        "16": "16px",
        "24": "24px",
        "32": "32px",
        "40": "40px",
        "48": "48px",
        "64": "64px",
        "80": "80px",
        "hero-w": "620px", // Specific Hero Max Width
      },
      borderRadius: {
        btn: "12px",
        input: "10px",
        card: "16px",
        container: "24px",
      },
      // Design System: Guidelines
      boxShadow: {
        // "Dont: use long-drop shadows" -> We use tight, subtle shadows
        card: "0 4px 6px -1px rgba(33, 40, 68, 0.05), 0 2px 4px -1px rgba(33, 40, 68, 0.03)",
        "card-hover": "0 10px 15px -3px rgba(33, 40, 68, 0.1), 0 4px 6px -2px rgba(33, 40, 68, 0.05)",
      },
    },
  },
  plugins: [],
};
export default config;