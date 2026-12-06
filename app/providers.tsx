"use client";

import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
	return (
		// Dark is the only theme. `forcedTheme` pins the `class` on <html> so
		// next-themes never reads storage or the OS preference; there is no toggle.
		<ThemeProvider
			attribute="class"
			defaultTheme="dark"
			forcedTheme="dark"
			enableSystem={false}
		>
			{children}
		</ThemeProvider>
	);
}
