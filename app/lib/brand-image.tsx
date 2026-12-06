import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

/**
 * Shared pieces for build-time brand images (share cards and app icons),
 * rendered with next/og. Satori can't read the woff2 files next/font serves,
 * so static TTFs live in assets/fonts (OFL, licences alongside). Paths stay
 * literal so the bundler traces only these files, not the whole project.
 */
export const brand = {
	bg: "#0a0a0a",
	ink: "#f5f4ee",
	muted: "#8e8d86",
	line: "#242424",
	yellow: "#ffd60a",
	onYellow: "#0a0a0a",
};

export async function brandFonts() {
	const [display, mono] = await Promise.all([
		readFile(join(process.cwd(), "assets/fonts/ArchivoBlack-Regular.ttf")),
		readFile(join(process.cwd(), "assets/fonts/GeistMono-Regular.ttf")),
	]);
	return [
		{ name: "Archivo Black", data: display, weight: 400 as const },
		{ name: "Geist Mono", data: mono, weight: 400 as const },
	];
}

/** The background-removed portrait with its yellow sticker outline. */
export async function portraitDataUrl() {
	const png = await readFile(join(process.cwd(), "public/me-cutout.png"));
	return `data:image/png;base64,${png.toString("base64")}`;
}

/**
 * Re-encode a rendered card as JPEG. The photo makes the PNG ~300KB, right at
 * WhatsApp's preview cut-off; JPEG keeps it well under for every messenger.
 */
export async function asJpeg(image: Response): Promise<Response> {
	const png = Buffer.from(await image.arrayBuffer());
	const jpeg = await sharp(png)
		.jpeg({
			quality: 84,
			// Baseline, not progressive: the most widely supported by link
			// scrapers. (mozjpeg would force progressive, so it stays off.)
			progressive: false,
			optimiseCoding: true,
			chromaSubsampling: "4:4:4",
		})
		.toBuffer();
	return new Response(new Uint8Array(jpeg), {
		headers: { "Content-Type": "image/jpeg" },
	});
}
