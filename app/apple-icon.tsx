import { ImageResponse } from "next/og";
import { brand, brandFonts } from "./lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * iOS home-screen / iMessage / Messenger icon. Full-bleed (iOS rounds the
 * corners itself): black tile, yellow monogram, code mark.
 */
export default async function AppleIcon() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				background: brand.bg,
				color: brand.yellow,
				fontFamily: "Archivo Black",
			}}
		>
			<div style={{ display: "flex", fontSize: 84, letterSpacing: -4 }}>
				RJ<span style={{ color: brand.ink }}>.</span>
			</div>
			<div
				style={{
					display: "flex",
					marginTop: 4,
					fontFamily: "Geist Mono",
					fontSize: 22,
					color: brand.muted,
				}}
			>
				{"</>"}
			</div>
		</div>,
		{ ...size, fonts: await brandFonts() },
	);
}
