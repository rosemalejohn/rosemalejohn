import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
	await page.goto("/");
});

test("renders without console errors or hydration warnings", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("console", (message) => {
		if (message.type() !== "error") return;
		// @vercel/analytics loads /_vercel/insights/script.js, which only exists
		// once deployed on Vercel; locally and in CI it 404s by design.
		if (message.location().url.includes("/_vercel/insights/")) return;
		errors.push(message.text());
	});
	page.on("pageerror", (error) => errors.push(error.message));
	await page.reload();
	// Hydration errors surface once the client bundle has loaded and run.
	await page.waitForLoadState("networkidle");
	await expect(page.locator(".local-time")).toHaveCount(0);
	expect(errors).toEqual([]);
});

test("hero carries the headline, intro, actions and sticker portrait", async ({
	page,
}) => {
	await expect(
		page.getByRole("heading", {
			level: 1,
			name: "Applications. Built end to end.",
		}),
	).toBeVisible();
	await expect(
		page.getByText(/I turn business ideas into reliable/),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: "Let’s work together" }),
	).toHaveAttribute("href", "mailto:rosemalejohn@gmail.com");

	const portrait = page.getByRole("img", { name: "Portrait of Rosemale-John" });
	await expect(portrait).toBeVisible();
	await expect(portrait).toHaveAttribute("src", /me-cutout/);
	await expect(portrait).toHaveAttribute("draggable", "false");
	// "Open to work." pill was removed on purpose.
	await expect(page.getByText("Open to work.")).toHaveCount(0);
});

test("about lists capabilities (what I do, not tools) without a ticker", async ({
	page,
}) => {
	await expect(page.locator(".ticker")).toHaveCount(0);
	await expect(page.getByText("Engineering / Products / People")).toHaveCount(
		0,
	);
	const capabilities = page.locator(".about-capabilities");
	await expect(capabilities).toBeVisible();
	for (const area of ["Build", "Run", "Lead"]) {
		await expect(capabilities.getByText(area, { exact: true })).toBeVisible();
	}
	await expect(capabilities).toContainText("Real-time voice");
	await expect(capabilities).toContainText("AI workflows");
	await expect(capabilities).not.toContainText("Laravel");
});

test.describe("header navigation", () => {
	test("keeps every destination and the contact action", async ({ page }) => {
		const nav = page.getByRole("navigation", { name: "Main navigation" });
		for (const [name, href] of [
			["Overview", "/"],
			["Work", "/projects"],
			["About", "/#about"],
			["Experience", "/#experience"],
		]) {
			await expect(
				nav.getByRole("link", { name, exact: true }),
			).toHaveAttribute("href", href);
		}
		await expect(
			page.getByRole("banner").getByRole("link", { name: "Let’s talk" }),
		).toHaveAttribute("href", "mailto:rosemalejohn@gmail.com");
		// Section and nav numbering were removed.
		await expect(nav).not.toContainText(/\b0\d\b/);
	});

	test("marks the section you jump to as active", async ({ page }) => {
		const nav = page.getByRole("navigation", { name: "Main navigation" });
		const link = (name: string) => nav.getByRole("link", { name, exact: true });

		await expect(link("Overview")).toHaveAttribute("aria-current", "page");

		await link("Experience").click();
		await expect(link("Experience")).toHaveAttribute(
			"aria-current",
			"location",
		);
		await expect(link("Overview")).not.toHaveAttribute("aria-current", /.+/);

		await link("About").click();
		await expect(link("About")).toHaveAttribute("aria-current", "location");
		await expect(link("Experience")).not.toHaveAttribute("aria-current", /.+/);

		await link("Overview").click();
		await expect(link("Overview")).toHaveAttribute("aria-current", "page");
	});
});

