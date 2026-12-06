/**
 * Real-UI previews for the project explorer, keyed by project name. Images
 * live in public/work/. Web products are desktop captures of the live site
 * (with an optional mobile capture laid over the browser); apps are their App
 * Store screenshots, which already carry their own device framing.
 *
 * `tint` is the product's own brand colour, used as the stage backdrop so each
 * preview sits in its product's world rather than the site's black and yellow.
 */
export type ProjectPreview =
	| {
			kind: "web";
			tint: string;
			url: string;
			desktop: string;
			mobile?: string;
			/**
			 * The site's header colour, so the iPhone status bar reads as part
			 * of the page. Omit it when the page starts with a photo: the status
			 * bar then sits over the image, as it does on the device.
			 */
			statusBar?: string;
			/** Status bar text: light on dark headers (default), dark on light. */
			statusInk?: "light" | "dark";
	  }
	| { kind: "app"; tint: string; screens: [string, string, string] }
	| { kind: "none"; tint: string };

export const projectPreviews: Record<string, ProjectPreview> = {
	Mintie: {
		kind: "web",
		tint: "#5a3a28",
		url: "app.shopmintie.com",
		desktop: "/work/mintie-web.jpg",
		mobile: "/work/mintie-mobile.jpg",
		statusBar: "#100b08",
	},
	HappyReno: {
		kind: "app",
		tint: "#374cc7",
		screens: [
			"/work/happyreno-1.jpg",
			"/work/happyreno-2.jpg",
			"/work/happyreno-3.jpg",
		],
	},
	RedThread: {
		kind: "app",
		tint: "#e9765c",
		screens: [
			"/work/redthread-2.jpg",
			"/work/redthread-1.jpg",
			"/work/redthread-3.jpg",
		],
	},
	TieBreak: {
		kind: "app",
		tint: "#2c3a26",
		screens: [
			"/work/tiebreak-3.jpg",
			"/work/tiebreak-2.jpg",
			"/work/tiebreak-1.jpg",
		],
	},
	// The live site was unreachable when previews were captured; drop a
	// desktop capture into public/work/ and switch this to `kind: "web"`.
	WeCollect: { kind: "none", tint: "#2a1f5c" },
	"Valued Business": {
		kind: "app",
		tint: "#0a46a8",
		screens: ["/work/valued-5.jpg", "/work/valued-2.jpg", "/work/valued-8.jpg"],
	},
	"Move With Us": {
		kind: "app",
		tint: "#a9a68c",
		screens: [
			"/work/movewithus-2.jpg",
			"/work/movewithus-1.jpg",
			"/work/movewithus-3.jpg",
		],
	},
	"F45 Training": {
		kind: "app",
		tint: "#1d2a5e",
		screens: ["/work/f45-3.jpg", "/work/f45-1.jpg", "/work/f45-2.jpg"],
	},
	"Naughty Talk": {
		kind: "web",
		tint: "#c8363f",
		url: "naughtytalk.com",
		desktop: "/work/naughtytalk-web.jpg",
		mobile: "/work/naughtytalk-mobile.jpg",
		statusBar: "#242424",
	},
	Mustard: {
		kind: "web",
		tint: "#0a9fc2",
		url: "mustardschools.app",
		desktop: "/work/mustard-web.jpg",
		mobile: "/work/mustard-mobile.jpg",
		statusBar: "#00adcd",
	},
	Archipelago: {
		kind: "web",
		tint: "#4f5b43",
		url: "archipelago.com.au",
		desktop: "/work/archipelago-web.jpg",
		mobile: "/work/archipelago-mobile.jpg",
		statusInk: "dark",
	},
	// No longer public: shown by their mark on the brand colour.
	"Performance Wave": { kind: "none", tint: "#1e3a6e" },
	"First 100 Days": { kind: "none", tint: "#27466e" },
	Concha: { kind: "none", tint: "#7a3550" },
	Parkiee: { kind: "none", tint: "#2c5e48" },
};
