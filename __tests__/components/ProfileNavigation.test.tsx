import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ProfileNavigation } from "../../app/components/ProfileNavigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

afterEach(() => {
	cleanup();
	document.body.innerHTML = "";
});

/** Place a fake section so it spans (or misses) the line under the header. */
function section(id: string, top: number, bottom: number) {
	const el = document.createElement("section");
	el.id = id;
	el.getBoundingClientRect = () => ({ top, bottom }) as DOMRect;
	document.body.appendChild(el);
	return el;
}

function scroll() {
	act(() => {
		window.dispatchEvent(new Event("scroll"));
	});
	// The scroll handler batches work into an animation frame.
	return act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
}

const current = (name: string) =>
	screen.getByRole("link", { name }).getAttribute("aria-current");

test("nothing is active at the top of the home page", () => {
	section("experience", 2000, 3000);
	section("about", 1000, 1800);
	render(<ProfileNavigation />);
	expect(screen.queryByRole("link", { name: "Overview" })).toBeNull();
	expect(current("Projects")).toBeNull();
	expect(current("Experience")).toBeNull();
	expect(current("About")).toBeNull();
});

test("experience and about become active when their section is in view", async () => {
	const experience = section("experience", 2000, 3000);
	const about = section("about", 1000, 1800);
	render(<ProfileNavigation />);

	experience.getBoundingClientRect = () =>
		({ top: 40, bottom: 900 }) as DOMRect;
	about.getBoundingClientRect = () => ({ top: -900, bottom: -100 }) as DOMRect;
	await scroll();
	expect(current("Experience")).toBe("location");

	experience.getBoundingClientRect = () =>
		({ top: 900, bottom: 1800 }) as DOMRect;
	about.getBoundingClientRect = () => ({ top: 0, bottom: 800 }) as DOMRect;
	await scroll();
	expect(current("About")).toBe("location");
	expect(current("Experience")).toBeNull();
});
