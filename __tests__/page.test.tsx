import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, expect, test, vi } from "vitest";
import Page from "./../app/page";

vi.mock("./../app/components/Work", () => {
	return {
		default: () => <div data-testid="work" />,
	};
});

beforeAll(() => {
	render(<Page />);
});

test("home page should have necessary text", () => {
	expect(
		screen.getByRole("heading", {
			level: 1,
			name: "Applications. Built end to end.",
		}),
	).toBeDefined();
	expect(screen.queryByText("Open to work.")).toBeNull();
	const texts: string[] = ["Philippines"];

	texts.forEach((text: string) => {
		expect(screen.getByText(text)).toBeDefined();
	});
});

test("home page should preserve links to shipped products", () => {
	// Each featured product is selectable; its public link lives in the panel.
	for (const name of [
		"RedThread",
		"TieBreak",
		"Valued Business",
		"Move With Us",
	]) {
		fireEvent.click(screen.getByRole("button", { name: `View ${name}` }));
		const detail = screen.getByRole("region", { name: "Project details" });
		const link = within(detail).getByRole("link", {
			name: /^View (Website|in App Store)$/,
		});
		expect(link.getAttribute("href")).toMatch(/^https:\/\//);
	}
	expect(
		screen.getByRole("link", { name: "F45 Training" }).getAttribute("href"),
	).toMatch(/^https:\/\//);
});

test("home page should have social links", () => {
	const links: string[] = ["Github", "LinkedIn"];

	links.forEach((link: string) => {
		const social = screen.getByTestId(link);
		expect(social).toHaveProperty("target", "_blank");
		expect(social).toBeDefined();
	});
	expect(screen.queryByRole("link", { name: "Twitter" })).toBeNull();
	expect(screen.queryByRole("link", { name: "Instagram" })).toBeNull();
});

test("home page should have a contact address", () => {
	const [email] = screen.getAllByText("rosemalejohn@gmail.com");
	expect(email.closest("a")).toHaveProperty(
		"href",
		"mailto:rosemalejohn@gmail.com",
	);
});

test("home page should have work section", () => {
	const work = screen.getByTestId("work");
	expect(work).toBeDefined();
});
