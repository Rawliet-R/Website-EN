/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./config/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#10213F",
          soft: "#52627F",
          faint: "#8F99AC"
        },
        paper: {
          DEFAULT: "#FFFFFF",
          soft: "#F7FAFF",
          line: "#D9E2EE"
        },
        primary: {
          DEFAULT: "#264E92",
          dark: "#1B3A70",
          light: "#8FB4E8",
          soft: "#E4ECF7"
        },
        accent: {
          DEFAULT: "#C8202A",
          dark: "#A3171F",
          soft: "#FBEAEA"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        jp: ["var(--font-jp)", "sans-serif"],
        script: ["var(--font-script)", "cursive"]
      },
      maxWidth: {
        content: "1180px"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,58,0.04), 0 8px 24px -12px rgba(11,31,58,0.10)",
        cardHover: "0 4px 10px rgba(11,31,58,0.06), 0 18px 36px -16px rgba(11,31,58,0.16)",
        pop: "0 16px 40px -12px rgba(11,31,58,0.35)"
      },
      keyframes: {
        fadeUp: {
          "0%": { transform: "translateY(14px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" }
        }
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease both"
      }
    }
  },
  plugins: []
};
