/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#050816",
          card: "#0F1729",
          border: "#1A2847",
        },

        light: {
          bg: "#F8FAFC",
          card: "#FFFFFF",
          border: "#E2E8F0",
        },

        primary: "#6C63FF",
        secondary: "#00E5FF",
        accent: "#8B5CF6",
      },

      backdropBlur: {
        xs: "2px",
      },

      fontSize: {
        "7xl": "5rem",
      },

      animation: {
        "pulse-glow":
          "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
        gradient: "gradient 3s ease infinite",
      },

      keyframes: {
        "pulse-glow": {
          "0%,100%": {
            opacity: "1",
          },
          "50%": {
            opacity: "0.7",
          },
        },

        float: {
          "0%,100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },

        shimmer: {
          "0%": {
            backgroundPosition: "200% center",
          },
          "100%": {
            backgroundPosition: "-200% center",
          },
        },

        gradient: {
          "0%,100%": {
            backgroundPosition: "0% 50%",
          },
          "50%": {
            backgroundPosition: "100% 50%",
          },
        },
      },
    },
  },

  plugins: [],
};