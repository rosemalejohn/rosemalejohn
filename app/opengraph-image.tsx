import { ImageResponse } from "next/og";
import { asJpeg, brand, brandFonts, portraitDataUrl } from "./lib/brand-image";

export const alt =
	"Rosemale-John, full-stack AI engineer. Applications. Built end to end.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const capabilities = [
	"REST APIs",
	"Payments",
	"Real-time",
	"AWS ops",
	"AI workflows",
];

/** Share card used by Facebook, Messenger, iMessage, WhatsApp, Telegram, X… */
export default async function OpenGraphImage() {
	const [fonts, portrait] = await Promise.all([
		brandFonts(),
		portraitDataUrl(),
	]);

	const card = new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				background: brand.bg,
				color: brand.ink,
				fontFamily: "Geist Mono",
			}}
		>
			<div style={{ flex: 1, display: "flex", position: "relative" }}>
				{/* Left: identity + headline */}
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						justifyContent: "center",
						padding: "0 0 0 72px",
						width: 700,
					}}
				>
					<div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
						<span
							style={{
								fontFamily: "Archivo Black",
								fontSize: 30,
								letterSpacing: -0.5,
							}}
						>
							ROSEMALE-JOHN
							<span style={{ color: brand.yellow }}>.</span>
						</span>
						<span
							style={{ fontSize: 18, color: brand.muted, letterSpacing: 2 }}
						>
							FULL-STACK AI ENGINEER
						</span>
					</div>
					<div
						style={{
							display: "flex",
							flexDirection: "column",
							marginTop: 28,
							fontFamily: "Archivo Black",
							fontSize: 74,
							lineHeight: 0.95,
							letterSpacing: -2,
						}}
					>
						<span>APPLICATIONS.</span>
						<span style={{ color: brand.yellow }}>BUILT END</span>
						<span style={{ color: brand.yellow }}>TO END.</span>
					</div>
					<div
						style={{
							display: "flex",
							marginTop: 30,
							fontSize: 20,
							color: brand.muted,
						}}
					>
						Marketplaces · Booking platforms · AI tooling
					</div>
				</div>

				{/* Right: sticker portrait inside the ring */}
				<div
					style={{
						position: "absolute",
						right: 40,
						top: 30,
						width: 440,
						height: 440,
						borderRadius: 9999,
						border: `3px solid ${brand.yellow}`,
					}}
				/>
				{/* biome-ignore lint/performance/noImgElement: next/og renders plain img, not next/image */}
				<img
					src={portrait}
					alt=""
					width={404}
					height={434}
					style={{
						position: "absolute",
						right: 66,
						bottom: 0,
						transform: "rotate(-3deg)",
					}}
				/>
				<div
					style={{
						position: "absolute",
						right: 40,
						top: 26,
						display: "flex",
						fontFamily: "Archivo Black",
						fontSize: 40,
						color: brand.yellow,
						transform: "rotate(10deg)",
					}}
				>
					{"</>"}
				</div>
				<div
					style={{
						position: "absolute",
						right: 30,
						top: 150,
						display: "flex",
						padding: "8px 16px",
						border: `3px solid ${brand.yellow}`,
						borderRadius: "16px 16px 16px 4px",
						background: brand.bg,
						fontFamily: "Archivo Black",
						fontSize: 22,
						transform: "rotate(6deg)",
					}}
				>
					Hi there!
				</div>
			</div>

			{/* Bottom: the capabilities strip from the site */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					height: 76,
					padding: "0 72px",
					gap: 18,
					background: brand.yellow,
					color: brand.onYellow,
					fontFamily: "Archivo Black",
					fontSize: 24,
				}}
			>
				{capabilities.map((item, index) => (
					<div
						key={item}
						style={{ display: "flex", alignItems: "center", gap: 18 }}
					>
						{index > 0 && (
							<span style={{ fontFamily: "Geist Mono", fontSize: 22 }}>
								{"//"}
							</span>
						)}
						<span>{item.toUpperCase()}</span>
					</div>
				))}
			</div>
		</div>,
		{ ...size, fonts },
	);
	return asJpeg(card);
}
