import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

// Token values are raw hex/px CSS variables (see src/styles/globals.css),
// so they are referenced with var() directly — not wrapped in hsl().
const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Figtree", "system-ui", "sans-serif"],
      },
      colors: {
        // Design tokens
        page: "var(--color-page)",
        surface: {
          DEFAULT: "var(--color-surface)",
          subtle: "var(--color-surface-subtle)",
        },
        ink: "var(--color-ink)",
        muted: {
          DEFAULT: "var(--color-muted)",
          foreground: "var(--color-muted)",
        },
        faint: "var(--color-faint)",
        border: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
          dashed: "var(--color-border-dashed)",
        },
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "var(--color-primary-fg)",
          tint: "var(--color-primary-tint)",
          "on-muted": "var(--color-on-primary-muted)",
          "on-label": "var(--color-on-primary-label)",
          hover: "var(--color-primary-hover)",
        },
        success: {
          bg: "var(--color-success-bg)",
          text: "var(--color-success-text)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          deep: "var(--color-accent-deep)",
          foreground: "var(--accent-foreground)",
        },
        warning: "var(--color-warning)",
        chip: "var(--color-chip-bg)",
        track: "var(--color-track)",
        gridline: "var(--color-gridline)",
        flow: {
          tax: "var(--color-flow-tax)",
          pension: "var(--color-flow-pension)",
          retained: "var(--color-flow-retained)",
        },
        // shadcn/ui compatibility
        background: "var(--background)",
        foreground: "var(--foreground)",
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        input: "var(--input)",
        ring: "var(--ring)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        "lg-plus": "var(--radius-lg-plus)",
        xl: "var(--radius-xl)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        float: "var(--shadow-float)",
        thumb: "var(--shadow-thumb)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindAnimate],
};

export default config;
