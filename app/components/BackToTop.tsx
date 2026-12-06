"use client";

import { useEffect, useState } from "react";

/**
 * A small round button in the bottom corner that returns to the top. It stays
 * out of the way (and out of the tab order) until the reader is more than a
 * screen down the page.
 */
export function BackToTop() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			setVisible(window.scrollY > window.innerHeight);
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			cancelAnimationFrame(frame);
		};
	}, []);

	function toTop() {
		// No behavior given, so html's scroll-behavior decides: smooth, unless
		// the reader prefers reduced motion.
		window.scrollTo({ top: 0 });
		// Move keyboard focus with the view instead of leaving it at the bottom.
		document.getElementById("main")?.focus({ preventScroll: true });
	}

	return (
		<button
			type="button"
			className="back-to-top"
			data-visible={visible}
			aria-label="Back to top"
			inert={!visible}
			onClick={toTop}
		>
			<svg
				aria-hidden="true"
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d="M12 19V5m-6 6 6-6 6 6" />
			</svg>
		</button>
	);
}
