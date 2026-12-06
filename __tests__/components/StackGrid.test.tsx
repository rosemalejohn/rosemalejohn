import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import StackGrid from "../../app/components/StackGrid";

afterEach(cleanup);

test("selecting a tool lists the projects that shipped with it", () => {
	render(<StackGrid />);
	const livekit = screen.getByRole("button", { name: "LiveKit" });
	fireEvent.click(livekit);
	expect(livekit.getAttribute("aria-pressed")).toBe("true");
	expect(
		screen.getByText("LiveKit shipped in 1 project: RedThread."),
	).toBeDefined();

	fireEvent.click(livekit);
	expect(livekit.getAttribute("aria-pressed")).toBe("false");
	expect(screen.queryByText(/LiveKit shipped in/)).toBeNull();
});

test("infrastructure not tied to one product says so", () => {
	render(<StackGrid />);
	fireEvent.click(screen.getByRole("button", { name: "Docker" }));
	expect(
		screen.getByText("Docker runs across the work rather than one product."),
	).toBeDefined();
});
