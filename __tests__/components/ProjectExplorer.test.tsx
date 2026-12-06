import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ProjectExplorer } from "../../app/components/ProjectExplorer";
import { featuredProjects, projects } from "../../app/data/projects";

afterEach(cleanup);

test("every featured product is a card with its public destination", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	const grid = screen.getByRole("list", { name: "Selected projects" });
	const cards = within(grid).getAllByRole("listitem");
	expect(cards).toHaveLength(featuredProjects.length);
	featuredProjects.forEach((project, index) => {
		const card = within(cards[index]);
		expect(card.getByRole("heading", { name: project.name })).toBeDefined();
		expect(
			card
				.getByRole("link", { name: /^View (Website|in App Store)$/ })
				.getAttribute("href"),
		).toBe(project.link);
	});
});

test("details stay out of the grid until a card is opened", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	expect(screen.queryByText(/Sole developer on the whole product/)).toBeNull();
	expect(screen.queryByRole("dialog")).toBeNull();
});

test("opening a card shows its contribution in a dialog", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	fireEvent.click(screen.getByRole("button", { name: "View Mintie details" }));
	const dialog = screen.getByRole("dialog", { name: "Mintie" });
	expect(
		within(dialog).getByText(/Sole developer on the whole product/),
	).toBeDefined();
	expect(within(dialog).getByText("Built with")).toBeDefined();
	expect(
		within(dialog)
			.getByRole("link", { name: "View Website" })
			.getAttribute("href"),
	).toBe("https://app.shopmintie.com/");
});

test("the dialog follows whichever card was opened", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	fireEvent.click(
		screen.getByRole("button", { name: "View Move With Us details" }),
	);
	const dialog = screen.getByRole("dialog", { name: "Move With Us" });
	expect(within(dialog).getByText(/300K\+ monthly active users/)).toBeDefined();
	expect(
		within(dialog)
			.getByRole("link", { name: "View in App Store" })
			.getAttribute("href"),
	).toBe("https://apps.apple.com/ph/app/move-with-us/id1523442465");
});

test("closing the dialog clears its content", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	fireEvent.click(
		screen.getByRole("button", { name: "View RedThread details" }),
	);
	expect(
		screen.getByText(/Integrated Apple MusicKit and LiveKit/),
	).toBeDefined();
	fireEvent.click(screen.getByRole("button", { name: "Close" }));
	expect(
		screen.queryByText(/Integrated Apple MusicKit and LiveKit/),
	).toBeNull();
});

test("private projects say so instead of inventing a destination", () => {
	render(<ProjectExplorer projects={projects} />);
	const card = screen
		.getByRole("heading", { name: "Concha" })
		.closest("li") as HTMLElement;
	expect(within(card).getByText("Not public")).toBeDefined();
	expect(within(card).queryByRole("link")).toBeNull();
});
