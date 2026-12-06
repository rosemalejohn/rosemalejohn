import { ImageResponse } from "next/og";
import { brand, brandFonts } from "./lib/brand-image";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser tab icon: black "RJ" on a yellow tile. */
export default async function Icon() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				background: brand.yellow,
				borderRadius: 14,
				color: brand.onYellow,
				fontFamily: "Archivo Black",
				fontSize: 34,
				letterSpacing: -2,
			}}
		>
			RJ
		</div>,
		{ ...size, fonts: await brandFonts() },
	);
}
