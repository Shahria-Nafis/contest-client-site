/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo - Primary
        secondary: "#14b8a6", // Teal - Secondary
        accent: "#f97316", // Orange - Accent
      },
      spacing: {
        section: "5rem",
      },
      animation: {
        fadeIn: "fadeIn 0.5s ease-in",
        slideUp: "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          primary: "#6366f1", // Indigo
          secondary: "#14b8a6", // Teal
          accent: "#f97316", // Orange
          neutral: "#1f2937", // Dark Gray
          "base-100": "#ffffff", // White background
          "base-200": "#f9fafb", // Light gray
          "base-300": "#f3f4f6", // Medium light gray
          "base-content": "#1f2937", // Dark text for light mode
          info: "#3b82f6",
          success: "#10b981",
          warning: "#f59e0b",
          error: "#ef4444",
        },
        dark: {
          primary: "#6366f1", // Indigo
          secondary: "#14b8a6", // Teal
          accent: "#f97316", // Orange
          neutral: "#f3f4f6", // Light
          "base-100": "#0f172a", // Dark blue-black background
          "base-200": "#1e293b", // Dark slate
          "base-300": "#334155", // Medium dark slate
          "base-content": "#f3f4f6", // Light text for dark mode
          info: "#60a5fa",
          success: "#34d399",
          warning: "#fbbf24",
          error: "#f87171",
        },
      },
    ],
  },
};
