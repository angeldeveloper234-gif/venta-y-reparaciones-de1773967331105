import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0a0a0b",
                foreground: "#fafafa",
                primary: {
                    DEFAULT: "#2563EB", // Electric Blue
                    foreground: "#ffffff",
                },
                accent: {
                    blue: "#2563EB",
                    steel: "#374151", // Slate Gray Base
                },
                border: "rgba(255,255,255,0.08)",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["Roboto Mono", "monospace"], // Updated to Tech Industrial style
            },
        },
    },
    plugins: [],
}

export default config