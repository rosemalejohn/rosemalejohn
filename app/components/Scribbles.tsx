/**
 * Hand-drawn accents, in the same marker style as the hero portrait's
 * squiggle. All decorative: hidden from assistive tech. `pathLength={1}` lets
 * the CSS draw each stroke in with a dash offset regardless of real length.
 */

/**
 * One-stroke marker swash: sweeps right with a slight rise, then curls back
 * underneath, shorter. `non-scaling-stroke` keeps the line weight even when
 * the SVG stretches to the phrase's width.
 */
export function ScribbleUnderline() {
	return (
		<svg
			className="scribble scribble-underline"
			aria-hidden="true"
			viewBox="0 0 300 30"
			preserveAspectRatio="none"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path
				pathLength={1}
				vectorEffect="non-scaling-stroke"
				d="M6 17C70 10 170 5 292 6c4 0 4 3 0 4-70 5-150 9-226 17"
			/>
		</svg>
	);
}

/** Three short strokes radiating out, like an emphasis mark. */
export function ScribbleBurst() {
	return (
		<svg
			className="scribble scribble-burst"
			aria-hidden="true"
			viewBox="0 0 40 40"
			fill="none"
			stroke="currentColor"
			strokeWidth="3.5"
			strokeLinecap="round"
		>
			<path pathLength={1} d="M8 24 3 30M18 18l-1-14M27 23l10-7" />
		</svg>
	);
}

/** Curly arrow with a loop, pointing right. */
export function ScribbleArrow() {
	return (
		<svg
			className="scribble scribble-arrow"
			aria-hidden="true"
			viewBox="0 0 96 48"
			fill="none"
			stroke="currentColor"
			strokeWidth="3"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path
				pathLength={1}
				d="M4 10c10 22 26 30 40 24 10-4 8-18-1-16-9 2-6 18 8 22 13 4 28-2 40-10M78 22l13 8-15 4"
			/>
		</svg>
	);
}
