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
	// Hydration errors surface once the client bundle has loaded and run, which
	// \`load\` guarantees. Not "networkidle": a cold image optimizer serving the
	// work previews to parallel workers can keep the network busy past the
	// timeout without anything being wrong.
	await page.waitForLoadState("load");
	await expect(page.locator(".local-time")).toHaveCount(0);
	expect(errors).toEqual([]);
});

test("hero carries the headline, intro, actions and sticker portrait", async ({
	page,
}) => {
	await expect(
		page.getByRole("heading", {
			level: 1,
			name: "AI-native developer.",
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
			["Projects", "/#work"],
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

		await expect(
			nav.getByRole("link", { name: "Overview", exact: true }),
		).toHaveCount(0);

		await link("Experience").click();
		await expect(link("Experience")).toHaveAttribute(
			"aria-current",
			"location",
		);

		await link("Projects").click();
		await expect(page).toHaveURL(/\/#work$/);
		await expect(link("Projects")).toHaveAttribute("aria-current", "location");

		await link("About").click();
		await expect(link("About")).toHaveAttribute("aria-current", "location");
		await expect(link("Experience")).not.toHaveAttribute("aria-current", /.+/);
	});
});

test.describe("my projects", () => {
	test("cards link out and open details in a modal", async ({ page }) => {
		const grid = page.getByRole("list", { name: "Selected projects" });
		const mintie = grid.getByRole("listitem").filter({ hasText: "Mintie" });

		// The card carries the product link; the detail is not on the page yet.
		await expect(
			mintie.getByRole("link", { name: "View Website" }),
		).toHaveAttribute("href", "https://app.shopmintie.com/");
		await expect(
			page.getByText(/Sole developer on the whole product/),
		).toBeHidden();

		await mintie.click();
		const dialog = page.getByRole("dialog", { name: "Mintie" });
		await expect(dialog).toBeVisible();
		await expect(
			dialog.getByText(/Sole developer on the whole product/),
		).toBeVisible();

		await page.keyboard.press("Escape");
		await expect(dialog).toBeHidden();

		await page.getByRole("button", { name: "View RedThread details" }).click();
		const redthread = page.getByRole("dialog", { name: "RedThread" });
		await expect(
			redthread.getByRole("link", { name: "View in App Store" }),
		).toHaveAttribute("href", /apps\.apple\.com/);
		await redthread.getByRole("button", { name: "Close" }).click();
		await expect(redthread).toBeHidden();
	});
});

test("experience starts collapsed, opens roles and flags the current one", async ({
	page,
}) => {
	const entries = page.locator(".career-entry");
	await expect(page.locator(".career-entry[open]")).toHaveCount(0);
	await expect(entries.first().getByText("Now")).toBeVisible();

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
		"Testing",
		"DevOps",
		"Automation",
		"AI tooling",
	]) {
		await expect(toolkit.getByText(group, { exact: true })).toBeVisible();
	}
	// Cards show two rows of tools; the rest sit behind "+N more".
	const more = toolkit.getByRole("button", { name: /more AI tooling tools/ });
	if (await more.isVisible()) await more.click();
	for (const tool of [
		"Claude Code",
		"OpenAI Codex",
		"Claude Design",
		"Custom MCP servers",
		"Remotion",
	]) {
		// By role, not text: chips linked to projects carry an aria-hidden count
		// badge, so their visible text is e.g. "Claude Code4".
		await expect(
			toolkit.getByRole("button", { name: tool, exact: true }),
		).toBeVisible();
	}
});

test("toolkit cards cap at two rows and expand on demand", async ({ page }) => {
	const toolkit = page.locator("#toolkit");
	const card = toolkit.locator(".toolkit-row", { hasText: "Integrations" });
	// Agora is the last Integrations tool, so it starts behind "+N more".
	const agora = card.getByRole("button", { name: "Agora", exact: true });
	const more = card.getByRole("button", { name: /more Integrations tools/ });
	await expect(more).toBeVisible();
	await expect(agora).toHaveCount(0);

	await more.click();
	await expect(agora).toBeVisible();
	const less = card.getByRole("button", {
		name: "Show fewer Integrations tools",
	});
	await less.click();
	await expect(agora).toHaveCount(0);
	// Focus returns to the pill that expands the list again.
	await expect(more).toBeFocused();
});

test("expanding a toolkit card keeps every card in its column", async ({
	page,
}) => {
	// Regression: with CSS columns, a card that grew reflowed into another
	// column and vanished from where the user was looking.
	const toolkit = page.locator("#toolkit");
	const rows = toolkit.locator(".toolkit-row");
	const lefts = () =>
		rows.evaluateAll((els) =>
			els.map((el) => Math.round(el.getBoundingClientRect().left)),
		);
	const before = await lefts();
	const devops = toolkit.locator(".toolkit-row", { hasText: "DevOps" });
	const more = devops.getByRole("button", { name: /more DevOps tools/ });
	if (!(await more.isVisible())) return; // everything already fits
	await more.click();
	await expect(
		devops.getByRole("button", { name: "Show fewer DevOps tools" }),
	).toBeVisible();
	expect(await lefts()).toEqual(before);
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

test.describe("with motion allowed", () => {
	test.use({ reducedMotion: "no-preference" });

	test("selecting a tool keeps revealed toolkit rows visible", async ({
		page,
	}) => {
		// Regression: the reveal marker was a class, and React dropped it when a
		// row's own classes changed (is-active), hiding the row again.
		const toolkit = page.locator("#toolkit");
		await toolkit.scrollIntoViewIfNeeded();
		const laravel = toolkit.getByRole("button", {
			name: "Laravel",
			exact: true,
		});
		// `has` matches inside each row, so the inner locator can't start at #toolkit.
		const row = toolkit.locator(".toolkit-row", {
			has: page.getByRole("button", { name: "Laravel", exact: true }),
		});
		await expect(row).toHaveAttribute("data-revealed", "");

		await laravel.click();
		await expect(row).toHaveClass(/is-active/);
		await expect(row).toHaveAttribute("data-revealed", "");
		await expect
			.poll(() => row.evaluate((el) => getComputedStyle(el).opacity))
			.toBe("1");
		await expect(toolkit.locator(".toolkit-readout")).toBeVisible();
	});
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
		page.getByRole("heading", { name: "Tell me about it." }),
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
		"Projects",
		"About",
		"Experience",
	]);
	const top = (id: string) =>
		page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
	expect(await top("about")).toBeLessThan(await top("experience"));
});
