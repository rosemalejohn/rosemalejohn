import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { BackToTop } from "./components/BackToTop";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { RevealOnScroll, revealBootScript } from "./components/RevealOnScroll";
import { Providers } from "./providers";

const sans = Geist({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
});
// Display face: Archivo's width axis lets headings run expanded and heavy
// without loading a second family.
const display = Archivo({
	subsets: ["latin"],
	axes: ["wdth"],
	variable: "--font-display",
	display: "swap",
});
const mono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
	display: "swap",
});

const siteTitle = "Rosemale-John | AI-native Developer";
// Kept under ~160 characters: WhatsApp, Messenger and iMessage truncate long
// descriptions in link previews.
const siteDescription: string =
	"AI-native developer in the Philippines, turning business ideas into reliable products: marketplaces, booking platforms, and apps used by 300K+ people.";

// The share image itself comes from app/opengraph-image.tsx (and
// twitter-image.tsx); Next.js adds og:image with absolute URL, size and alt.
export const metadata: Metadata = {
	title: siteTitle,
	description: siteDescription,
	metadataBase: new URL("https://www.rosemalejohn.me/"),
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		url: "/",
		siteName: "Rosemale-John",
		locale: "en_US",
		title: siteTitle,
		description: siteDescription,
	},
	twitter: {
		card: "summary_large_image",
		title: siteTitle,
		description: siteDescription,
	},
};

export const viewport: Viewport = {
	themeColor: "#0a0a0a",
	colorScheme: "dark",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		// next-themes sets `class` and `style` on <html> before hydration; React 19
		// reports that as a mismatch without suppressHydrationWarning.
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Before first paint, so revealable content starts hidden instead
				    of flashing in and then out. Adds a class to <html>, which
				    suppressHydrationWarning above already covers. */}
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: static string we own; must run before paint.
					dangerouslySetInnerHTML={{ __html: revealBootScript }}
				/>
			</head>
			<body
				className={`${sans.variable} ${display.variable} ${mono.variable} font-sans`}
			>
				<Providers>
					<div className="site-shell">
						<Header />
						<main id="main" tabIndex={-1}>
							{children}
						</main>
						<Footer />
					</div>
					<BackToTop />
				</Providers>

				<RevealOnScroll />
				<Analytics />
			</body>
		</html>
	);
}
