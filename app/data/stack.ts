/**
 * Display names for the stack keys used in app/data/projects.ts. An unknown key
 * falls back to the key itself, so a typo shows up on the page instead of
 * disappearing silently.
 */
const stackLabels: Record<string, string> = {
	ably: "Ably",
	agentskills: "Agent skills & plugins",
	agora: "Agora",
	angular: "Angular",
	aws: "AWS",
	claudecode: "Claude Code",
	cloudflare: "Cloudflare",
	codex: "OpenAI Codex",
	digitalocean: "DigitalOcean",
	docker: "Docker",
	filament: "Filament",
	forge: "Laravel Forge",
	googleapis: "Google APIs",
	graphql: "GraphQL",
	hermes: "Hermes Agent",
	heroku: "Heroku",
	hyperframes: "HyperFrames",
	iap: "Google & Apple IAP",
	javascript: "JavaScript",
	laravel: "Laravel",
	livekit: "LiveKit",
	mcp: "Custom MCP servers",
	mongodb: "MongoDB",
	musickit: "MusicKit",
	mysql: "MySQL",
	next: "Next.js",
	node: "Node",
	nuxt: "Nuxt",
	onesignal: "OneSignal",
	php: "PHP",
	postgresql: "PostgreSQL",
	posthog: "PostHog",
	primevue: "PrimeVue",
	react: "React",
	redis: "Redis",
	remotion: "Remotion",
	shadcn: "shadcn/ui",
	stripe: "Stripe",
	stripeconnect: "Stripe Connect",
	supabase: "Supabase",
	tailwind: "Tailwind",
	typescript: "TypeScript",
	vue: "Vue",
	vuetify: "Vuetify",
	wordpress: "WordPress",
};

export function stackNames(stack: string[] = []): string[] {
	return stack.map((key) => stackLabels[key] ?? key);
}

/**
 * The four strata the whole site is cut into. Top to bottom, always in this
 * order; the order is the depth. Services sits below the backend: the band of
 * third-party providers the server reaches out into, above the ground it runs
 * on.
 */
export type Layer = "surface" | "server" | "services" | "ground" | "ai";

export const layerOrder: Layer[] = [
	"surface",
	"server",
	"services",
	"ground",
	"ai",
];

/**
 * Which stratum each tool belongs to. A key missing here belongs to none.
 * Declaration order is display order: within each layer, most relevant first
 * (what current work leans on), legacy and occasional tools last.
 */
const stackLayers: Record<string, Layer> = {
	react: "surface",
	next: "surface",
	typescript: "surface",
	vue: "surface",
	nuxt: "surface",
	tailwind: "surface",
	shadcn: "surface",
	javascript: "surface",
	angular: "surface",
	primevue: "surface",
	vuetify: "surface",
	wordpress: "surface",
	laravel: "server",
	php: "server",
	node: "server",
	postgresql: "server",
	mysql: "server",
	redis: "server",
	filament: "server",
	supabase: "server",
	graphql: "server",
	mongodb: "server",
	stripe: "services",
	stripeconnect: "services",
	ably: "services",
	livekit: "services",
	iap: "services",
	onesignal: "services",
	posthog: "services",
	musickit: "services",
	googleapis: "services",
	agora: "services",
	aws: "ground",
	docker: "ground",
	cloudflare: "ground",
	forge: "ground",
	digitalocean: "ground",
	heroku: "ground",
	claudecode: "ai",
	codex: "ai",
	hermes: "ai",
	mcp: "ai",
	agentskills: "ai",
	hyperframes: "ai",
	remotion: "ai",
};

export const layerMeta: Record<
	Layer,
	{ label: string; category: string; caption: string }
> = {
	// `label` names the stratum for the seam key; `category` is the plain-English
	// discipline the same tools group under, used by the stack grid.
	surface: {
		label: "Surface",
		category: "Frontend",
		caption: "What people touch",
	},
	server: {
		label: "Server",
		category: "Backend",
		caption: "Where the rules live",
	},
	services: {
		label: "Services",
		category: "Integrations",
		caption: "What it plugs into",
	},
	ground: { label: "Ground", category: "DevOps", caption: "What it runs on" },
	ai: {
		label: "Agents",
		category: "AI tooling",
		caption: "What builds alongside me",
	},
};

/** The strata a single project reaches, read off its recorded stack. */
export function layersOf(stack: string[] = []): Layer[] {
	const reached = new Set(
		stack.map((key) => stackLayers[key]).filter(Boolean) as Layer[],
	);
	return layerOrder.filter((layer) => reached.has(layer));
}

/**
 * Every tool grouped by the stratum it sits in, for the toolkit grid. Built
 * from the same map the seams read. Most tools here also appear on a project
 * seam; the ground layer additionally carries infrastructure (Docker, Laravel
 * Forge, Cloudflare) used across the work rather than tied to one project.
 */
export function toolsByLayer(): Record<
	Layer,
	{ key: string; label: string }[]
> {
	const grouped: Record<Layer, { key: string; label: string }[]> = {
		surface: [],
		server: [],
		services: [],
		ground: [],
		ai: [],
	};

	for (const [key, layer] of Object.entries(stackLayers)) {
		grouped[layer].push({ key, label: stackLabels[key] ?? key });
	}

	return grouped;
}

/** One-line notes for the AI tooling panel: what each tool is for. */
const aiToolNotes: Record<string, string> = {
	claudecode: "Agentic coding in the terminal",
	codex: "Agentic coding & code review",
	hermes: "Autonomous, long-running agents",
	mcp: "Connecting agents to real systems",
	agentskills: "Reusable team workflows",
	hyperframes: "Video rendered from HTML",
	remotion: "Programmatic video in React",
};

/** The AI tools with their notes, in the order they are declared above. */
export function aiTools(): { name: string; note: string }[] {
	return Object.entries(stackLayers)
		.filter(([, layer]) => layer === "ai")
		.map(([key]) => ({
			name: stackLabels[key] ?? key,
			note: aiToolNotes[key] ?? "",
		}));
}
