import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			// Every color is a token from app/globals.css. Opacity modifiers are
			// deliberately unavailable on these: each needed tone is its own token.
			colors: {
				bg: "var(--bg)",
				"bg-raised": "var(--bg-raised)",
				card: "var(--card)",
				ink: "var(--ink)",
				"ink-soft": "var(--ink-soft)",
				muted: "var(--muted)",
				line: "var(--line)",
				"line-strong": "var(--line-strong)",
				yellow: "var(--yellow)",
				"on-yellow": "var(--on-yellow)",
			},
			fontFamily: {
				sans: ["var(--font-sans)", "system-ui", "sans-serif"],
				display: ["var(--font-display)", "system-ui", "sans-serif"],
				mono: ["var(--font-mono)", "ui-monospace", "monospace"],
			},
			maxWidth: {
				shell: "1240px",
			},
		},
	},
	darkMode: "class",
	plugins: [],
};
export default config;