test.describe("inside the work", () => {
	test("desktop: rows select in place and the panel links out", async ({
		page,
		isMobile,
	}) => {
		test.skip(isMobile, "The product list is replaced by a select on phones.");
		const list = page.getByRole("list", { name: "Selected projects" });
		const detail = page.getByRole("region", { name: "Project details" });

		// Mintie leads, with its sourced contribution.
		await expect(detail.getByRole("heading", { name: "Mintie" })).toBeVisible();
		await expect(
			detail.getByText(/Sole developer on the whole product/),
		).toBeVisible();
		await expect(
			detail.getByRole("link", { name: "View Website" }),
		).toHaveAttribute("href", "https://app.shopmintie.com/");

		// Rows don't link off-site, and carry no numbering.
		await expect(list.getByRole("link")).toHaveCount(0);
		await expect(list).not.toContainText(/\b0\d\b/);

		await page.getByRole("button", { name: "View RedThread" }).click();
		await expect(
			detail.getByRole("heading", { name: "RedThread" }),
		).toBeVisible();
		await expect(
			detail.getByRole("link", { name: "View in App Store" }),
		).toHaveAttribute("href", /apps\.apple\.com/);
		await expect(
			page.getByRole("button", { name: "View RedThread" }),
		).toHaveAttribute("aria-pressed", "true");
	});

	test("mobile: the chooser switches products", async ({ page, isMobile }) => {
		test.skip(!isMobile, "Desktop uses the product list.");
		const detail = page.getByRole("region", { name: "Project details" });
		await page.getByLabel("Choose a project").selectOption("WeCollect");
		await expect(
			detail.getByRole("heading", { name: "WeCollect" }),
		).toBeVisible();
		await expect(
			detail.getByRole("link", { name: "View Website" }),
		).toHaveAttribute("href", "https://wecollect.com.au/");
	});
});

test("experience opens roles and flags the current one", async ({ page }) => {
	const current = page.locator(".career-entry").first();
	await expect(current).toHaveAttribute("open", "");
	await expect(current.getByText("Now")).toBeVisible();

	const peoplewave = page.locator(".career-entry", { hasText: "Peoplewave" });
	await expect(peoplewave).not.toHaveAttribute("open", "");
	await peoplewave.locator("summary").click();
	await expect(peoplewave).toHaveAttribute("open", "");
	await expect(peoplewave.getByText(/HR SaaS application/)).toBeVisible();
});

test("toolkit includes the AI tooling panel", async ({ page }) => {
	const toolkit = page.locator("#toolkit");
	for (const group of [
		"Frontend",
		"Backend",
		"Integrations",
		"DevOps",
		"AI tooling",
	]) {
		await expect(toolkit.getByText(group, { exact: true })).toBeVisible();
	}
	for (const tool of [
		"Claude Code",
		"OpenAI Codex",
		"Custom MCP servers",
		"Remotion",
	]) {
		await expect(toolkit.getByText(tool, { exact: true })).toBeVisible();
	}
});

test("toolkit tools reveal the projects that used them", async ({ page }) => {
	const toolkit = page.locator("#toolkit");
	const laravel = toolkit.getByRole("button", { name: "Laravel", exact: true });
	await laravel.click();
	await expect(laravel).toHaveAttribute("aria-pressed", "true");
	await expect(
		toolkit.getByText(/^Laravel shipped in \d+ projects: .*RedThread/),
	).toBeVisible();
});

test("contact email can be copied", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	const button = page.locator("#contact .contact-copy-button");
	// A click before hydration does nothing, so retry until React has attached.
	await expect(async () => {
		await button.click();
		await expect(button).toHaveText("Copied", { timeout: 500 });
	}).toPass();
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		"rosemalejohn@gmail.com",
	);
	await expect(button).toHaveText("Copy email", { timeout: 4000 });
});

test("contact block and footer links", async ({ page }) => {
	await expect(
		page.getByRole("heading", { name: "Let’s talk it through." }),
	).toBeVisible();
	await expect(
		page
			.locator("#contact")
			.getByRole("link", { name: /rosemalejohn@gmail\.com/ }),
	).toHaveAttribute("href", "mailto:rosemalejohn@gmail.com");
	const footer = page.getByRole("contentinfo");
	await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
		"href",
		"https://github.com/rosemalejohn",
	);
	await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
		"href",
		"https://linkedin.com/in/rosemalejohn",
	);
});

test("no horizontal overflow", async ({ page }) => {
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth,
	);
	expect(overflow).toBeLessThanOrEqual(0);
});

test("nav lists About before Experience, matching the page order", async ({
	page,
}) => {
	const nav = page.getByRole("navigation", { name: "Main navigation" });
	await expect(nav.getByRole("link")).toHaveText([
		"Overview",
		"Work",
		"About",
		"Experience",
	]);
	const top = (id: string) =>
		page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
	expect(await top("about")).toBeLessThan(await top("experience"));
});
