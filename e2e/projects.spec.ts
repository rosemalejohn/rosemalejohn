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
	const titles = index.getByRole("heading", { level: 3 });
	await expect(titles).toHaveCount(projects.length);
	await expect(titles.first()).toHaveText("Mintie");
	await expect(index.locator(".project-list")).not.toContainText(/\b0\d\b/);
});

test("public projects link out; private ones say so", async ({ page }) => {
	const mintie = page.locator(".project-row", { hasText: "Mintie" }).first();
	await expect(mintie.getByRole("link").first()).toHaveAttribute(
		"href",
		"https://app.shopmintie.com/",
	);
	await expect(
		mintie.getByText("Sole developer", { exact: true }),
	).toBeVisible();

	const concha = page.locator(".project-row", { hasText: "Concha" });
	await expect(concha.getByText("Not public")).toBeVisible();
	await expect(concha.getByRole("link")).toHaveCount(0);
});

test("Work is the active nav item and the back link returns home", async ({
	page,
}) => {
	const nav = page.getByRole("navigation", { name: "Main navigation" });
	await expect(
		nav.getByRole("link", { name: "Work", exact: true }),
	).toHaveAttribute("aria-current", "page");
	await page.getByRole("link", { name: "Back to overview" }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole("heading", { level: 1 })).toHaveText(
		/Applications\./,
	);
});
