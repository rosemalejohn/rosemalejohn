import { type APIRequestContext, expect, test } from "@playwright/test";

/**
 * Link previews in Facebook, Messenger, Instagram DMs, iMessage, WhatsApp and
 * Telegram are built from these tags. These run once (desktop project): the
 * markup and images don't depend on the viewport.
 */
test.skip(({ isMobile }) => isMobile, "Viewport-independent.");

const SITE = "https://www.rosemalejohn.me";
// WhatsApp drops preview images above roughly 300KB.
const WHATSAPP_LIMIT = 300_000;

/** Width/height from a baseline JPEG's SOF0 marker (null if not baseline). */
function baselineJpegSize(bytes: Buffer) {
	if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
	for (let i = 2; i < bytes.length - 9; i++) {
		if (bytes[i] === 0xff && bytes[i + 1] === 0xc0) {
			return {
				height: bytes.readUInt16BE(i + 5),
				width: bytes.readUInt16BE(i + 7),
			};
		}
	}
	return null;
}

async function fetchImage(request: APIRequestContext, absoluteUrl: string) {
	expect(absoluteUrl.startsWith(`${SITE}/`)).toBe(true);
	const response = await request.get(absoluteUrl.slice(SITE.length));
	expect(response.status()).toBe(200);
	return response;
}

for (const path of ["/", "/projects"]) {
	test(`share card tags and image on ${path}`, async ({ page, request }) => {
		await page.goto(path);
		const meta = (key: string) =>
			page
				.locator(`meta[property="${key}"], meta[name="${key}"]`)
				.first()
				.getAttribute("content");

		expect(await meta("og:title")).toMatch(/Rosemale-John/);
		const description = await meta("og:description");
		expect(description?.length ?? 0).toBeGreaterThan(40);
		expect(description?.length ?? 999).toBeLessThanOrEqual(160);
		expect(await meta("og:url")).toBe(`${SITE}${path === "/" ? "" : path}`);
		expect(await meta("og:type")).toBe("website");
		expect(await meta("og:site_name")).toBe("Rosemale-John");
		expect(await meta("og:image:width")).toBe("1200");
		expect(await meta("og:image:height")).toBe("630");
		expect(await meta("og:image:type")).toBe("image/jpeg");
		expect(await meta("og:image:alt")).toMatch(/Rosemale-John/);
		expect(await meta("twitter:card")).toBe("summary_large_image");

		for (const key of ["og:image", "twitter:image"]) {
			const url = await meta(key);
			expect(url, key).toBeTruthy();
			const response = await fetchImage(request, url as string);
			expect(response.headers()["content-type"]).toBe("image/jpeg");
			const body = await response.body();
			expect(body.length).toBeLessThan(WHATSAPP_LIMIT);
			expect(baselineJpegSize(body)).toEqual({ width: 1200, height: 630 });
		}
	});
}

test("brand icons for tabs, iMessage and home screens", async ({
	page,
	request,
}) => {
	await page.goto("/");
	for (const [selector, size] of [
		['link[rel="icon"]', "64x64"],
		['link[rel="apple-touch-icon"]', "180x180"],
	]) {
		const link = page.locator(selector).first();
		await expect(link).toHaveAttribute("sizes", size);
		const href = (await link.getAttribute("href")) as string;
		const response = await request.get(href);
		expect(response.status()).toBe(200);
		expect(response.headers()["content-type"]).toBe("image/png");
	}
	await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
		"content",
		"#0a0a0a",
	);
});
