import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [react()],
	test: {
		environment: "jsdom",
		// e2e/ holds Playwright specs, run by `pnpm test:e2e`.
		exclude: [...configDefaults.exclude, "e2e/**"],
	},
});
