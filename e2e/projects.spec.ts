import { expect, test } from "@playwright/test";
import { projects } from "../app/data/projects";

test.beforeEach(async ({ page }) => {
	await page.goto("/projects");
});

test("lists every project, newest first, without numbering", async ({
	page,
}) => {
	await expect(
		page.getByRole("heading", {
			level: 1,
			name: "The work. From idea to launch.",
		}),
	).toBeVisible();
	const index = page.getByRole("region", { name: "All projects" });
	const cards = index
		.getByRole("list", { name: "Selected projects" })
		.getByRole("listitem");
	await expect(cards).toHaveCount(projects.length);
	await expect(cards.first().getByRole("heading", { level: 3 })).toHaveText(
		"Mintie",
	);
	await expect(index).not.toContainText(/\b0\d\b/);
});

test("public projects link out; private ones say so", async ({ page }) => {
	const cards = page.getByRole("region", { name: "All projects" });
	const card = (name: string) =>
		cards.getByRole("listitem").filter({
			has: page.getByRole("heading", { name, exact: true }),
		});

	await expect(
		card("Mintie").getByRole("link", { name: "View Website" }),
	).toHaveAttribute("href", "https://app.shopmintie.com/");
	await expect(
		card("Mintie").getByText("Sole developer", { exact: true }),
	).toBeVisible();

	await expect(card("Concha").getByText("Not public")).toBeVisible();
	await expect(card("Concha").getByRole("link")).toHaveCount(0);
});

test("every project opens its details in a modal", async ({ page }) => {
	await page.getByRole("button", { name: "View Archipelago details" }).click();
	const dialog = page.getByRole("dialog", { name: "Archipelago" });
	await expect(dialog).toBeVisible();
	await expect(dialog.getByText("Built with")).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
});

test("Projects is the active nav item and the back link returns home", async ({
	page,
}) => {
	const nav = page.getByRole("navigation", { name: "Main navigation" });
	await expect(
		nav.getByRole("link", { name: "Projects", exact: true }),
	).toHaveAttribute("aria-current", "page");
	await page.getByRole("link", { name: "Back to home" }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole("heading", { level: 1 })).toHaveText(
		/AI-native developer\./,
	);
});
