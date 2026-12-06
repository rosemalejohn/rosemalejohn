import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ProjectExplorer } from "../../app/components/ProjectExplorer";
import { featuredProjects } from "../../app/data/projects";

afterEach(cleanup);

test("shows the first product with its engineering contribution", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	const detail = screen.getByRole("region", { name: "Project details" });
	expect(within(detail).getByRole("heading", { name: "Mintie" })).toBeDefined();
	expect(
		within(detail).getByText(/Sole developer on the whole product/),
	).toBeDefined();
	expect(
		within(detail)
			.getByRole("link", { name: "View Website" })
			.getAttribute("href"),
	).toBe("https://app.shopmintie.com/");
	expect(
		screen
			.getByRole("button", { name: "View Mintie" })
			.getAttribute("aria-pressed"),
	).toBe("true");
});

test("selecting a product shows its engineering contribution", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	fireEvent.click(screen.getByRole("button", { name: "View RedThread" }));
	const detail = screen.getByRole("region", { name: "Project details" });
	expect(
		within(detail).getByText(/Integrated Apple MusicKit and LiveKit/),
	).toBeDefined();
});

test("selecting a product updates contribution, state, and destination together", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	fireEvent.click(screen.getByRole("button", { name: "View Move With Us" }));
	const detail = screen.getByRole("region", { name: "Project details" });
	expect(
		within(detail).getByRole("heading", { name: "Move With Us" }),
	).toBeDefined();
	expect(within(detail).getByText(/300K\+ monthly active users/)).toBeDefined();
	expect(
		within(detail)
			.getByRole("link", { name: "View in App Store" })
			.getAttribute("href"),
	).toBe("https://apps.apple.com/ph/app/move-with-us/id1523442465");
	expect(
		screen
			.getByRole("button", { name: "View Mintie" })
			.getAttribute("aria-pressed"),
	).toBe("false");
	expect(screen.getByRole("status").textContent).toContain("Move With Us");
});

test("phone chooser switches projects and preserves public destinations", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	fireEvent.change(screen.getByLabelText("Choose a project"), {
		target: { value: "WeCollect" },
	});
	const detail = screen.getByRole("region", { name: "Project details" });
	expect(
		within(detail).getByRole("heading", { name: "WeCollect" }),
	).toBeDefined();
	expect(
		within(detail)
			.getByRole("link", { name: "View Website" })
			.getAttribute("href"),
	).toBe("https://wecollect.com.au/");
});

test("product rows select in place instead of linking off-site", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	const list = screen.getByRole("list", { name: "Selected projects" });
	// The only way out is the panel's link, labelled for where it goes.
	expect(within(list).queryAllByRole("link")).toHaveLength(0);
	for (const project of featuredProjects) {
		fireEvent.click(
			screen.getByRole("button", { name: `View ${project.name}` }),
		);
		const detail = screen.getByRole("region", { name: "Project details" });
		expect(
			within(detail)
				.getByRole("link", { name: /^View (Website|in App Store)$/ })
				.getAttribute("href"),
		).toBe(project.link);
	}
});

test("arrow keys move the selection through the list and wrap", () => {
	render(<ProjectExplorer projects={featuredProjects} />);
	const pressed = (name: string) =>
		screen
			.getByRole("button", { name: `View ${name}` })
			.getAttribute("aria-pressed");
	const first = featuredProjects[0].name;
	const second = featuredProjects[1].name;
	const last = featuredProjects[featuredProjects.length - 1].name;

	fireEvent.keyDown(screen.getByRole("button", { name: `View ${first}` }), {
		key: "ArrowDown",
	});
	expect(pressed(second)).toBe("true");
	expect(document.activeElement?.getAttribute("aria-label")).toBe(
		`View ${second}`,
	);

	fireEvent.keyDown(document.activeElement as Element, { key: "End" });
	expect(pressed(last)).toBe("true");

	fireEvent.keyDown(document.activeElement as Element, { key: "ArrowDown" });
	expect(pressed(first)).toBe("true");
});
