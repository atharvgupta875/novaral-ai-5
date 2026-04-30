import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0F",
        panel: "#111827",
        primary: "#3B82F6",
        glow: "#60A5FA",
        accent: "#8B5CF6",
        text: "#FFFFFF",
        muted: "#9CA3AF"
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #3B82F6, #8B5CF6)"
      },
      boxShadow: {
        glass:
          "0 0 0 1px rgba(255,255,255,0.08) inset, 0 10px 40px rgba(0,0,0,0.45)",
        glow:
          "0 0 0 1px rgba(96,165,250,0.18) inset, 0 18px 60px rgba(59,130,246,0.25)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;

