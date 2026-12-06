"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * What rises into view the first time it's scrolled to. The hero has its own
 * load-in animation, so it isn't listed.
 */
export const REVEAL_SELECTOR = [
	".section-heading",
	".work-card",
	".work-more",
	".about-heading",
	".about-copy",
	".toolkit-row",
	".toolkit-readout",
	".career-entry",
	".recommendation",
	".contact",
	".index-heading",
].join(", ");

/** Cards revealed together step in one after another, up to this many. */
const MAX_STAGGER = 5;
const STAGGER_MS = 80;

/**
 * Runs before first paint (inlined in <head>): marks <html> so revealable
 * elements start hidden. RevealOnScroll re-applies it after mount in case a
 * hydration failure re-rendered <html>. Skipped for reduced motion or without
 * IntersectionObserver, and never runs without JavaScript, so in all those
 * cases content is simply visible.
 */
export const revealBootScript = `(function(){try{if(window.matchMedia("(prefers-reduced-motion: no-preference)").matches&&"IntersectionObserver" in window){document.documentElement.classList.add("reveal-ready")}}catch(e){}})();`;

/**
 * Reveals each element once, the first time it enters the viewport, then stops
 * watching it. Re-scans on navigation so /projects gets the same treatment.
 */
export function RevealOnScroll() {
	const pathname = usePathname();

	// biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the trigger — each navigation renders new elements to observe.
	useEffect(() => {
		const root = document.documentElement;
		// The boot script sets this before paint, but React can wipe it: if
		// hydration fails (Cloudflare's email obfuscation rewrites the email in
		// the HTML, so the text no longer matches), React re-renders the whole
		// document and <html> loses the class. Re-apply it on the same terms.
		if (!root.classList.contains("reveal-ready")) {
			const motionAllowed =
				typeof window.matchMedia === "function" &&
				window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
			if (!motionAllowed || !("IntersectionObserver" in window)) return;
			root.classList.add("reveal-ready");
		}

		const pending = Array.from(
			document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
		).filter((el) => !el.hasAttribute("data-revealed"));

		const observer = new IntersectionObserver(
			(entries) => {
				const entering = entries
					.filter((entry) => entry.isIntersecting)
					.map((entry) => entry.target as HTMLElement)
					.sort(
						(a, b) =>
							a.getBoundingClientRect().top - b.getBoundingClientRect().top ||
							a.getBoundingClientRect().left - b.getBoundingClientRect().left,
					);
				entering.forEach((el, index) => {
					el.style.setProperty(
						"--reveal-delay",
						`${Math.min(index, MAX_STAGGER) * STAGGER_MS}ms`,
					);
					// An attribute, not a class: React rewrites className whenever
					// a component's classes change (a toolkit row turning
					// is-active), which would drop a class added here and hide
					// the element again. React leaves attributes it never set.
					el.setAttribute("data-revealed", "");
					observer.unobserve(el);
				});
			},
			{ rootMargin: "0px 0px -8% 0px", threshold: 0 },
		);

		for (const el of pending) observer.observe(el);
		return () => observer.disconnect();
	}, [pathname]);

	return null;
}
